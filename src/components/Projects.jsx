import { Container, Row, Col } from "react-bootstrap";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section id="proyectos" className="seccion">
      <Container>
        <p className="eyebrow mb-2">// portafolio</p>
        <h2 className="fw-bold mb-2">Proyectos</h2>
        <p className="text-secondary mb-5">
          Una selección de lo que he construido. El código está en GitHub.
        </p>

        <Row className="g-4">
          {projects.map((proyecto) => (
            <Col key={proyecto.repo} md={6} lg={4}>
              <ProjectCard proyecto={proyecto} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
