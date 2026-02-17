import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { productService } from '../services/productService';
import '../styles/productDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      setLoading(true);
      const data = await productService.getProductById(id);
      setProduct(data);
      setError(null);
    } catch (err) {
      setError('No se pudo cargar el producto');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    alert(`${product.name} agregado al carrito`);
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

  if (error || !product) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger text-center" role="alert">
          <i className="fa-solid fa-exclamation-triangle"></i> {error || 'Producto no encontrado'}
        </div>
      </div>
    );
  }

  return (
    <main className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img
            src={product.image}
            className="img-fluid rounded shadow product-detail-image"
            alt={product.name}
          />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold">{product.name}</h2>
          <p className="text-muted">Categoría: {product.category}</p>
          
          <h3>Descripción</h3>
          <p className="main-p">{product.description}</p>
          
          <h4 className="text-success">${product.price}</h4>
          
          <button className="btn btn-dark mt-3" onClick={handleAddToCart}>
            <i className="fa-solid fa-cart-shopping me-2"></i>
            Agregar al carrito
          </button>
        </div>
      </div>
    </main>
  );
}

export default ProductDetail;
