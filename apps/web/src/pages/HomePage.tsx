import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Layout } from '../components/Layout';

export function HomePage() {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="welcome-section">
        <h2>
          Hello, {user?.fullName?.split(' ')[0]}! 👋
        </h2>
        <p>
          Welcome to EnglishUp — your personal English learning platform.
          Start exploring courses and improve your English skills today.
        </p>

        <div className="welcome-stats">
          <div className="stat-card">
            <div className="stat-value">0</div>
            <div className="stat-label">Courses Enrolled</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">0</div>
            <div className="stat-label">Lessons Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">0</div>
            <div className="stat-label">Quiz Score Avg</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">0m</div>
            <div className="stat-label">Study Time</div>
          </div>
        </div>

        <div style={{ marginTop: 'var(--spacing-2xl)' }}>
          <button className="btn btn-primary btn-lg" disabled>
            🚀 Browse Courses (Coming Soon)
          </button>
        </div>
      </div>
    </Layout>
  );
}
