import { Link } from 'react-router-dom';
import '../styles/App.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Organize Your Studies <span className="highlight">Smarter</span>
            </h1>
            <p className="hero-subtitle">
              The all-in-one platform for students to plan, track, and collaborate on their academic journey.
            </p>
            <div className="cta-buttons">
              <Link to="/login" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/dashboard" className="btn btn-outline">
                View Demo
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder"></div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Key Features</h2>
          <div className="features-grid">
            {[
              {
                icon: '📊',
                title: 'Progress Tracking',
                description: 'Visualize your learning journey with intuitive progress charts'
              },
              {
                icon: '👥',
                title: 'Collaboration',
                description: 'Work seamlessly with study groups in real-time'
              },
              {
                icon: '⏰',
                title: 'Deadline Manager',
                description: 'Never miss an assignment or test date again'
              }
            ].map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;