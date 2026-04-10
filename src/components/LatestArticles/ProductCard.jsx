import { Card } from 'react-bootstrap'

/**
 * A single product card displaying image, name, price, tag, and description.
 */
const ProductCard = ({ name, image, price, tag, description }) => {
  return (
    <Card className="product-card h-100">
      <div className="product-card-img-wrapper">
        <img src={image} alt={name} className="product-card-img" />
        <span className="product-price-badge">{price}</span>
      </div>
      <Card.Body className="d-flex flex-column">
        <span className="product-tag">{tag}</span>
        <Card.Title className="product-card-title fw-bold">{name}</Card.Title>
        {description && (
          <Card.Text className="product-card-desc text-muted small mt-auto">
            {description}
          </Card.Text>
        )}
      </Card.Body>
    </Card>
  )
}

export default ProductCard
