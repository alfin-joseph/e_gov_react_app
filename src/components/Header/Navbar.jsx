import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap'
import './Header.css'

const navItems = [
  { label: 'About eGov', hasDropdown: true },
  { label: 'Programs', hasDropdown: true },
  { label: 'Platform & Solutions', hasDropdown: true },
  { label: 'Our Partner', hasDropdown: true },
  { label: 'Resources', hasDropdown: true },
  { label: 'Get Involved', hasDropdown: true },
]

const Navbar = () => {
  return (
    <BsNavbar expand="lg" sticky="top" className="main-navbar">
      <Container>
        <BsNavbar.Brand href="#">
          <span className="logo-orange">e</span>
          <span className="logo-blue">GOV</span>
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="main-nav" />
        <BsNavbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-center">
            {navItems.map((item, index) => (
              <Nav.Link key={index} href="#">
                {item.label}
                {item.hasDropdown && <i className="bi bi-chevron-down small ms-1"></i>}
              </Nav.Link>
            ))}
            <Nav.Link href="#" className="ms-2">
              <i className="bi bi-search"></i>
            </Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  )
}

export default Navbar
