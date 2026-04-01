import { useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ProductList from './ProductList';

function CategoryPage({ products }) {
  const { category } = useParams();
  const { addToCart } = useCart();

  const filteredProducts = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="category-page">
      <h2 style={{ padding: '1rem 2rem', color: '#764ba2' }}>
        {category} Products ({filteredProducts.length})
      </h2>

      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
          <h3>No products found in "{category}"</h3>
          <p>Try another category!</p>
        </div>
      ) : (
        <ProductList products={filteredProducts} onAddToCart={addToCart} />
      )}
    </div>
  );
}

export default CategoryPage;