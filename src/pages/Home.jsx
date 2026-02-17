import { useState, useEffect } from 'react';
import { productService } from '../services/productService';
import ProductCard from '../components/ProductCard';
import '../styles/home.css';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAllProducts();
      setProducts(data.slice(0, 8)); // Primeros 8 productos
      setError(null);
    } catch (err) {
      setError('No se pudieron cargar los productos');
      console.error(err);
    } finally {
      setLoading(false);
    }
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

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger text-center" role="alert">
          <i className="fa-solid fa-exclamation-triangle"></i> {error}
        </div>
      </div>
    );
  }

  return (
    <main className="container-lg">
      {/* Sección Welcome */}
      <section className="home-section main-welcome container py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <div className="section-label text-primary fw-bold">Bienvenido</div>
            <h1 className="section-title textos-h1 fw-bold text-pink">
              Venta gamer
            </h1>
            <p className="main-p">
              Somos una empresa dedicada a la venta de videojuegos para gamers
              de todas las plataformas. Ofrecemos los últimos lanzamientos,
              promociones exclusivas y productos seleccionados para que tu
              experiencia de juego sea única y de la mejor calidad.
            </p>
          </div>
        </div>
      </section>

      {/* Sección Productos */}
      <section className="home-section main-products py-5">
        <div className="text-center mb-4">
          <div className="section-label text-primary fw-bold">OFERTAS</div>
          <h1 className="section-title textos-h1 fw-bold text-green">
            PRODUCTOS DESTACADOS
          </h1>
        </div>

        <div className="container">
          <div className="row g-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Sección Beneficios */}
      <section className="benefits-section py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">¿Por qué elegirnos?</h2>
          <div className="row g-4">
            <div className="col-12 col-md-3">
              <div className="benefit-card benefit-1 p-4">
                <i className="fa-solid fa-truck-fast fa-3x mb-3 text-primary"></i>
                <h5 className="fw-bold">Envíos a todo el país</h5>
                <p className="text-muted">
                  Recibí tu pedido rápido y seguro, sin importar dónde estés.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-3">
              <div className="benefit-card benefit-2 p-4">
                <i className="fa-solid fa-shield-halved fa-3x mb-3 text-primary"></i>
                <h5 className="fw-bold">Compra protegida</h5>
                <p className="text-muted">
                  Tu pago está 100% asegurado con nuestras políticas de confianza.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-3">
              <div className="benefit-card benefit-3 p-4">
                <i className="fa-solid fa-headset fa-3x mb-3 text-primary"></i>
                <h5 className="fw-bold">Soporte 24/7</h5>
                <p className="text-muted">
                  Nuestro equipo te ayuda en cualquier momento y canal.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-3">
              <div className="benefit-card benefit-4 p-4">
                <i className="fa-solid fa-tags fa-3x mb-3 text-primary"></i>
                <h5 className="fw-bold">Ofertas exclusivas</h5>
                <p className="text-muted">
                  Descuentos semanales en tus productos gamer favoritos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
