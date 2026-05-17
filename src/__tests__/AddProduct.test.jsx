import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import AddProduct from '../pages/AddProduct'
import * as useProductsModule from '../hooks/useProducts'

// Mock the custom hook
jest.mock('../hooks/useProducts', () => ({
  __esModule: true,
  default: () => ({
    addProduct: jest.fn(() => Promise.resolve()),
    products: [],
    loading: false,
    error: null,
  }),
}))

describe('AddProduct', () => {
  it('renders the form fields', () => {
    render(<BrowserRouter><AddProduct /></BrowserRouter>)
    expect(screen.getByPlaceholderText(/Wireless Mouse/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/29.99/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Electronics/i)).toBeInTheDocument()
  })

  it('updates input values when typed into', () => {
    render(<BrowserRouter><AddProduct /></BrowserRouter>)
    const nameInput = screen.getByPlaceholderText(/Wireless Mouse/i)
    fireEvent.change(nameInput, { target: { value: 'Test Product' } })
    expect(nameInput.value).toBe('Test Product')
  })

  it('renders the Add Product button', () => {
    render(<BrowserRouter><AddProduct /></BrowserRouter>)
    expect(screen.getByText(/Add Product/i)).toBeInTheDocument()
  })
})