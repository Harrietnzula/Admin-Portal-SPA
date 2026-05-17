import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import useProducts from '../hooks/useProducts'

function ProductDetail() {
  const { id } = useParams()
  const { products, loading, updateProduct, deleteProduct } = useProducts()
  const navigate = useNavigate()

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(null)

  // Find the product by id
  useEffect(() => {
    if (products.length > 0) {
      const found = products.find(p => p.id === id)
      setForm(found)
    }
  }, [products, id])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleUpdate() {
    updateProduct(id, {
      name: form.name,
      price: parseFloat(form.price),
      category: form.category,
      stock: parseInt(form.stock),
      description: form.description,
    }).then(() => {
      setEditing(false)
    })
  }

  function handleDelete() {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id).then(() => navigate('/products'))
    }
  }

  if (loading || !form) return <p style={{ padding: '2rem' }}>Loading...</p>

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/products')} style={styles.backBtn}>
        ← Back to Products
      </button>

      <div style={styles.card}>
        <div style={styles.cardHeader}>
          <h1>{form.name}</h1>
          <div style={styles.actions}>
            <button
              onClick={() => setEditing(!editing)}
              style={styles.editBtn}
            >
              {editing ? 'Cancel' : 'Edit'}
            </button>
            <button onClick={handleDelete} style={styles.deleteBtn}>
              Delete
            </button>
          </div>
        </div>

        {editing ? (
          <div>
            <div style={styles.group}>
              <label style={styles.label}>Product Name</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Price ($)</label>
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Category</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Stock</label>
              <input
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div style={styles.group}>
              <label style={styles.label}>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                style={{ ...styles.input, height: '100px' }}
              />
            </div>
            <button onClick={handleUpdate} style={styles.saveBtn}>
              Save Changes
            </button>
          </div>
        ) : (
          <div>
            <div style={styles.detail}>
              <span style={styles.detailLabel}>Category</span>
              <span>{form.category}</span>
            </div>
            <div style={styles.detail}>
              <span style={styles.detailLabel}>Price</span>
              <span>${form.price}</span>
            </div>
            <div style={styles.detail}>
              <span style={styles.detailLabel}>Stock</span>
              <span>{form.stock} units</span>
            </div>
            <div style={styles.detail}>
              <span style={styles.detailLabel}>Description</span>
              <span>{form.description}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem', maxWidth: '650px', margin: '0 auto' },
  backBtn: {
    marginBottom: '1rem',
    padding: '0.4rem 1rem',
    cursor: 'pointer',
    backgroundColor: 'transparent',
    border: '1px solid #ccc',
    borderRadius: '6px',
  },
  card: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
  },
  actions: { display: 'flex', gap: '0.8rem' },
  editBtn: {
    padding: '0.4rem 1rem',
    backgroundColor: '#1a1a2e',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  deleteBtn: {
    padding: '0.4rem 1rem',
    backgroundColor: '#e63946',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  saveBtn: {
    marginTop: '1rem',
    padding: '0.6rem 1.5rem',
    backgroundColor: '#2a9d8f',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  detail: {
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '1rem',
    borderBottom: '1px solid #eee',
    paddingBottom: '0.8rem',
  },
  detailLabel: { fontWeight: 'bold', marginBottom: '0.2rem', color: '#555' },
  group: { marginBottom: '1rem' },
  label: { display: 'block', marginBottom: '0.4rem', fontWeight: 'bold' },
  input: {
    width: '100%',
    padding: '0.6rem 0.8rem',
    fontSize: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    boxSizing: 'border-box',
  },
}

export default ProductDetail