import { useState } from "react";

const Ragister = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const loginDataPacket = {
      username : username,
      password : password,
    };
    console.log("Ragister Successfull",loginDataPacket);
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          value={username}
          onChange={handale}
          placeholder="Enter your username"
          className="border"
        />
        <br />
        <br />

        <input
          type="password"
          name="password"
          value={password}
          onChange={handale}
          placeholder="Enter your password"
          className="border" 
        />
        <br />
        <br />
        <button type="submit">Ragister</button>
      </form>
    </>
  );
};

export default Ragister;
