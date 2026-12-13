
import './App.css'

const services = [
  {
    icon: '🚌',
    title: 'Bus Tickets',
    description: 'Explore bus travel options and booking assistance.',
  },
  {
    icon: '🚆',
    title: 'Train Tickets',
    description: 'Get help with train journeys and reservations.',
  },
  {
    icon: '🙏',
    title: 'Tirupati Darshan',
    description: 'Enquire about darshan and travel arrangements.',
  },
  {
    icon: '🗺️',
    title: 'Tour Packages',
    description: 'Plan family trips, pilgrimages and group tours.',
  },
  {
    icon: '🖨️',
    title: 'Xerox & Printing',
    description: 'Request photocopies, printouts and scanning.',
  },
  {
    icon: '💻',
    title: 'Online Services',
    description: 'Get assistance with online forms and applications.',
  },
]

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">S</span>
          <span>
            <strong>Sridevi</strong>
            <small>Tours & Travels</small>
          </span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="login-btn" href="#contact">
          Login / Enquiry
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="eyebrow">
              YOUR JOURNEY, OUR PRIORITY
            </span>

            <h1>
              Every Journey
              <br />
              Begins with <span>Sridevi.</span>
            </h1>

            <p>
              Travel bookings, pilgrimage assistance, tour
              packages and everyday digital services — all
              in one convenient place.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#services">
                Explore Services →
              </a>
              <a className="secondary-btn" href="#contact">
                Contact Us
              </a>
            </div>

            <div className="trust-note">
              ✓ Personal assistance · Convenient service
            </div>
          </div>

          <div className="hero-visual" aria-label="Travel illustration">
            <div className="sun"></div>
            <div className="mountain mountain-back"></div>
            <div className="mountain mountain-front"></div>
            <div className="road"></div>
            <div className="travel-card">
              <span>✈️</span>
              <div>
                <strong>Your next adventure</strong>
                <small>Starts right here</small>
              </div>
            </div>
            <div className="floating-bus">🚌</div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE OFFER</span>
            <h2>Everything you need, in one place.</h2>
            <p>Choose a service to get started.</p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact">
                  Enquire now <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div>
            <span className="eyebrow">WHY SRIDEVI?</span>
            <h2>Simple service. Helpful people. Easier journeys.</h2>
          </div>
          <p>
            We aim to make travel planning and everyday digital
            services easier. Contact our team for availability,
            pricing and booking assistance.
          </p>
        </section>

        <section className="contact-section" id="contact">
          <span className="eyebrow">WE ARE HERE TO HELP</span>
          <h2>How can we help you today?</h2>
          <p>
            Contact the shop for service details, current prices
            and booking enquiries.
          </p>
          <a className="primary-btn" href="tel:+910000000000">
            Call the Shop
          </a>
          <small>
            Replace the sample phone number with the shop's real number.
          </small>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#home">
          <span className="brand-icon">S</span>
          <span>
            <strong>Sridevi</strong>
            <small>Tours & Travels</small>
          </span>
        </a>
        <p>© {new Date().getFullYear()} Sridevi Tours and Travels.</p>
      </footer>
    </div>
  )
}

export default App
