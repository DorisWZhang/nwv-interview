import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:3001/products/20001')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Product not found')
        }
        return response.json()
      })
      .then((data) => {
        setProduct(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="container">Loading...</div>
  if (error) return <div className="container">Error: {error}</div>
  if (!product) return <div className="container">No product found</div>

  return (
    <div className="container">
      <div className="product-card">
        <h1>{product.name}</h1>
        <p className="product-id">ID: {product.id}</p>

        {product.imageUrls && product.imageUrls.length > 0 && (
          <div className="product-images">
            {product.imageUrls.map((url, index) => (
              <img
                key={index}
                src={url}
                alt={`${product.name} - ${index + 1}`}
                className="product-image"
              />
            ))}
          </div>
        )}

        <p className="product-description">{product.description}</p>
        <p className="product-seller">Seller: <strong>{product.seller}</strong></p>
      </div>
    </div>
  )
}

export default App
