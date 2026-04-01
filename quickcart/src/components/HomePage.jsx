import { useCart } from '../context/CartContext';
import ProductList from './ProductList';

function HomePage({ products, searchTerm }) {
  const { addToCart } = useCart();

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="home-page">
      {searchTerm && (
        <p style={{ padding: '1rem', color: '#666' }}>
          Showing {filtered.length} results for "{searchTerm}"
        </p>
      )}

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#999' }}>
          <h3>No products found for "{searchTerm}"</h3>
          <p>Try searching something else!</p>
        </div>
      ) : (
        <ProductList products={filtered} onAddToCart={addToCart} />
      )}
    </div>
  );
}

export default HomePage;