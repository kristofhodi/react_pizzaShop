import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import { toast } from "react-toastify";
import apiClient from "../api/apiClient";
import { Button, Table } from "react-bootstrap";

const CartPage = () => {
  const [pizzas, setPizzas] = useState<Array<Pizza>>([]);
  const [cart, setCart] = useState<Array<number>>(
    JSON.parse(localStorage.getItem("cart") ?? "[]"),
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    apiClient
      .get("/pizzak")
      .then((res) => setPizzas(res.data))
      .catch(() => toast.error("Sikertelen"));
  }, []);

  const remove = (index: Number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const sumPrice = cart.reduce((total, id) => {
    const pizza = pizzas.find((p) => p.id == id);
    return total + Number(pizza?.ar);
  }, 0);
  return (
    <>
      <h1>Kosár tartalma</h1>
      {cart.length > 0 ? (
        <>
          <Table striped bordered hover>
            <thead>
              <th>Név</th>
              <th>Ár</th>
              <th>Törlés</th>
            </thead>
            <tbody>
              {cart.map((id, index) => {
                const pizza = pizzas.find((p) => p.id == id);

                return (
                  <tr>
                    <td>{pizza?.nev}</td>
                    <td>{pizza?.ar} Ft</td>
                    <td>
                      <Button onClick={() => remove(index)} variant="danger">
                        Törlés
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
          <Button onClick={() => setCart([])} variant="warning">
            Kiürítés
          </Button>
          <h2>Összesen: {sumPrice} Ft</h2>
        </>
      ) : (
        <h2>A kosár tartalma üres</h2>
      )}
    </>
  );
};
export default CartPage;
