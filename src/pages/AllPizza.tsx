import { useEffect, useState } from "react";
import type { Pizza } from "../types/Pizza";
import apiClient, { BACKEND_URL } from "../api/apiClient";
import { toast } from "react-toastify";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AllPizza = () => {
  const [pizzas, setPizzas] = useState<Array<Pizza>>([]);
  const [cart, setCart] = useState<Array<number>>(
    JSON.parse(localStorage.getItem("cart") ?? "[]"),
  );
  const navigate = useNavigate();

  const generateCard = (p: Pizza) => {
    return (
      <Col>
        <Card style={{ width: "auto" }}>
          <Card.Img src={`${BACKEND_URL}/kepek/${p.imageUrl}`}></Card.Img>
          <Card.Body>
            <Card.Title>{p.nev}</Card.Title>
            <Card.Text>{p.leiras}</Card.Text>
          </Card.Body>
          <Card.Footer>
            <Container>
              <Row>
                <Col>
                  <Card.Title>{p.ar} Ft</Card.Title>
                </Col>

                <Col md={{ span: 3 }}>
                  <Button onClick={() => navigate(`/pizza/${p.id}`)}>👀</Button>
                  <Button
                    onClick={() => {
                      if (cart.includes(Number(p.id))) {
                        toast.warning("Anyád");
                      } else {
                        setCart([...cart, Number(p.id)]);
                        toast.success("Sikeresen a kosárba tetted!");
                      }
                    }}
                    variant="success"
                  >
                    🛒
                  </Button>
                </Col>
              </Row>
            </Container>
          </Card.Footer>
        </Card>
      </Col>
    );
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    apiClient
      .get("/pizzak")
      .then((res) => setPizzas(res.data))
      .catch(() => toast.error("Sikertelen"));
  }, []);

  return (
    <Container>
      <Row xs={"auto"} md={"auto"} lg={4} className="g-4">
        {pizzas.map((p) => generateCard(p))}
      </Row>
    </Container>
  );
};

export default AllPizza;
