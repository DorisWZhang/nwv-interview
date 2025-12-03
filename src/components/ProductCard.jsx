import '../styles/ProductCard.css'
import ProductCardImage from './ProductCardImage';

function ProductCard({ product }) {
  const maxLength = 100;
  const shouldTruncate = product.description && product.description.length > maxLength;

  return (
    <div className="product-card">
      <ProductCardImage images={product.imageUrls} productName={product.name} />
      <div className='info-container'>
        <h1>{product.name}</h1>
        <span className="product-id">ID: {product.id}</span>
        <p className="product-description">
          {shouldTruncate
            ? `${product.description.substring(0, maxLength)}...`
            : product.description}
        </p>
        <div className='line'></div>
        <p className="product-seller">Sold by: <strong className='seller-name'>{product.seller}</strong></p>
      </div>
    </div>
  );
}

export default ProductCard;
