import { Container } from 'react-bootstrap'
import './Supporters.css'

const supporters = [
  'OMIDYAR NETWORK',
  'GATES FOUNDATION',
  'TATA TRUSTS',
  'NILEKANI PHILANTHROPIES',
]

const Supporters = () => {
  return (
    <section className="supporters pb-5">
      <Container className="pb-4">
        <h4 className="mb-4 text-start"><b>Our Supporters</b></h4>
        <div className="supporter-logos d-flex flex-wrap justify-content-start gap-5 w-100 mt-4">
          {supporters.map((name, index) => (
            <h5 key={index} className="fw-bold text-muted mb-0">{name}</h5>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Supporters
