import { useState } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import cardImage from '../../assets/card_health.png'
import './Features.css'

const categories = ['Public Health', 'Public Finance', 'Social Protection', 'Waste & Sanitation']

const featureCards = [
  {
    stat: '210+',
    description: 'ICUs supported in\nIndia and globally',
    colorClass: 'fc-cyan',
    image: cardImage,
    alt: 'ICU Graphic',
  },
  {
    stat: '2 Bn',
    description: 'COVID-19 vaccination\ncertificates issued',
    colorClass: 'fc-blue',
    image: cardImage,
    alt: 'Vaccine Graphic',
  },
]

const FeatureCard = ({ stat, description, colorClass, image, alt }) => (
  <div className={`feature-card ${colorClass}`}>
    <h4>{stat}</h4>
    <p>{description}</p>
    <Button variant="light" className="mt-auto feature-card-btn">Read story</Button>
    <img src={image} alt={alt} className="img-fluid" />
  </div>
)

const Features = () => {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <section className="features-section">
      <Container>
        <div className="features-card">
          <Row>
            <Col lg={4} className="mb-4">
              <h3>Big problems need <br /><b>bold approaches</b></h3>
              <div className="mt-4">
                {categories.map((cat, index) => (
                  <button
                    key={index}
                    className={`pill-btn ${activeCategory === index ? 'active' : ''}`}
                    onClick={() => setActiveCategory(index)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </Col>
            {featureCards.map((card, index) => (
              <Col lg={4} className="mb-4" key={index}>
                <FeatureCard {...card} />
              </Col>
            ))}
          </Row>
        </div>
      </Container>
    </section>
  )
}

export default Features
