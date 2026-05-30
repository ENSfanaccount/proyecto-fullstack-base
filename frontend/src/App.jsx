import { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

function App() {
  const [usuario, setUsuario] = useState(null);
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>🛒 Mi Tienda de Carros jhosmar</h1>
      {!usuario
        ? <Login onLogin={setUsuario} />
        : <Dashboard usuario={usuario} onLogout={() => setUsuario(null)} />
      }
    </div>
  );
}
export default App;
