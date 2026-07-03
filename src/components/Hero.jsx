import { Container, Row, Col, Button } from "react-bootstrap";
import Perfil from "../assets/Perfil.jpeg"
// Edita estos datos con tu información
const perfil = {
  nombre: "Julián Silva",
  rol: "Full Stack Developer",
  descripcion:
    "Ingeniero de sistemas y desarrollador full stack. Trabajo con React, NestJS, TypeScript, .NET Core y Python, construyendo productos reales de principio a fin. Me interesa el código limpio y las cosas que de verdad funcionan en producción.",
  github: "https://github.com/JulianSilva735",
  
  imagen: Perfil,
};

function Hero() {
  return (
    <section id="inicio" className="hero">
      <Container>
        <Row className="align-items-center g-5">
          <Col md={7}>
            <p className="eyebrow mb-2">// quién soy</p>
            <h1 className="display-4 fw-bold mb-1">{perfil.nombre}</h1>
            <h2 className="h4 acento mb-4">{perfil.rol}</h2>
            <p className="lead text-secondary mb-4">{perfil.descripcion}</p>
            <div className="d-flex flex-wrap gap-3">
              <Button href="#proyectos" className="btn-acento px-4">
                Ver proyectos
              </Button>
              <Button
                href={perfil.github}
                target="_blank"
                rel="noreferrer"
                variant="outline-light"
                className="btn-outline-acento px-4"
              >
                <i className="bi bi-github me-2"></i>GitHub
              </Button>
            </div>
          </Col>

          <Col md={5} className="text-center">
            <img
              src={perfil.imagen}
              alt={`Foto de ${perfil.nombre}`}
              className="hero-img shadow"
              onError={(e) => {
                // Placeholder si aún no subes tu foto
                e.currentTarget.src =
                  "https://placehold.co/320x320/161b22/f5a623?text=Tu+foto";
              }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
