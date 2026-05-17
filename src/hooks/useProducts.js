import { useState, useEffect } from 'react'

const BASE_URL = 'http://localhost:3001/products'

function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // READ - fetch all products
  useEffect(() => {
    fetch(BASE_URL)
      .then(res => res.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  // CREATE - add a new product
  function addProduct(newProduct) {
    return fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct),
    })
      .then(res => res.json())
      .then(saved => setProducts(prev => [...prev, saved]))
  }

  // UPDATE - edit a product (PATCH)
  function updateProduct(id, updatedFields) {
    return fetch(`${BASE_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedFields),
    })
      .then(res => res.json())
      .then(updated => {
        setProducts(prev =>
          prev.map(p => (p.id === updated.id ? updated : p))
        )
      })
  }

  // DELETE - remove a product
  function deleteProduct(id) {
    return fetch(`${BASE_URL}/${id}`, { method: 'DELETE' })
      .then(() => setProducts(prev => prev.filter(p => p.id !== id)))
  }

  return { products, loading, error, addProduct, updateProduct, deleteProduct }
}

export default useProducts