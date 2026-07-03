import { Card, Badge, Button } from "react-bootstrap";
import { GITHUB_USER } from "../data/projects";

// Recibe un proyecto por props y lo pinta como tarjeta.
function ProjectCard({ proyecto }) {
  const { titulo, repo, demo, descripcion, stack, destacado } = proyecto;
  const repoUrl = `https://github.com/${GITHUB_USER}/${repo}`;

  return (
    <Card className={`card-proyecto ${destacado ? "destacado" : ""}`}>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="h5 mb-0">{titulo}</Card.Title>
          {destacado && (
            <Badge bg="" className="badge-stack acento border-0">
              destacado
            </Badge>
          )}
        </div>

        <Card.Text className="text-secondary flex-grow-1">
          {descripcion}
        </Card.Text>

        <div className="d-flex flex-wrap gap-2 mb-3">
          {stack.map((tech) => (
            <Badge key={tech} className="badge-stack">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="d-flex gap-2 mt-auto">
          <Button
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            size="sm"
            variant="outline-light"
            className="btn-outline-acento"
          >
            <i className="bi bi-github me-1"></i>Código
          </Button>
          {demo && (
            <Button
              href={demo}
              target="_blank"
              rel="noreferrer"
              size="sm"
              className="btn-acento"
            >
              <i className="bi bi-box-arrow-up-right me-1"></i>Demo
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProjectCard;
