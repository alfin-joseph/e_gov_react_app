import { useState, useEffect, useMemo } from 'react'
import { fetchProducts } from './productsData'

/**
 * Custom hook that fetches products, manages loading/error state,
 * and exposes filtered results based on search query and category.
 */
const useProducts = () => {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All Articles')

  // Fetch products on mount (simulates API call)
  useEffect(() => {
    let cancelled = false

    const loadProducts = async () => {
      setIsLoading(true)
      setError(null)
      try {
        const data = await fetchProducts(1200)
        if (!cancelled) {
          setProducts(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError('Failed to load products. Please try again.')
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    loadProducts()

    return () => {
      cancelled = true
    }
  }, [])

  // Filtered products — derived state via useMemo
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === 'All Articles' || product.category === activeCategory
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [products, searchQuery, activeCategory])

  return {
    products: filteredProducts,
    allProducts: products,
    isLoading,
    error,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
  }
}

export default useProducts
