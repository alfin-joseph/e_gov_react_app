import { Container, Row, Col, Card } from 'react-bootstrap'
import './SustainingChange.css'

const quotes = [
  {
    text: '"Technology is a great enabler for large scale transformation."',
    author: '- Dr. Sharma',
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    text: '"Inclusive digital architecture enables a sustainable future."',
    author: '- R. Kumar',
    image: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
]

const QuoteCard = ({ text, author, image }) => (
  <Card className="quote-card border-0 shadow-sm h-100">
    <Card.Body className="p-4 d-flex align-items-center">
      <img src={image} alt="testimonial" className="testimonial-img rounded-circle shadow-sm" />
      <div className="ms-4 text-start position-relative">
        <p className="mb-2 fw-medium text-muted position-relative z-1">{text}</p>
        <h6 className="fw-bold mb-0 text-primary">{author}</h6>
      </div>
    </Card.Body>
  </Card>
)

const SustainingChange = () => {
  return (
    <section className="sustaining-change position-relative">
      <Container>
        <h2>
          20 years of reimagining for citizens and<br />
          <span className="highlight-text">sustaining change</span>
        </h2>
        <p>
          Technology is powerful, but is only one piece of the puzzle, when it comes to enhancing 
          the quality of life for every citizen. To have sustainable impact at scale, the collective 
          energy of local networks to solve local problems needs to be tapped into. Our partners & 
          networks bring this collective energy to life. The ecosystem already exists; our task is to 
          facilitate and amplify their efforts. For 20 years, we've been turning small steps into 
          lasting, meaningful change, so that no citizen is left behind.
        </p>

        <Row className="justify-content-center mt-5">
          {quotes.map((quote, index) => (
            <Col md={5} className="mb-4" key={index}>
              <QuoteCard {...quote} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default SustainingChange
