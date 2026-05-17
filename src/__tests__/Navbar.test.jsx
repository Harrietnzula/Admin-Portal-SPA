import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Navbar from '../components/Navbar'

describe('Navbar', () => {
  it('renders the brand name', () => {
    render(<BrowserRouter><Navbar /></BrowserRouter>)
    expect(screen.getByText(/AdminPortal/i)).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<BrowserRouter><Navbar /></BrowserRouter>)
    expect(screen.getByText(/Home/i)).toBeInTheDocument()
    expect(screen.getByText(/Products/i)).toBeInTheDocument()
    expect(screen.getByText(/Add Product/i)).toBeInTheDocument()
  })
})