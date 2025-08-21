import { Link } from 'react-router-dom';
import '../styles/App.css';

// Import images (you'll need to add these to your assets folder)
// Replace the import section with:
const heroImage = "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600";
const progressIcon = "https://img.icons8.com/ios/100/4361ee/statistics.png";
const collaborationIcon = "https://img.icons8.com/ios/100/4361ee/group-task.png";
const deadlineIcon = "https://img.icons8.com/ios/100/4361ee/deadline.png";
const student1 = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150";
const student2 = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150";
const student3 = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150";

const Home = () => {
  const features = [
    {
      icon: progressIcon,
      title: 'Progress Tracking',
      description: 'Visualize your learning journey with intuitive progress charts and analytics'
    },
    {
      icon: collaborationIcon,
      title: 'Real-time Collaboration',
      description: 'Work seamlessly with study groups, share notes, and chat in real-time'
    },
    {
      icon: deadlineIcon,
      title: 'Smart Deadline Manager',
      description: 'Never miss assignments or tests with automated reminders and scheduling'
    }
  ];

  const testimonials = [
    {
      image: student1,
      name: 'Sarah Chen',
      role: 'Computer Science Student',
      text: 'StudyHub transformed how I manage my coursework. The collaboration features are amazing!'
    },
    {
      image: student2,
      name: 'Michael Rodriguez',
      role: 'Engineering Student',
      text: 'The progress tracking helped me stay on top of my studies and improve my grades significantly.'
    },
    {
      image: student3,
      name: 'Emily Johnson',
      role: 'Medical Student',
      text: 'Perfect for group projects. Real-time notes and deadline tracking saved our semester!'
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>🎓 Trusted by 50,000+ students</span>
            </div>
            <h1 className="hero-title">
              <span className="title-line">Organize Your Studies</span>
              <span className="title-line highlight">Smarter, Not Harder</span>
            </h1>
            <p className="hero-subtitle">
              The all-in-one academic platform designed by students, for students. 
              Plan, track, and collaborate on your academic journey with ease.
            </p>
            <div className="cta-buttons">
              <Link to="/login" className="btn btn-primary btn-large">
                🚀 Get Started Free
              </Link>
              <Link to="/dashboard" className="btn btn-outline btn-large">
                📺 Watch Demo
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Active Students</span>
              </div>
              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Success Rate</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
          <div className="hero-image">
            <img src={heroImage} alt="Students collaborating on StudyHub" className="hero-img" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose StudyHub?</h2>
            <p className="section-subtitle">Everything you need to excel in your academic journey</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon-container">
                  <img src={feature.icon} alt={feature.title} className="feature-img" />
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How StudyHub Works</h2>
            <p className="section-subtitle">Get started in just a few simple steps</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">01</div>
              <h3>Create Your Account</h3>
              <p>Sign up and set up your academic profile with your subjects and goals</p>
            </div>
            <div className="step-card">
              <div className="step-number">02</div>
              <h3>Organize Your Studies</h3>
              <p>Add subjects, create study plans, and set deadlines for your tests</p>
            </div>
            <div className="step-card">
              <div className="step-number">03</div>
              <h3>Collaborate & Succeed</h3>
              <p>Join study groups, share notes, and track your progress together</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Students Say</h2>
            <p className="section-subtitle">Join thousands of successful students using StudyHub</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-content">
                  <p>"{testimonial.text}"</p>
                </div>
                <div className="testimonial-author">
                  <img src={testimonial.image} alt={testimonial.name} className="author-image" />
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Study Experience?</h2>
            <p>Join thousands of students who are already achieving academic success with StudyHub</p>
            <div className="cta-buttons">
              <Link to="/login" className="btn btn-primary btn-large">
                Start Your Journey Today
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;