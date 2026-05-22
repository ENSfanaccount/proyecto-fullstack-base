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
    <div style={{ maxWidth: '400px', margin: '50px auto', border: '1px solid #ccc', padding: '30px', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center' }}>Iniciar Sesión</h2>
      {error && <p style={{ color: 'red', backgroundColor: '#ffe0e0', padding: '10px', borderRadius: '4px' }}>⚠️ {error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Usuario:</label><br />
          <input type="text" value={usuario} onChange={e => setUsuario(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }}
            placeholder="Escribe tu usuario" required />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label>Contraseña:</label><br />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', marginTop: '5px', boxSizing: 'border-box' }}
            placeholder="Escribe tu contraseña" required />
        </div>
        <button type="submit" disabled={cargando}
          style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: cargando ? 'not-allowed' : 'pointer', fontSize: '16px' }}>
          {cargando ? 'Cargando...' : 'Entrar'}
        </button>
      </form>
      <p style={{ textAlign: 'center', color: '#888', marginTop: '15px', fontSize: '13px' }}>
        Prueba: <strong>admin</strong> / <strong>1234</strong>
      </p>
    </div>
  );
}
export default Login;
