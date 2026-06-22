import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export const RegisterPage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden');
      return;
    }

    //registro exitoso en API
    if (username && email && password) {
      
      login({ username, email });
      navigate('/');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '5rem auto', textAlign: 'center' }}>
      <h2>Crear Cuenta</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input 
          type="text" placeholder="Nombre de usuario" required 
          value={username} onChange={(e) => setUsername(e.target.value)} 
          style={{ padding: '0.5rem' }}
        />
        <input 
          type="email" placeholder="Correo electrónico" required 
          value={email} onChange={(e) => setEmail(e.target.value)} 
          style={{ padding: '0.5rem' }}
        />
        <input 
          type="password" placeholder="Contraseña" required 
          value={password} onChange={(e) => setPassword(e.target.value)} 
          style={{ padding: '0.5rem' }}
        />
        <input 
          type="password" placeholder="Confirmar contraseña" required 
          value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} 
          style={{ padding: '0.5rem' }}
        />
        <button type="submit" style={{ padding: '0.5rem', background: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}>
          Registrarse
        </button>
      </form>
      <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </div>
  );
};