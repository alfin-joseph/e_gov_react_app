import { Container, Row, Col, Spinner } from 'react-bootstrap'
import { categories } from './productsData'
import useProducts from './useProducts'
import ProductCard from './ProductCard'
import './LatestArticles.css'

/**
 * "Latest at eGov" section with:
 * - Search bar (filter by name/description)
 * - Category filter pills
 * - Product cards grid
 * - Loading skeleton state
 * - "No results found" empty state
 */
const LatestArticles = () => {
  const {
    products,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
  } = useProducts()

  return (
    <section className="latest-section position-relative" id="latest-articles">
      <Container>
        {/* Section Header */}
        <div className="latest-header">
          <h3 className="mb-0">
            Latest at <b><span className="logo-orange">e</span><span className="logo-blue">GOV</span></b>
          </h3>
          <p className="latest-subtitle text-muted mt-2 mb-0">
            Explore our open-source digital platforms transforming public service delivery
          </p>
        </div>

        {/* Search Bar */}
        <div className="search-bar-wrapper">
          <div className="search-bar">
            <i className="bi bi-search search-icon"></i>
            <input
              type="text"
              className="search-input"
              placeholder="Search products by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
              id="product-search"
            />
            {searchQuery && (
              <button
                className="search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="filter-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="loading-state">
            <Row>
              {[1, 2, 3].map((i) => (
                <Col md={4} className="mb-4" key={i}>
                  <div className="skeleton-card">
                    <div className="skeleton-img shimmer"></div>
                    <div className="skeleton-body">
                      <div className="skeleton-tag shimmer"></div>
                      <div className="skeleton-title shimmer"></div>
                      <div className="skeleton-text shimmer"></div>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
            <div className="text-center mt-3">
              <Spinner animation="border" variant="primary" size="sm" />
              <span className="ms-2 text-muted">Loading products...</span>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="empty-state">
            <i className="bi bi-exclamation-triangle"></i>
            <h5>Something went wrong</h5>
            <p>{error}</p>
          </div>
        )}

        {/* No Results State */}
        {!isLoading && !error && products.length === 0 && (
          <div className="empty-state">
            <i className="bi bi-search"></i>
            <h5>No results found</h5>
            <p>
              {searchQuery
                ? `No products match "${searchQuery}"${activeCategory !== 'All Articles' ? ` in ${activeCategory}` : ''}.`
                : `No products in the "${activeCategory}" category yet.`}
            </p>
            <button
              className="btn-cyan mt-3"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('All Articles')
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Product Cards Grid */}
        {!isLoading && !error && products.length > 0 && (
          <>
            <div className="results-count mb-3">
              <span className="text-muted small">
                Showing <strong>{products.length}</strong> product{products.length !== 1 ? 's' : ''}
                {activeCategory !== 'All Articles' && <> in <strong>{activeCategory}</strong></>}
                {searchQuery && <> matching "<strong>{searchQuery}</strong>"</>}
              </span>
            </div>
            <Row>
              {products.map((product) => (
                <Col md={6} lg={4} className="mb-4" key={product.id}>
                  <ProductCard {...product} />
                </Col>
              ))}
            </Row>
          </>
        )}

        {/* View All CTA */}
        {!isLoading && !error && products.length > 0 && (
          <div className="text-start mt-4 mb-2">
            <a href="#" className="btn-cyan px-4">View All</a>
          </div>
        )}
      </Container>
    </section>
  )
}

export default LatestArticles
