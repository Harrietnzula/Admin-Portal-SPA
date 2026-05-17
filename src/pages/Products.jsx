import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useProducts from '../hooks/useProducts'

function Products() {
  const { products, loading, error, deleteProduct } = useProducts()
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  // Dynamic search filter
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p style={{ padding: '2rem' }}>Loading products...</p>
  if (error) return <p style={{ padding: '2rem' }}>Error: {error}</p>

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>All Products</h1>
        <input
          type="text"
          placeholder="Search by name or category..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.search}
        />
      </div>

      {filtered.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(product => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price}</td>
                <td>{product.stock}</td>
                <td>
                  <button
                    onClick={() => navigate(`/products/${product.id}`)}
                    style={styles.viewBtn}
                  >
                    View
                  </button>
                  <button
                    onClick={() => deleteProduct(product.id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

const styles = {
  container: {
    padding: '2rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  search: {
    padding: '0.5rem 1rem',
    fontSize: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    width: '300px',
    borderCollapse: 'collapse',
  },
  viewBtn: {
    marginRight: '0.5rem',
    padding: '0.3rem 0.8rem',
    backgroundColor: '#1a1a2e',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  deleteBtn: {
    padding: '0.3rem 0.8rem',
    backgroundColor: '#e63946',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
}

export default Products