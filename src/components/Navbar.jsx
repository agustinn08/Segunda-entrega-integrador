import { useState } from 'react';
import { Link } from 'react-router-dom';
import ModalRegistro from './ModalRegistro';
import '../styles/navbar.css';

function Navbar() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="logo-container">
          <Link to="/">
            <img
              src="https://png.pngtree.com/png-clipart/20210912/original/pngtree-letter-a-logo-png-design-vector-png-image_6760063.jpg"
              alt="Logo"
              className="logo"
              width="60"
            />
          </Link>
        </div>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Inicio</Link>
          <a 
            href="#" 
            className="nav-link"
            onClick={(e) => { e.preventDefault(); setShowModal(true); }}
          >
            Registro
          </a>
          <Link to="/login" className="nav-link">Login</Link>
          <Link to="/about" className="nav-link">Acerca de nosotros</Link>
          <Link to="/admin/products" className="nav-link">Admin productos</Link>
          <Link to="/admin/users" className="nav-link">Admin usuarios</Link>
        </div>
        
        <div className="nav-icons">
          <Link to="/profile">
            <img
              src="/images/avatar-usuario.png"
              alt="avatar-usuario"
              className="avatares"
              width="40"
            />
          </Link>
          <Link to="/cart">
            <img
              src="/images/carrito-compras.png"
              alt="avatar-carrito"
              className="avatares"
              width="40"
            />
          </Link>
        </div>
      </nav>

      <ModalRegistro 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
      />
    </>
  );
}

export default Navbar;
