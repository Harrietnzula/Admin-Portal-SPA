import { useNavigate } from 'react-router-dom'

function Landing() {
  const navigate = useNavigate()

  return (
    <div style={styles.wrapper}>

      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to <span style={styles.accent}>AdminPortal</span></h1>
        <p style={styles.heroSub}>
          Manage your e-commerce products with ease. Add, edit, search, and delete products from one clean dashboard.
        </p>
        <div style={styles.heroBtns}>
          <button onClick={() => navigate('/products')} style={styles.primaryBtn}>
            View Products
          </button>
          <button onClick={() => navigate('/products/new')} style={styles.secondaryBtn}>
            + Add Product
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div style={styles.features}>
        <div style={styles.card}>
          <span style={styles.icon}>📦</span>
          <h3>Product Management</h3>
          <p>View all your products in one place with a clean, sortable table.</p>
        </div>
        <div style={styles.card}>
          <span style={styles.icon}>🔍</span>
          <h3>Live Search</h3>
          <p>Instantly filter products by name or category as you type.</p>
        </div>
        <div style={styles.card}>
          <span style={styles.icon}>✏️</span>
          <h3>Edit & Delete</h3>
          <p>Update product details or remove items directly from the portal.</p>
        </div>
      </div>

    </div>
  )
}

const styles = {
  wrapper: {
    minHeight: '100vh',
  },
  hero: {
    backgroundColor: '#1a1a2e',
    color: 'white',
    padding: '5rem 2rem',
    textAlign: 'center',
  },
  heroTitle: {
    fontSize: '3rem',
    marginBottom: '1rem',
  },
  accent: {
    color: '#e63946',
  },
  heroSub: {
    fontSize: '1.2rem',
    maxWidth: '600px',
    margin: '0 auto 2rem',
    color: '#ccc',
    lineHeight: '1.7',
  },
  heroBtns: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
  },
  primaryBtn: {
    padding: '0.8rem 2rem',
    backgroundColor: '#e63946',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  secondaryBtn: {
    padding: '0.8rem 2rem',
    backgroundColor: 'transparent',
    color: 'white',
    border: '2px solid white',
    borderRadius: '6px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  features: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    padding: '4rem 2rem',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    width: '280px',
    textAlign: 'center',
    lineHeight: '1.7',
  },
  icon: {
    fontSize: '2.5rem',
    display: 'block',
    marginBottom: '1rem',
  },
}

export default Landing