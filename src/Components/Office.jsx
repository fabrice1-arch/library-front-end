import { useState, useEffect } from 'react';
import LibraryButton from "./LibraryButton";
import OfficeList from "./OfficeList";
import axios from 'axios';

export default function Office() {

  const [officeName, setOfficeName] = useState("");
  const [officeNmber, setOfficeNumber] = useState("");
  const [typedOfficeNumber, setTypedOfficeNumber] = useState("");

  const buttonStyleObj = {
    backgroundColor: "gray", color: "black", margin: "10px",
    padding: "5px", border: "1px solid gray", borderRadius: "5px", cursor: "pointer"
  };

  const [offices, setOffices] = useState([]);
  const [editingOfficeNumber, setEditingOfficeNumber] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetchAllOffices();
  }, []);

  async function fetchAllOffices() {
    setRefreshKey((k) => k + 1);
    try {
      const response = await axios.get('http://localhost:8882/api/offices');
      if (Array.isArray(response.data)) {
        setOffices(response.data);
      } else {
        setOffices([]);
      }
    } catch (error) {
      alert("Error fetching offices: " + error);
    }
  }

  async function saveOrUpdateOffice() {
    try {
      if (editingOfficeNumber !== null) {
        const response = await axios.put(
          `http://localhost:8882/api/offices/update/${editingOfficeNumber}`,
          { name: officeName, officeNumber: officeNmber }
        );
        if (response.status === 200) {
          alert(response.data);
          cancelEdit();
          fetchAllOffices();
        }
      } else {
        const response = await axios.post('http://localhost:8882/api/offices/save', {
          name: officeName,
          officeNumber: officeNmber
        });
        if (response.status === 200 || response.status === 201) {
          alert("Office created successfully");
          setOfficeName("");
          setOfficeNumber("");
          fetchAllOffices();
        } else {
          alert("Office not created successfully.");
        }
      }
    } catch (error) {
      alert("This is the error: " + (error.response ? error.response.data : error));
    }
  }

  function cancelEdit() {
    setEditingOfficeNumber(null);
    setOfficeName("");
    setOfficeNumber("");
  }

  async function deleteOffice(numberToDelete = typedOfficeNumber) {
    if (!numberToDelete) {
      alert("Please enter or select an office number");
      return;
    }
    try {
      const response = await axios.delete(
        `http://localhost:8882/api/offices/delete/${numberToDelete}`
      );
      if (response.status === 200) {
        alert("Office deleted successfully");
        setTypedOfficeNumber("");
        fetchAllOffices();
      } else {
        alert("Office not deleted successfully.");
      }
    } catch (error) {
      alert("This is the error: " + (error.response ? error.response.data : error));
    }
  }

  const inputStyle = {
    color: "black", backgroundColor: "white", margin: "5px",
    padding: "5px", border: "1px solid gray", borderRadius: "5px"
  };

  const divstyle = {
    display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px",
    margin: "10px", padding: "10px", border: "1px solid gray",
    borderRadius: "5px", backgroundColor: "#f2f2f2"
  };

  return (
    <>
      <div style={divstyle}>
        <div>
          <h1>{editingOfficeNumber !== null ? "UPDATE OFFICE" : "SAVE OFFICE"}</h1>
          <div>
            <div>
              <label>Office name:</label>
              <input
                type="text"
                onChange={(e) => setOfficeName(e.target.value)}
                value={officeName}
                style={inputStyle}
              />
            </div>
            <div>
              <label>Office Number:</label>
              <input
                type="text"
                onChange={(e) => setOfficeNumber(e.target.value)}
                value={officeNmber}
                style={inputStyle}
              />
            </div>
            <LibraryButton
              label={editingOfficeNumber !== null ? "Update Office" : "Save Office"}
              buttonLabel={editingOfficeNumber !== null ? "Update Office" : "Save Office"}
              style={buttonStyleObj}
              buttonAction={saveOrUpdateOffice}
            />
            {editingOfficeNumber !== null && (
              <LibraryButton
                label="Cancel"
                buttonLabel="Cancel"
                style={buttonStyleObj}
                buttonAction={cancelEdit}
              />
            )}
          </div>
        </div>

        <div>
          <h1>DELETE</h1>
          <div>
            <div>
              <label>Office Number:</label>
              <input
                type="text"
                onChange={(e) => setTypedOfficeNumber(e.target.value)}
                value={typedOfficeNumber}
                style={inputStyle}
              />
            </div>
            <LibraryButton
              label="Delete Office"
              buttonLabel="Delete Office"
              style={buttonStyleObj}
              buttonAction={() => deleteOffice(typedOfficeNumber)}
            />
          </div>
        </div>
      </div>

      <OfficeList refreshKey={refreshKey} />
    </>
  );
}
