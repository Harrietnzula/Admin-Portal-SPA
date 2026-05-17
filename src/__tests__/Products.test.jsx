import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Products from '../pages/Products'

jest.mock('../hooks/useProducts', () => ({
  __esModule: true,
  default: () => ({
    products: [
      { id: '1', name: 'Wireless Headphones', price: 59.99, category: 'Electronics', stock: 120 },
      { id: '2', name: 'Running Shoes', price: 89.99, category: 'Footwear', stock: 45 },
    ],
    loading: false,
    error: null,
    deleteProduct: jest.fn(),
  }),
}))

describe('Products', () => {
  it('renders list of products', () => {
    render(<BrowserRouter><Products /></BrowserRouter>)
    expect(screen.getByText(/Wireless Headphones/i)).toBeInTheDocument()
    expect(screen.getByText(/Running Shoes/i)).toBeInTheDocument()
  })

  it('filters products based on search input', () => {
    render(<BrowserRouter><Products /></BrowserRouter>)
    const search = screen.getByPlaceholderText(/Search by name or category/i)
    fireEvent.change(search, { target: { value: 'shoes' } })
    expect(screen.queryByText(/Wireless Headphones/i)).not.toBeInTheDocument()
    expect(screen.getByText(/Running Shoes/i)).toBeInTheDocument()
  })

  it('shows no products found when search has no match', () => {
    render(<BrowserRouter><Products /></BrowserRouter>)
    const search = screen.getByPlaceholderText(/Search by name or category/i)
    fireEvent.change(search, { target: { value: 'xyz123' } })
    expect(screen.getByText(/No products found/i)).toBeInTheDocument()
  })
})