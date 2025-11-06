import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image"; // ✅ Ici on importe ton Image.jsx
import "./App.css";

function App() {
  const firstName = "fares";

  return (
    <div className="App">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col md={6} lg={4}>
            <Card className="modern-card shadow-lg">
              {/* ✅ L’image du produit vient du composant Image.jsx */}
              <Image />

              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <Name />
                  <Badge bg="success" className="badge-modern">
                    En Stock
                  </Badge>
                </div>

                <Description />
                <Price />

                <Button variant="primary" className="modern-button mt-3 w-100">
                  Ajouter au panier 🛒
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <div className="condition text-center mt-5">
          <h3 className="greeting">
            Hello <span>{firstName ? firstName : "there"}!</span>
          </h3>

          {firstName && (
            <div className="photo-wrapper">
              <img
                src="https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?auto=format&fit=crop&q=80&w=600"
                alt="casque audio moderne"
                className="avatar-styled"
              />
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;
