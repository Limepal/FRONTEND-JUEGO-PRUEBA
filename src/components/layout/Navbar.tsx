import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#333', color: 'white' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Tienda Juegos</Link>
      
      <div>
    
        <Link to="/cart" style={{ color: 'white', marginRight: '1rem', textDecoration: 'none' }}>
            🛒 Carrito ({totalItems})
        </Link>
        {user ? (
          <>
            <span style={{ marginRight: '1rem' }}>Hola, {user.username}</span>
            <button onClick={logout}>Salir</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ marginRight: '1rem', color: 'white' }}>Login</Link>
            <Link to="/register" style={{ color: 'white' }}>Registro</Link>
          </>
        )}
      </div>
    </nav>
  );
};