import React from "react";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";

function TopBar() {
    const history = useHistory();
  return (
    <div>
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">React-Bootstrap</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link onClick={()=> history.push('/about')} >About</Nav.Link>
              <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                <NavDropdown.Item onClick={()=> history.push('/service1')}>Service 1</NavDropdown.Item>
                <NavDropdown.Item onClick={()=> history.push('/service2')} >
                  Service 2
                </NavDropdown.Item>
                <NavDropdown.Item onClick={()=> history.push('/service3')} >
                  Service 3
                </NavDropdown.Item>
              </NavDropdown>

              <Nav.Link onClick={()=> history.push('/contact')} >Contact</Nav.Link>
              <Nav.Link onClick={()=> history.push('/info')} >Info</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}

export default TopBar;
