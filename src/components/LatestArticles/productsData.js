import productHealth from '../../assets/product_health.png'
import productFinance from '../../assets/product_finance.png'
import productSanitation from '../../assets/product_sanitation.png'
import productSocial from '../../assets/product_social.png'
import productWater from '../../assets/product_water.png'
import productTrade from '../../assets/product_trade.png'

/**
 * Mock product/article data for the "Latest at eGov" section.
 * Simulates a JSON API response with products, categories, prices, and images.
 */
export const categories = [
  'All Articles',
  'eGov News',
  'In the News',
  'Case Study',
  'Policy Briefs',
  'Press Releases',
  'Videos',
  'Blogs',
]

export const products = [
  {
    id: 1,
    name: 'DIGIT Health — ICU Monitoring Platform',
    category: 'eGov News',
    price: 'Free / Open Source',
    image: productHealth,
    description: 'Real-time ICU monitoring powering 210+ hospitals across India and globally.',
    tag: 'eGov News',
  },
  {
    id: 2,
    name: 'mCollect — Public Finance Management',
    category: 'Case Study',
    price: 'Free / Open Source',
    image: productFinance,
    description: 'Digitising revenue collection for urban local bodies with transparent dashboards.',
    tag: 'Case Study',
  },
  {
    id: 3,
    name: 'FSM — Faecal Sludge Management',
    category: 'In the News',
    price: 'Free / Open Source',
    image: productSanitation,
    description: 'End-to-end sanitation service tracking from request to safe disposal.',
    tag: 'In the News',
  },
  {
    id: 4,
    name: 'Social Protection Delivery System',
    category: 'Policy Briefs',
    price: 'Enterprise License',
    image: productSocial,
    description: 'Unified beneficiary registry enabling targeted welfare program delivery.',
    tag: 'Policy Briefs',
  },
  {
    id: 5,
    name: 'Water Supply & Billing Module',
    category: 'Case Study',
    price: 'Free / Open Source',
    image: productWater,
    description: 'Automated meter reading, billing, and water supply management for municipalities.',
    tag: 'Case Study',
  },
  {
    id: 6,
    name: 'Trade License & Permits Portal',
    category: 'eGov News',
    price: 'Free / Open Source',
    image: productTrade,
    description: 'Streamlined business licensing and permit approval workflow for local government.',
    tag: 'eGov News',
  },
  {
    id: 7,
    name: 'COVID-19 Vaccination Certificate Engine',
    category: 'In the News',
    price: 'Free / Open Source',
    image: productHealth,
    description: '2 Bn+ vaccination certificates issued through scalable DPG infrastructure.',
    tag: 'In the News',
  },
  {
    id: 8,
    name: 'Property Tax Assessment Tool',
    category: 'Blogs',
    price: 'Enterprise License',
    image: productFinance,
    description: 'GIS-integrated property tax calculation and payment gateway for ULBs.',
    tag: 'Blogs',
  },
  {
    id: 9,
    name: 'DIGIT Sanitation — Waste Collection Optimizer',
    category: 'Videos',
    price: 'Free / Open Source',
    image: productSanitation,
    description: 'Route optimization and real-time tracking for municipal solid waste collection.',
    tag: 'Videos',
  },
]

/**
 * Simulates fetching products from an API with a network delay.
 * @param {number} delay - Simulated network delay in ms
 * @returns {Promise<Array>} Resolves with the products array
 */
export const fetchProducts = (delay = 1200) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products)
    }, delay)
  })
}
