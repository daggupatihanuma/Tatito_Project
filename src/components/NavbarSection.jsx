import React from "react";
import {
  Navbar,
  Nav,
  NavDropdown,
  Container,
  Form,
  Button,
} from "react-bootstrap";
import logo from "../logotatito.png"; // ensure logo.png is in src or public
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Voice from "./Services/Voice";
import Body from "../pages/Body";
import NonVoice from "./Services/NonVoice";
import About from "./About";
function NavbarSection() {
  return (
    <>
      {/* Top Navbar */}
      <BrowserRouter>
        <Navbar bg="light" expand="lg" className="shadow-sm">
          <Container fluid>
            <Navbar.Brand href="#home" className="d-flex align-items-center">
              <img
                src={logo}
                alt="Logo"
                width="70"
                height="70"
                className="d-inline-block align-top me-2"
              />
              <span className="fw-bold fs-4 text-primary">Tatito Projects</span>
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="navbarScroll" />
            <Navbar.Collapse id="navbarScroll">
              <Nav
                className="ms-auto my-2 my-lg-0 d-flex align-items-center"
                navbarScroll
              >
                <Nav.Link as={Link} to="/" className="fw-bold nav-item-gap">
                  Home
                </Nav.Link>
                <NavDropdown
                  title="Services"
                  id="navbarScrollingDropdown"
                  className="fw-bold nav-item-gap"
                >
                  <NavDropdown.Item as={Link} to="/voice" className="fw-bold">
                    voice
                  </NavDropdown.Item>
                  <NavDropdown.Item as={Link} to="/nonvoice" className="fw-bold">
                    Non-Voice
                  </NavDropdown.Item>
                </NavDropdown>
                <Nav.Link as={Link} to="/about" className="fw-bold nav-item-gap">
                  About
                </Nav.Link>
                <Nav.Link href="#internship" className="fw-bold nav-item-gap">
                  Internship
                </Nav.Link>
                <Nav.Link href="#franchise" className="fw-bold nav-item-gap">
                  Franchise
                </Nav.Link>
                <Form className="d-flex ms-3 me-2">
                  <Form.Control
                    type="search"
                    placeholder="Search"
                    className="me-2"
                  />
                  <Button variant="outline-success" className="fw-bold">
                    Search
                  </Button>
                </Form>

                <Button variant="outline-primary" className="ms-2">
                  <i className="bi bi-person-circle"></i> Profile
                </Button>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Second Navbar */}
        {/* Second Navbar */}
        <Navbar bg="dark" variant="dark" className="py-2 second-navbar">
          <Container className="justify-content-center">
            <Nav className="fw-bold calibri-text gap-navbar">
              <Nav.Link href="#competitive" className="underline">
                Competitive Exams
              </Nav.Link>
              <Nav.Link href="#training">Placement & Training</Nav.Link>
              <Nav.Link href="#marketer">Marketer</Nav.Link>
              <Nav.Link href="#eadvocate">E-Advocate</Nav.Link>
            </Nav>
          </Container>
        </Navbar>

        <Routes>
          <Route path="/" element={<Body />}></Route>
          <Route path="/voice" element={<Voice />}></Route>
          <Route path="/nonvoice" element={<NonVoice/>}></Route>
          <Route path="/about" element={<About/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default NavbarSection;
