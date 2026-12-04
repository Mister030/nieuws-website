import { Container, Nav, Navbar } from 'react-bootstrap'
import { NavLink, Outlet } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import logo from './assets/logo.svg'
import './App.css'

function Navigatie() {
  return (
    <Navbar expand="md" collapseOnSelect className="bg-body-tertiary shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/">
          <img src={logo} alt="" width="36" height="36" className="me-2" />
          <span className="h5 mb-0">
            Global <span className="text-primary">News</span> Wire
          </span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="hoofdmenu" />
        <Navbar.Collapse id="hoofdmenu">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/" end eventKey="home">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contact" eventKey="contact">
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navigatie />
      <Container as="main" className="flex-grow-1 py-4">
        <Outlet />
      </Container>
      <footer className="bg-body-tertiary py-3 text-center">
        © Global News Wire | All rights reserved.
      </footer>
      <ToastContainer position="bottom-right" autoClose={3000} />
    </div>
  )
}

export default App
