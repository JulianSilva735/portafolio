import { Navbar, Nav, Container } from "react-bootstrap";

function NavBar() {
  return (
    <Navbar expand="lg" fixed="top" variant="dark" className="navbar-custom">
      <Container>
        <Navbar.Brand href="#inicio" className="fw-bold">
          <span className="acento">&lt;/&gt;</span> Julián Silva
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="menu" />
        <Navbar.Collapse id="menu" className="justify-content-end">
          <Nav>
            <Nav.Link href="#inicio">Inicio</Nav.Link>
            <Nav.Link href="#proyectos">Proyectos</Nav.Link>
            <Nav.Link href="#contacto">Contacto</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
