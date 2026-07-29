const API_URL = import.meta.env.VITE_API_URL || '/api'

const demoProducts = [
  { id: 1, name: 'Prizm Silver Rookie', player: 'Jayden Daniels', year: '2024', brand: 'Panini Prizm', sport: 'Football', grade: '10', grader: 'PSA', price: 485, featured: true, newArrival: true, accent: 'violet', inventoryLabel: 'Only 1 available' },
  { id: 2, name: 'Downtown! Case Hit', player: 'C.J. Stroud', year: '2023', brand: 'Donruss', sport: 'Football', grade: '9', grader: 'PSA', price: 1295, featured: true, newArrival: false, accent: 'blue', inventoryLabel: 'Only 1 available' },
  { id: 3, name: 'Chrome Refractor', player: 'Victor Wembanyama', year: '2023', brand: 'Topps Chrome', sport: 'Basketball', grade: '10', grader: 'PSA', price: 725, featured: true, newArrival: true, accent: 'gold', inventoryLabel: 'Only 1 available' },
  { id: 4, name: 'Bowman 1st Prospect', player: 'Paul Skenes', year: '2023', brand: 'Bowman Chrome', sport: 'Baseball', grade: '10', grader: 'BGS', price: 310, featured: false, newArrival: true, accent: 'red', inventoryLabel: 'Only 1 available' },
  { id: 5, name: 'Color Blast Insert', player: 'Anthony Edwards', year: '2020', brand: 'Panini Prizm', sport: 'Basketball', grade: '9.5', grader: 'BGS', price: 890, featured: true, newArrival: false, accent: 'aqua', inventoryLabel: 'Only 1 available' },
  { id: 6, name: 'Young Guns Rookie', player: 'Connor Bedard', year: '2023', brand: 'Upper Deck', sport: 'Hockey', grade: '10', grader: 'PSA', price: 545, featured: false, newArrival: true, accent: 'ice', inventoryLabel: 'Only 1 available' },
  { id: 7, name: 'Select Field Level', player: 'Joe Burrow', year: '2020', brand: 'Panini Select', sport: 'Football', grade: '9', grader: 'PSA', price: 265, featured: false, newArrival: false, accent: 'orange', inventoryLabel: 'Only 1 available' },
  { id: 8, name: 'Topps Gold /2024', player: 'Elly De La Cruz', year: '2024', brand: 'Topps', sport: 'Baseball', grade: '10', grader: 'SGC', price: 395, featured: false, newArrival: true, accent: 'green', inventoryLabel: 'Only 1 available' },
]

function filterDemo({ query = '', sport = 'All', sort = 'featured' }) {
  const normalized = query.toLowerCase()
  return demoProducts
    .filter((item) => sport === 'All' || item.sport === sport)
    .filter((item) => `${item.player} ${item.name} ${item.brand} ${item.sport}`.toLowerCase().includes(normalized))
    .sort((a, b) => {
      if (sort === 'price-low') return a.price - b.price
      if (sort === 'price-high') return b.price - a.price
      if (sort === 'newest') return Number(b.newArrival) - Number(a.newArrival)
      return Number(b.featured) - Number(a.featured)
    })
}

export async function getProducts(filters, signal) {
  const params = new URLSearchParams(filters)
  try {
    const response = await fetch(`${API_URL}/products?${params}`, { signal })
    if (!response.ok) throw new Error('Could not load inventory')
    return await response.json()
  } catch (error) {
    if (error.name === 'AbortError') throw error
    return filterDemo(filters)
  }
}
