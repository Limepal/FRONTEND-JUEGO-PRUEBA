import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // simulacion de validacion :v
    if (email && password) {
      login({ username: email.split('@')[0], email });
      navigate('/');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '5rem auto', textAlign: 'center' }}>
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input 
          type="email" placeholder="Correo" required 
          value={email} onChange={(e) => setEmail(e.target.value)} 
          style={{ padding: '0.5rem' }}
        />
        <input 
          type="password" placeholder="Contraseña" required 
          value={password} onChange={(e) => setPassword(e.target.value)} 
          style={{ padding: '0.5rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem' }}>Entrar</button>
      </form>
      <p>¿No tienes cuenta? <Link to="/register">Regístrate</Link></p>
    </div>
  );
};