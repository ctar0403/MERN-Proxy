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

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Popular Categories</h2>
          <div className="categories-grid">
            {[
              { title: 'Web Design', count: '2.5K Jobs' },
              { title: 'Development', count: '4.2K Jobs' },
              { title: 'Writing', count: '1.8K Jobs' },
              { title: 'Marketing', count: '3.1K Jobs' },
            ].map((cat, idx) => (
              <div key={idx} className="category-card">
                <h3>{cat.title}</h3>
                <p>{cat.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Freelancers Section */}
      <section className="freelancers-section">
        <div className="container">
          <h2 className="section-title">Top Rated Freelancers</h2>
          <div className="freelancers-grid">
            {[
              { name: 'Sarah Johnson', role: 'Web Developer', rating: 4.9, projects: 120 },
              { name: 'Mike Chen', role: 'Graphic Designer', rating: 4.8, projects: 95 },
              { name: 'Emma Davis', role: 'Content Writer', rating: 5.0, projects: 180 },
            ].map((freelancer, idx) => (
              <div key={idx} className="freelancer-card">
                <div className="freelancer-avatar"></div>
                <h3>{freelancer.name}</h3>
                <p className="freelancer-role">{freelancer.role}</p>
                <div className="freelancer-meta">
                  <div>
                    <span className="star">★</span>
                    <span className="rating">{freelancer.rating}</span>
                  </div>
                  <span className="projects">{freelancer.projects} projects</span>
                </div>
                <button className="btn-view-profile">View Profile</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-grid">
            {[
              { step: '1', title: 'Post a Job', desc: 'Tell us what you need and your budget' },
              { step: '2', title: 'Get Bids', desc: 'Freelancers bid on your projects' },
              { step: '3', title: 'Hire & Pay', desc: 'Safely hire and pay freelancers' },
            ].map((item, idx) => (
              <div key={idx} className="step-card">
                <div className="step-number">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>Freelancer</h3>
              <p>Connect with top freelancers worldwide</p>
            </div>
            <div>
              <h4>For Clients</h4>
              <ul>
                <li><a href="#">Post a Job</a></li>
                <li><a href="#">Browse Freelancers</a></li>
              </ul>
            </div>
            <div>
              <h4>For Freelancers</h4>
              <ul>
                <li><a href="#">Find Jobs</a></li>
                <li><a href="#">My Profile</a></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Freelancer. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
