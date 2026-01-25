import './App.css';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function App() {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [currentProjectIndex, setCurrentProjectIndex] = useState(0);

  const videos = [
    '/videos/hero.mp4',
  ];

  const projects = [
    {
      title: 'This mobile app design cost $1500 USD and took 20 days',
      description: 'Mobile App Design'
    },
    {
      title: 'This radiation shield design for NASA cost $500 USD and took 15 days',
      description: 'NASA Radiation Shield'
    },
    {
      title: 'This architectural design cost $500 USD and took 15 days',
      description: 'Architectural Design'
    }
  ];

  // Cycle through project descriptions
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProjectIndex((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-fafafa">
      {/* Navigation Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            <div className="logo">
              <span className="logo-text">Freelancer</span>
            </div>
            <nav className="header-nav">
              <a href="#" className="nav-link">Hire Freelancers</a>
              <a href="#" className="nav-link">Find Work</a>
              <a href="#" className="nav-link">Solutions</a>
            </nav>
          </div>
          <div className="header-right">
            <a href="#" className="nav-link">Log In</a>
            <a href="#" className="nav-link">Sign Up</a>
            <button className="btn-post-project">Post a Project</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-carousel-container">
          {videos.map((video, idx) => (
            <video
              key={idx}
              className={`hero-video ${idx === currentVideoIndex ? 'active' : ''}`}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src={video} type="video/mp4" />
            </video>
          ))}
        </div>

        {/* Hero Content */}
        <div className="hero-content-wrapper">
          <div className="hero-content-container">
            <div className="hero-text-section">
              <h1 className="hero-title">
                Hire the best freelancers for any job, online.
              </h1>

              {/* Benefits List */}
              <div className="benefits-list">
                <div className="benefit-item">
                  <span>✓</span>
                  <span>World's largest freelance marketplace</span>
                </div>
                <div className="benefit-item">
                  <span>✓</span>
                  <span>Any job you can possibly think of</span>
                </div>
                <div className="benefit-item">
                  <span>✓</span>
                  <span>Save up to 90% &amp; get quotes for free</span>
                </div>
                <div className="benefit-item">
                  <span>✓</span>
                  <span>Pay only when you're 100% happy</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hero-buttons">
              <button className="btn-primary">
                Hire a Freelancer
              </button>
              <Link to="/home" className="btn-secondary">
                Earn Money Freelancing
              </Link>
            </div>
          </div>

          {/* Project Descriptions */}
          <div className="project-descriptions">
            {projects.map((project, idx) => (
              <p
                key={idx}
                className={`project-description ${idx === currentProjectIndex ? 'active' : ''}`}
              >
                {project.title}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <p className="stat-number">86,402,795</p>
              <p className="stat-label">Registered Users</p>
            </div>
            <div className="stat-item">
              <p className="stat-number">25,361,826</p>
              <p className="stat-label">Total Jobs Posted</p>
            </div>
            <div className="stat-item stat-info">
              <p className="stat-copyright">Freelancer ® is a registered Trademark of Freelancer Technology Pty Limited (ACN 142 189 759)</p>
              <p className="stat-copyright">Copyright © 2026 Freelancer Technology Pty Limited (ACN 142 189 759)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-col footer-col-first">
              <div className="footer-logo-section">
                <h4 className="footer-logo">Freelancer</h4>
              </div>
              <div className="footer-info">
                <a href="#" className="footer-link">US (International) / English</a>
                <a href="#">Help & Support</a>
                <a href="#">Accessibility</a>
              </div>
            </div>
            <div className="footer-col">
              <p className="footer-heading">Freelancer</p>
              <ul className="footer-list">
                <li><a href="#">Categories</a></li>
                <li><a href="#">Projects</a></li>
                <li><a href="#">Contests</a></li>
                <li><a href="#">Freelancers</a></li>
                <li><a href="#">Enterprise</a></li>
                <li><a href="#">Innovation Challenges</a></li>
                <li><a href="#">AI Development</a></li>
                <li><a href="#">Membership</a></li>
                <li><a href="#">Preferred Freelancer Program</a></li>
                <li><a href="#">Project Management</a></li>
                <li><a href="#">Local Jobs</a></li>
                <li><a href="#">Photo Anywhere</a></li>
                <li><a href="#">Showcase</a></li>
                <li><a href="#">API for Developers</a></li>
                <li><a href="#">Get Verified</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-heading">About</p>
              <ul className="footer-list">
                <li><a href="#">About us</a></li>
                <li><a href="#">How it Works</a></li>
                <li><a href="#">Security</a></li>
                <li><a href="#">Investor</a></li>
                <li><a href="#">Sitemap</a></li>
                <li><a href="#">Stories</a></li>
                <li><a href="#">News</a></li>
                <li><a href="#">Team</a></li>
                <li><a href="#">Awards</a></li>
                <li><a href="#">Press Releases</a></li>
                <li><a href="#">Careers</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-heading">Terms</p>
              <ul className="footer-list">
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms and Conditions</a></li>
                <li><a href="#">Copyright Policy</a></li>
                <li><a href="#">Code of Conduct</a></li>
                <li><a href="#">Fees and Charges</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <p className="footer-heading">Partners</p>
              <ul className="footer-list">
                <li><a href="#">Escrow.com</a></li>
                <li><a href="#">Loadshift</a></li>
                <li><a href="#">Warrior Forum</a></li>
              </ul>
            </div>
            <div className="footer-col footer-col-apps">
              <p className="footer-heading">Apps</p>
              <div className="footer-apps">
                <a href="#" className="app-link">App Store</a>
                <a href="#" className="app-link">Google Play</a>
              </div>
              <div className="social-links">
                <a href="#" className="social-link">Facebook</a>
                <a href="#" className="social-link">X</a>
                <a href="#" className="social-link">YouTube</a>
                <a href="#" className="social-link">Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
