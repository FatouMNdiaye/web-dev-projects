import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div className="notice">
        <p>Demo data · Community concept, not an emergency service. No real-time monitoring.</p>
        <p>Senegal · EN</p>
      </div>

      <main>
        <section id="hero">
          <p className="eyebrow eyebrow--light">Senegal · Stay informed, act better</p>
          <h1>Water is rising.<br />So is solidarity.</h1>
          <p className="lead">
            Identify affected areas, share what you observe and protect your neighborhood.
          </p>
          <div className="actions">
            <Link to="/map" className="btn btn--white">View the Map</Link>
            <Link to="/report" className="btn btn--outline-light">Report a Flood</Link>
          </div>
          <p className="hero-note">Every report matters. Stay safe while reporting.</p>
        </section>

        
        <section id="carte" className="section container">
          <p className="eyebrow">Observe · Understand · Anticipate</p>
          <h2>What about your neighborhood?</h2>
          <p className="sub">View shared observations and their severity levels.</p>

          <div className="map-grid">
            <div className="map">
              <iframe
                src="https://maps.google.com/maps?q=Senegal&hl=fr&z=7&output=embed"
                title="Map of Senegal"
                width="100%"
                height="360"
                style={{ border: 0 }}
              />
            </div>

            <div className="demo">
              <p className="eyebrow">Community platform</p>
              <h3>Reports from the community, validated by admins.</h3>
              <div className="stats">
                <div><h2>Live</h2><p>Database-backed reports</p></div>
                <div><h2>Map</h2><p>Validated observations</p></div>
              </div>
              <p className="sub">Create an account to submit a report. Validated reports appear on the map.</p>
              <Link to="/map" className="btn btn--blue">Explore the Map</Link>
            </div>
          </div>
        </section>

      
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3>SunuFlood</h3>
            <p>Stay informed. Act together. A community project for Senegal.</p>
          </div>
          <div>
            <h4>Navigation</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/map">Flood Map</Link></li>
              <li><Link to="/report">Report</Link></li>
              <li><Link to="/auth">Login</Link></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 SunuFlood - Community flood reporting project</p>
        </div>
      </footer>
    </>
  );
}

export default Home;
