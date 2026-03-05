import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import { toast } from "react-toastify";
import apiClient, { BACKEND_URL } from "../api/apiClient";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "react-bootstrap";

const OnePizza = () => {
  const [pizza, setPizza] = useState<Pizza>();
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    apiClient
      .get(`/pizzak/${id}`)
      .then((res) => setPizza(res.data))
      .catch(() => toast.error("Sikertelen"));
  }, [id]);

  const deletePizza = () => {
    apiClient
      .delete(`/pizzak/${id}`)
      .then(() => {
        toast.success("yay");
        navigate("/");
      })
      .catch(() => toast.error("No way"));
  };

  const editPizza = () => {
    navigate(`/edit-pizza/${id}`);
  };

  return (
    <>
      <h1>{pizza?.nev}</h1>
      <img
        src={`${BACKEND_URL}/kepek/${pizza?.imageUrl}`}
        width={300}
        height={300}
      />
      <h2>{pizza?.leiras}</h2>
      <Button variant="danger" onClick={deletePizza}>
        Törlés
      </Button>
      <Button variant="warning" onClick={editPizza}>
        Módosítás
      </Button>
    </>
  );
};

export default OnePizza;
