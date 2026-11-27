import { useState } from "react";
import LibraryHeader from "./LibraryHeader";

function LibraryMain() {
  const [count, setCount] = useState(0);

  function incrementNumber() {
    setCount(count + 1);
    console.log("This is the increment value:", count + 1);
  }

  return (
    <main>
      <LibraryHeader />
      <h2>WELCOMING PAGE</h2>
      <p>Count: {count}</p>
      <button type="button" onClick={incrementNumber}>Increment</button>
    </main>
  );
}

export default LibraryMain;