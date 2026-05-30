import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL    = '/api/carros';
const ENTIDAD    = 'Carro';
const ENTIDAD_PL = 'Carros';
const FORM_INICIAL = { marca: '', modelo: '', precio: '' };

function Dashboard({ usuario, onLogout }) {
  const [registros, setRegistros]   = useState([]);
  const [formulario, setFormulario] = useState(FORM_INICIAL);
  const [editandoId, setEditandoId] = useState(null);
  const [error, setError]           = useState('');
  const [cargando, setCargando]     = useState(false);

  useEffect(() => { cargarRegistros(); }, []);

  const cargarRegistros = async () => {
    setCargando(true);
    try { setRegistros((await axios.get(API_URL)).data); }
    catch { setError('No se pudo cargar la lista.'); }
    finally { setCargando(false); }
  };

  const handleChange  = e => setFormulario({ ...formulario, [e.target.name]: e.target.value });
  const handleCancelar = () => { setFormulario(FORM_INICIAL); setEditandoId(null); setError(''); };
  const handleEditar  = r => { setEditandoId(r.id); setFormulario({ ...r }); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setError('');
    try {
      editandoId
        ? await axios.put(`${API_URL}/${editandoId}`, { ...formulario, precio: Number(formulario.precio) })
        : await axios.post(API_URL, { ...formulario, precio: Number(formulario.precio) });
      handleCancelar();
      cargarRegistros();
    } catch (err) {
      console.log(err.response?.data);
      setError(err.response?.data?.error || 'Error al guardar.');
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Seguro que quieres eliminar este registro?')) return;
    try { await axios.delete(`${API_URL}/${id}`); cargarRegistros(); }
    catch { setError('No se pudo eliminar.'); }
  };

  const th = { padding: '12px', textAlign: 'left', border: '1px solid #454d55' };
  const td = { padding: '10px', border: '1px solid #dee2e6' };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '8px' }}>
        <span>👋 Hola, <strong>{usuario}</strong> — Panel de {ENTIDAD_PL}</span>
        <button onClick={onLogout} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>Cerrar sesión</button>
      </div>

      {error && <p style={{ color: 'red', backgroundColor: '#ffe0e0', padding: '10px', borderRadius: '4px' }}>⚠️ {error}</p>}

      <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h3>{editandoId ? `✏️ Editar ${ENTIDAD}` : `➕ Nuevo ${ENTIDAD}`}</h3>
        <form onSubmit={handleGuardar}>
          {[['marca','Marca','text','Modelo del vehiculo',true],['modelo','Modelo','text',' opcional',false],['precio','Precio','number','0.00',true]].map(([name, label, type, ph, req]) => (
            <div key={name} style={{ marginBottom: '12px' }}>
              <label>{label}:</label><br />
              <input
                name={name}
                type={type}
                step={name === 'precio' ? '0.01' : undefined}
                value={formulario[name]}
                onChange={handleChange}
                placeholder={ph}
                required={req}
                style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
              />
            </div>
          ))}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{ padding: '10px 20px', backgroundColor: editandoId ? '#ffc107' : '#28a745', color: editandoId ? '#333' : 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              {editandoId ? '💾 Actualizar' : '➕ Agregar'}
            </button>
            {editandoId && <button type="button" onClick={handleCancelar} style={{ padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Cancelar</button>}
          </div>
        </form>
      </div>

      <h3>📋 Lista de {ENTIDAD_PL}</h3>
      {cargando ? <p>Cargando...</p> : registros.length === 0 ? <p style={{ color: '#888' }}>Sin registros todavía.</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#343a40', color: 'white' }}>
              {['ID','Marca','Modelo','Precio','Acciones'].map(h => <th key={h} style={th}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {registros.map((r, i) => (
              <tr key={r.id} style={{ backgroundColor: i % 2 === 0 ? '#f9f9f9' : 'white' }}>
                <td style={td}>{r.id}</td>
                <td style={td}>{r.marca}</td>
                <td style={td}>{r.modelo}</td>
                <td style={td}>${Number(r.precio).toFixed(2)}</td>
                <td style={td}>
                  <button onClick={() => handleEditar(r)} style={{ marginRight: '8px', padding: '5px 10px', backgroundColor: '#ffc107', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>✏️ Editar</button>
                  <button onClick={() => handleEliminar(r.id)} style={{ padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '3px', cursor: 'pointer' }}>🗑️ Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Dashboard;