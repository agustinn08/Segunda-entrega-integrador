import { Link } from 'react-router-dom';
import '../styles/productCard.css';

function ProductCard({ product }) {
  return (
    <div className="col-12 col-sm-6 col-md-3">
      <Link to={`/products/${product.id}`} className="text-decoration-none text-dark">
        <div className="card h-100">
          <img
            src={product.image}
            className="card-img-top"
            alt={product.name}
          />
          <div className="card-body text-center">
            <h5 className="card-title">{product.name}</h5>
            <p className="text-muted">{product.category}</p>
            <p className="fw-bold">${product.price}</p>
            <button className="btn btn-dark w-100">Ver detalle</button>
            <button className="btn btn-outline-dark w-100 mt-2">
              Agregar al carrito
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default ProductCard;
