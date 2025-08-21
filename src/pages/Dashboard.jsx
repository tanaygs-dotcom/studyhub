import { useState, useEffect } from 'react';
import '../styles/App.css';

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = () => {
      const data = localStorage.getItem('studyhub_user');
      if (data) {
        setUserData(JSON.parse(data));
      }
      setIsLoading(false);
    };

    fetchUserData();
  }, []);

  if (isLoading) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="dashboard-page">
        <div className="container">
          <div className="empty-state">
            <h2>No user data found</h2>
            <p>Please complete the registration form first</p>
            <a href="/login" className="btn btn-primary">Go to Registration</a>
          </div>
        </div>
      </div>
    );
  }

  const getYearString = (year) => {
    switch(year) {
      case '1': return 'First Year';
      case '2': return 'Second Year';
      case '3': return 'Third Year';
      case '4': return 'Fourth Year';
      case '5+': return 'Postgraduate';
      default: return 'Unknown';
    }
  };

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome back, <span className="highlight">{userData.name}</span></h1>
          <p className="subtitle">Here's your academic dashboard</p>
        </div>

        <div className="dashboard-grid">
          <div className="profile-card">
            <h2 className="card-title">Your Profile</h2>
            <div className="profile-details">
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{userData.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">University:</span>
                <span className="detail-value">{userData.university}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Major:</span>
                <span className="detail-value">{userData.major}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Year:</span>
                <span className="detail-value">{getYearString(userData.year)}</span>
              </div>
            </div>
          </div>

          <div className="quick-actions-card">
            <h2 className="card-title">Quick Actions</h2>
            <div className="action-buttons">
              <button className="btn btn-primary">
                <span className="btn-icon">➕</span>
                Add Subject
              </button>
              <button className="btn btn-outline">
                <span className="btn-icon">👥</span>
                Join Group
              </button>
              <button className="btn btn-outline">
                <span className="btn-icon">📅</span>
                Schedule Test
              </button>
            </div>
          </div>

          <div className="upcoming-card">
            <h2 className="card-title">Upcoming Tasks</h2>
            <div className="placeholder-content">
              <p>Your upcoming assignments and study sessions will appear here</p>
              <div className="placeholder-icon">📅</div>
            </div>
          </div>

          <div className="progress-card">
            <h2 className="card-title">Study Progress</h2>
            <div className="placeholder-content">
              <p>Your learning progress will be visualized here</p>
              <div className="placeholder-icon">📊</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;