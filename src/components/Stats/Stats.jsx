import { Container, Row, Col } from 'react-bootstrap'
import './Stats.css'

const statsData = [
  { value: '1.1 Billion+', description: 'Public services delivered' },
  { value: '50+ Partners', description: 'From technology, governments and NGOs' },
]

const Stats = () => {
  return (
    <section className="stats-section pb-5">
      <div className="stats-overlay"></div>
      <Container className="stats-content pt-5">
        <h2>1,000,000,000+</h2>
        <p className="fs-5 mt-3 mb-5 fw-light">
          Citizens availing public services through eGov's Digital Public Goods (DPG)
        </p>
        <Row className="justify-content-center mt-4 text-start">
          {statsData.map((stat, index) => (
            <Col md={4} key={index}>
              <div className="stats-subtext">{stat.value}</div>
              <div className="small fw-light">{stat.description}</div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Stats
