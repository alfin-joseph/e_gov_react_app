import { Container } from 'react-bootstrap'
import heroImage from '../../assets/hero_image.png'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero pb-5" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero-overlay"></div>
      <Container className="position-relative z-2">
        <div className="hero-content pt-4 pb-5">
          <h1>
            20 years of digital<br />
            transformation in<br />
            public service delivery<br />
            <span className="highlight">It's possible.</span>
          </h1>
          <p>Building digital infrastructure for public service delivery to enhance citizens' lives at national scale.</p>
          <div className="d-flex align-items-center mt-4">
            <a href="#" className="btn-cyan">Our Approach</a>
            <a href="#" className="play-video">
              <i className="bi bi-play-fill"></i> Play video
            </a>
          </div>
        </div>
      </Container>
      <div className="hero-wave"></div>
    </section>
  )
}

export default Hero
