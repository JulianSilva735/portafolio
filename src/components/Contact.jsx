import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";

const contacto = {
  email: "jsilvabe@outlook.com",
  github: "https://github.com/JulianSilva735",
  linkedin: "https://www.linkedin.com/in/julian-andres-silva-beltran-devfs/",
};

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkolpkaw";

function Contact() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [estado, setEstado] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEstado("enviando");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setEstado("ok");
        setForm({ nombre: "", email: "", mensaje: "" });
      } else {
        setEstado("error");
      }
    } catch (err) {
      console.error("Error al enviar el formulario:", err);
      setEstado("error");
    }
  };

  const enviando = estado === "enviando";

  return (
    <section id="contacto" className="seccion">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} lg={6}>
            <p className="eyebrow mb-2 text-center">// hablemos</p>
            <h2 className="fw-bold mb-4 text-center">Contacto</h2>

            {estado === "ok" && (
              <Alert variant="success">
                ¡Mensaje enviado! Te respondo pronto.
              </Alert>
            )}
            {estado === "error" && (
              <Alert variant="danger">
                Algo falló al enviar. Escríbeme directo a {contacto.email}.
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="nombre">
                <Form.Label>Nombre</Form.Label>
                <Form.Control
                  type="text"
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  className="contacto-input"
                  disabled={enviando}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Correo</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@correo.com"
                  className="contacto-input"
                  disabled={enviando}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="mensaje">
                <Form.Label>Mensaje</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="mensaje"
                  value={form.mensaje}
                  onChange={handleChange}
                  placeholder="Cuéntame en qué te ayudo"
                  className="contacto-input"
                  disabled={enviando}
                  required
                />
              </Form.Group>

              <div className="d-grid">
                <Button type="submit" className="btn-acento" disabled={enviando}>
                  {enviando ? "Enviando..." : "Enviar mensaje"}
                </Button>
              </div>
            </Form>

            <div className="d-flex justify-content-center gap-4 mt-4">
              <a href={contacto.github} target="_blank" rel="noreferrer" className="text-secondary fs-4" aria-label="GitHub">
                <i className="bi bi-github"></i>
              </a>
              <a href={contacto.linkedin} target="_blank" rel="noreferrer" className="text-secondary fs-4" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href={`mailto:${contacto.email}`} className="text-secondary fs-4" aria-label="Correo">
                <i className="bi bi-envelope"></i>
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contact;