import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useProducts from '../hooks/useProducts'

function AddProduct() {
  const { addProduct } = useProducts()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: '',
  })

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    addProduct({
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
    }).then(() => navigate('/products'))
  }

  return (
    <div style={styles.container}>
      <h1>Add New Product</h1>
      <div style={styles.card}>
        <div style={styles.group}>
          <label style={styles.label}>Product Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Wireless Mouse"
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
            placeholder="e.g. 29.99"
            style={styles.input}
          />
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Category</label>
          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Electronics"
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
            placeholder="e.g. 50"
            style={styles.input}
          />
        </div>

        <div style={styles.group}>
          <label style={styles.label}>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Brief product description..."
            style={{ ...styles.input, height: '100px' }}
          />
        </div>

        <div style={styles.buttons}>
          <button onClick={() => navigate('/products')} style={styles.cancelBtn}>
            Cancel
          </button>
          <button onClick={handleSubmit} style={styles.submitBtn}>
            Add Product
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: { padding: '2rem', maxWidth: '600px', margin: '0 auto' },
  card: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  group: { marginBottom: '1.2rem' },
  label: { display: 'block', marginBottom: '0.4rem', fontWeight: 'bold' },
  input: {
    width: '100%',
    padding: '0.6rem 0.8rem',
    fontSize: '1rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    boxSizing: 'border-box',
  },
  buttons: { display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' },
  cancelBtn: {
    padding: '0.6rem 1.5rem',
    borderRadius: '6px',
    border: '1px solid #ccc',
    cursor: 'pointer',
    backgroundColor: 'white',
  },
  submitBtn: {
    padding: '0.6rem 1.5rem',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    backgroundColor: '#1a1a2e',
    color: 'white',
  },
}

export default AddProduct