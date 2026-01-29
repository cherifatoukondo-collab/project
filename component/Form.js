"use client";
import { useState } from "react";

const Form = () => {
  const [email, setEmail] = useState("");

  const handleClick = () => {
    alert(email);
  };

  return (
    <>
      <form>
        <div>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </form>

      <button onClick={handleClick}>OK</button>
    </>
  );
};

export default Form;
  
