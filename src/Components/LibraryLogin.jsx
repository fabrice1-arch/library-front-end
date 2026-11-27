import { useState } from 'react'
import { useNavigate } from 'react-router'
import LibraryButton from './LibraryButton'

function LibraryLogin() {
  const [doYouHaveAnAccount, setDoYouHaveAnAccount] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  
  const [studentId, setStudentId] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const navigate = useNavigate();

  const handleToggleAccount = () => {
    setDoYouHaveAnAccount(!doYouHaveAnAccount);
  };

  function loginCheck() {
    if (username === "admin" && password === "12345") {
      navigate("/main");
    } else {
      alert("Invalid username or password");
    }
  }

  const registerCheck = () => {
    if (!studentId || !email || !regPassword) {
      alert("Please fill in all fields!");
      return;
    }
    if (regPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert(`You have successfully registered: ${studentId}`);
    setDoYouHaveAnAccount(true);
  };

  return (
    <>
      {doYouHaveAnAccount ? (
        <div style={{ border: "3px solid blue", marginTop: "190px", padding: "20px" }}>
          <h1>Sign In</h1>
          <label>UserName:</label>
          <input
            type="text"
            placeholder="Enter Your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />
          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <LibraryButton buttonLabel="LOGIN" buttonAction={loginCheck} />
          <br />
          <label>New here? </label>
          <LibraryButton buttonLabel="Create Account" buttonAction={handleToggleAccount} />
        </div>
      ) : (
        <div style={{ border: "3px solid indigo", marginTop: "190px", padding: "20px" }}>
          <h1>Sign Up</h1>
          <label>Student ID:</label>
          <input
            type="text"
            placeholder="Enter Your Student ID"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
          />
          <br />
          <label>Email:</label>
          <input
            type="email"
            placeholder="Enter Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter Your password"
            value={regPassword}
            onChange={(e) => setRegPassword(e.target.value)}
          />
          <br />
          <label>Confirm Password:</label>
          <input
            type="password"
            placeholder="Confirm Your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <br />
          <LibraryButton buttonLabel="REGISTER" buttonAction={registerCheck} />
          <br />
          <label>Already have an account? </label>
          <LibraryButton buttonLabel="Sign In" buttonAction={handleToggleAccount} />
        </div>
      )}
    </>
  );
}

export default LibraryLogin;
