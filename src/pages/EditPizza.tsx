import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import apiClient from "../api/apiClient";
import type { Pizza } from "../types/Pizza";
import { Button } from "react-bootstrap";

const EditPizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState<Pizza>({
    nev: "",
    leiras: "",
    ar: 0,
    imageUrl: "",
  });
  const navigate = useNavigate();

  const submit = () => {
    const dto = {
      nev: pizza.nev,
      leiras: pizza.leiras,
      ar: pizza.ar,
      imageUrl: pizza.imageUrl,
    };

    apiClient
      .put(`/pizzak/${id}`, dto)
      .then(() => {
        toast.success("yay");
        navigate("/");
      })
      .catch(() => toast.error("No way"));
  };

  useEffect(() => {
    apiClient
      .get(`/pizzak/${id}`)
      .then((res) => setPizza(res.data))
      .catch(() => toast.error("Sikertelen"));
  }, [id]);

  return (
    <>
      <h1>Pizza szerkesztése</h1>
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
        Szerkesztés
      </Button>
    </>
  );
};

export default EditPizza;
