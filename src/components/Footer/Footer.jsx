import { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import './Footer.css'

const socialLinks = [
  { icon: 'bi-facebook', href: '#' },
  { icon: 'bi-twitter', href: '#' },
  { icon: 'bi-youtube', href: '#' },
  { icon: 'bi-linkedin', href: '#' },
]

const footerLinksLeft = ['About', 'Programs', 'Platform & Solutions']
const footerLinksRight = ['Our Partners', 'Resources', 'Contact Us']

const Footer = () => {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    // Handle subscribe logic
    setEmail('')
  }

  return (
    <footer>
      <Container className="pb-5">
        <Row>
          {/* Brand & Social */}
          <Col lg={4} className="mb-4">
            <div className="footer-logo mb-4">
              <span className="logo-orange">e</span>
              <span className="logo-blue">GOV</span>
            </div>
            <p className="text-muted small mb-4 pe-5 me-5">
              Technology for large scale transformation in public service delivery.
            </p>
            <div className="social-icons">
              {socialLinks.map((social, index) => (
                <a href={social.href} key={index}>
                  <i className={`bi ${social.icon}`}></i>
                </a>
              ))}
            </div>
          </Col>

          {/* Useful Links */}
          <Col lg={4} className="mb-4">
            <h6 className="fw-bold mb-4">Useful Links</h6>
            <Row>
              <Col xs={6} className="footer-links">
                {footerLinksLeft.map((link, i) => (
                  <a href="#" key={i}>{link}</a>
                ))}
              </Col>
              <Col xs={6} className="footer-links">
                {footerLinksRight.map((link, i) => (
                  <a href="#" key={i}>{link}</a>
                ))}
              </Col>
            </Row>
          </Col>

          {/* Subscribe */}
          <Col lg={4} className="mb-4">
            <h6 className="fw-bold mb-4">Subscribe Now</h6>
            <p className="text-muted small">
              We're driving change globally. Be a part of the movement. Subscribe below.
            </p>
            <form onSubmit={handleSubscribe} className="subscribe-form position-relative mt-3 w-75">
              <input
                type="email"
                className="form-control"
                placeholder="Email id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn">
                <i className="bi bi-arrow-right"></i>
              </button>
            </form>
          </Col>
        </Row>
      </Container>

      {/* Bottom Bar */}
      <div className="footer-bottom pb-4 pt-4">
        <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center">
          <div className="mb-3 mb-md-0">© 2026 eGov Foundation. All rights reserved.</div>
          <div className="d-flex">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms and conditions</a>
          </div>
        </Container>
      </div>
    </footer>
  )
}

export default Footer
