import { Container } from 'react-bootstrap'
import platformImage from '../../assets/platform_hero.png'
import './Platform.css'

const Platform = () => {
  return (
    <section className="platform-section mt-5 mt-lg-0">
      <div className="platform-overlay"></div>
      <Container className="position-relative z-2">
        <div className="platform-layout">
          <div className="platform-content">
            <div className="digit-brand fw-bold mb-2 pt-4">
              <span className="text-white">DI</span>
              <span className="text-warning">G</span>
              <span className="text-white">IT</span>
            </div>
            <p className="mb-0 text-white-50 small">by eGov Foundation</p>

            <h2>
              Our open source<br />
              <b>technology-for-good<br />platform</b>
            </h2>

            <p className="text-white-50 mb-5 platform-description">
              DIGIT, short for Digital Infrastructure for Governance, Inclusion and 
              Transformation is eGov's open-source platform with reusable building blocks 
              and shared data registries that can be used to build solutions in multiple sectors.
            </p>
            <a href="#" className="btn-white text-decoration-none d-inline-block pb-4 pb-lg-0">
              Explore platform
            </a>
          </div>
          <div className="platform-image-wrapper">
            <img src={platformImage} alt="DIGIT Platform" className="platform-image" />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Platform
