import { useState, useEffect } from 'react';
import { userService } from '../services/userService';
import '../styles/adminUsers.css';

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    birthdate: '',
    country: ''
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (error) {
      alert('Error al cargar usuarios');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingUser) {
        await userService.updateUser(editingUser.id, formData);
        alert('Usuario actualizado exitosamente');
      } else {
        await userService.createUser({
          ...formData,
          createdAt: new Date().toISOString()
        });
        alert('Usuario creado exitosamente');
      }

      setShowModal(false);
      resetForm();
      loadUsers();
    } catch (error) {
      alert('Error al guardar el usuario');
      console.error(error);
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setFormData({
      fullname: user.fullname,
      email: user.email,
      password: user.password || '',
      birthdate: user.birthdate,
      country: user.country
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este usuario?')) return;

    try {
      await userService.deleteUser(id);
      alert('Usuario eliminado exitosamente');
      loadUsers();
    } catch (error) {
      alert('Error al eliminar el usuario');
      console.error(error);
    }
  };

  const openCreateModal = () => {
    resetForm();
    setEditingUser(null);
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      fullname: '',
      email: '',
      password: '',
      birthdate: '',
      country: ''
    });
  };

  if (loading) {
    return (
      <div className="container text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <main className="container py-5">
      <h1 className="text-center mb-4">ADMINISTRADOR DE USUARIOS</h1>

      <div className="boton-agregar mb-4">
        <button className="btn btn-success" onClick={openCreateModal}>
          <i className="fa-solid fa-plus"></i> Agregar usuario
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Fecha Nacimiento</th>
              <th>País</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.fullname}</td>
                <td>{user.email}</td>
                <td>{user.birthdate}</td>
                <td>{user.country}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => handleEdit(user)}
                  >
                    <i className="fa-solid fa-pen"></i>
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(user.id)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="btn-cerrar" onClick={() => setShowModal(false)}>
              &times;
            </button>
            <h2>{editingUser ? 'Editar Usuario' : 'Agregar Usuario'}</h2>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="fullname">Nombre Completo</label>
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  className="form-control"
                  value={formData.fullname}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password">Contraseña</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="form-control"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="8"
                  required={!editingUser}
                />
              </div>

              <div className="mb-3">
                <label htmlFor="birthdate">Fecha de Nacimiento</label>
                <input
                  type="date"
                  id="birthdate"
                  name="birthdate"
                  className="form-control"
                  value={formData.birthdate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="country">País</label>
                <select
                  id="country"
                  name="country"
                  className="form-control"
                  value={formData.country}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecciona un país</option>
                  <option value="AR">Argentina</option>
                  <option value="BR">Brasil</option>
                  <option value="BOL">Bolivia</option>
                  <option value="CHL">Chile</option>
                  <option value="COL">Colombia</option>
                  <option value="PY">Paraguay</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                {editingUser ? 'Actualizar' : 'Crear'} Usuario
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default AdminUsers;
