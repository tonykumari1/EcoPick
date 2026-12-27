
import "./App.css";

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <h2 className="logo">♻ EcoPick</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button className="login-btn">Login</button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tagline">
            SMART WASTE MANAGEMENT
          </span>

          <h1>
            Your Waste.
            <br />
            Our Responsibility.
          </h1>

          <p>
            Book doorstep waste pickup with EcoPick.
            Keep your city clean and contribute to
            a greener and healthier future.
          </p>

          <button className="primary-btn">
            Book a Pickup →
          </button>
        </div>

        <div className="hero-card">
          <div className="recycle-icon">♻️</div>
          <h2>Go Green With EcoPick</h2>
          <p>Simple. Smart. Sustainable.</p>
        </div>
      </section>

      <section className="services" id="services">
        <span className="tagline">WHAT WE DO</span>
        <h2>Our Services</h2>
        <p>Responsible waste collection at your doorstep.</p>

        <div className="service-grid">
          <div className="service-card">
            <h3>🥬 Wet Waste</h3>
            <p>Food scraps and biodegradable waste.</p>
          </div>

          <div className="service-card">
            <h3>📦 Dry Waste</h3>
            <p>Paper, plastic, metal and cardboard.</p>
          </div>

          <div className="service-card">
            <h3>🧻 Sanitary Waste</h3>
            <p>Separately collected sanitary waste.</p>
          </div>

          <div className="service-card">
            <h3>🧴 Special Care Waste</h3>
            <p>Waste requiring special handling.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>Why Choose EcoPick?</h2>
        <p>
          We connect households, collection riders
          and authorized recycling partners to make
          waste management smarter and more sustainable.
        </p>
      </section>

      <footer id="contact">
        <h2>♻ EcoPick</h2>
        <p>Cleaner Cities, Smarter Waste Management.</p>
        <p>© 2026 EcoPick. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default App;
