import { useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AddPizza = () => {
  const [pizza, setPizza] = useState<Pizza>({
    nev: "",
    leiras: "",
    ar: 0,
    imageUrl: "",
  });
  const navigate = useNavigate();
  const submit = () => {
    apiClient
      .post("/pizzak", pizza)
      .then(() => {
        toast.success("yay");
        navigate("/");
      })
      .catch(() => toast.error("No way"));
  };
  return (
    <>
      <h1>Pizza hozzáadása</h1>
      <h2>Név</h2>
      <input
        type="text"
        value={pizza.nev}
        onChange={(e) => setPizza({ ...pizza, nev: e.target.value })}
      />
      <h2>Leírás</h2>
      <input
        type="text"
        value={pizza.leiras}
        onChange={(e) => setPizza({ ...pizza, leiras: e.target.value })}
      />
      <h2>Ár</h2>
      <input
        type="number"
        value={pizza.ar}
        onChange={(e) => setPizza({ ...pizza, ar: Number(e.target.value) })}
      />
      <h2>ImageUrl</h2>
      <input
        type="text"
        value={pizza.imageUrl}
        onChange={(e) => setPizza({ ...pizza, imageUrl: e.target.value })}
      />
      <br />
      <Button onClick={submit} variant="success">
        Hozzáadás
      </Button>
    </>
  );
};

export default AddPizza;
