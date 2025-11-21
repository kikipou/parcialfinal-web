import { useState } from "react";
import { useNavigate } from "react-router-dom";

const FormLogin = () => {

  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleNavigateLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
        navigate("/store");
      };
  };


  return (
    <>
      <h1>Login</h1>
      <form onSubmit={(e) => handleNavigateLogin(e)}>
        <input
          placeholder="Nombre"
          type="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        
        <button onClick={() => handleNavigateLogin()}>Login</button>
      </form>
    </>
  );
};

export default FormLogin;