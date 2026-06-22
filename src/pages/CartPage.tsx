import { useCart } from '../context/CartContext';
import { Navbar } from '../components/layout/Navbar';
import { Link } from 'react-router-dom';

export const CartPage = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <div>
      <Navbar />
      <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
        <h2>Tu Carrito de Compras</h2>
        
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <p>Tu carrito está vacío.</p>
            <Link to="/" style={{ color: '#007BFF', textDecoration: 'none' }}>Volver al catálogo</Link>
          </div>
        ) : (
          <>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {cart.map((item) => (
                <li key={item.id} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between', 
                  borderBottom: '1px solid #ccc', 
                  padding: '1rem 0' 
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <img src={item.imageUrl} alt={item.title} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div>
                      <h4 style={{ margin: '0 0 0.5rem 0' }}>{item.title}</h4>
                      <p style={{ margin: 0 }}>Cantidad: {item.quantity}</p>
                    </div>
                  </div>
                  
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontWeight: 'bold' }}>${(item.price * item.quantity).toFixed(2)}</p>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{ padding: '0.25rem 0.5rem', background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Eliminar
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', padding: '1rem', background: '#f9f9f9', borderRadius: '8px' }}>
              <h3>Total: ${totalPrice.toFixed(2)}</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button 
                  onClick={clearCart}
                  style={{ padding: '0.5rem 1rem', border: '1px solid #ccc', background: 'white', cursor: 'pointer', borderRadius: '4px' }}
                >
                  Vaciar Carrito
                </button>
                <button 
                  style={{ padding: '0.5rem 1rem', background: '#007BFF', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '4px' }}
                >
                  Proceder al Pago
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};