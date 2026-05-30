import { useState } from 'react';
import axios from 'axios';

function Login({ onLogin }) {
  const [usuario, setUsuario]   = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setCargando(true);
    try {
      const res = await axios.post('/api/login', { usuario, password });
      onLogin(res.data.usuario);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al iniciar sesión.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', border: '1px solid #0d0d0d', padding: '30px', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>Iniciar Sesión</h2>
      {error && <p style={{ color: 'red', backgroundColor: '#a72121', padding: '10px', borderRadius: '4px' }}>⚠️ {error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Usuario:</label><br />
          <input type="text" value={usuario} onChange={e => setUsuario(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }}
            placeholder="usuario" required />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label>Contraseña:</label><br />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }}
            placeholder="contraseña" required />
        </div>
        <button type="submit" disabled={cargando}
          style={{ width: '100%', padding: '10px', backgroundColor: '#0a7c06', color: 'white', border: 'none', borderRadius: '4px', cursor: cargando ? 'not-allowed' : 'pointer', fontSize: '16px' }}>
          {cargando ? 'Cargando...' : 'Entrar'}
        </button>
      </form>
      <p style={{ textAlign: 'center', color: '#888', marginTop: '15px', fontSize: '13px' }}>
        Prueba: <strong>Casta</strong> / <strong>Venado07</strong>
      </p>
    </div>
  );
}
export default Login;
