import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [question, setQuestion] = useState('');
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!question.trim()) {
      setError('Please enter a question');
      return;
    }

    if (question.length > 1000) {
      setError('Question too long (max 1000 characters)');
      return;
    }

    setLoading(true);
    setError('');
    setResponses([]);
    setHasSearched(true);

    try {
      const response = await axios.post('https://supreme-court-backend.onrender.com/api/chat', {
        question: question.trim()
      });

      setResponses(response.data.responses);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to get responses. Please try again.');
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuestion('');
    setResponses([]);
    setError('');
    setHasSearched(false);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1>⚖️ Supreme Court Legal Chat</h1>
          <p className="subtitle">Ask legal questions and hear from three Supreme Court Justices</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Question Input Section */}
        <div className="question-section">
          <form onSubmit={handleSubmit} className="question-form">
            <div className="input-group">
              <textarea
                className="question-input"
                placeholder="Ask a legal question... (e.g., 'What is the difference between strict scrutiny and rational basis review?')"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                rows="4"
                maxLength="1000"
                disabled={loading}
              />
              <div className="input-footer">
                <span className="char-count">{question.length}/1000</span>
                <div className="button-group">
                  {hasSearched && (
                    <button 
                      type="button" 
                      onClick={handleReset} 
                      className="btn btn-secondary"
                      disabled={loading}
                    >
                      Clear
                    </button>
                  )}
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading || !question.trim()}
                  >
                    {loading ? 'Consulting Justices...' : 'Ask Justices'}
                  </button>
                </div>
              </div>
            </div>
          </form>

          {error && (
            <div className="error-message">
              <span>⚠️</span> {error}
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading-section">
            <div className="loading-spinner"></div>
            <p className="loading-text">Consulting all three justices...</p>
            <p className="loading-subtext">This may take 10-20 seconds</p>
          </div>
        )}

        {/* Responses Section */}
        {!loading && responses.length > 0 && (
          <div className="responses-section">
            <div className="responses-header">
              <h2>Judicial Opinions</h2>
              <p className="question-display">"{question}"</p>
            </div>

            <div className="justice-cards">
              {responses.map((response, index) => (
                <div 
                  key={index} 
                  className={`justice-card ${response.error ? 'error' : ''}`}
                >
                  <div className="justice-header">
                    <div className="justice-avatar">{response.avatar}</div>
                    <div className="justice-info">
                      <h3>{response.justice}</h3>
                      <p className="philosophy">{response.philosophy}</p>
                    </div>
                  </div>
                  
                  <div className="justice-response">
                    <p>{response.message}</p>
                  </div>

                  {!response.error && (
                    <div className="justice-footer">
                      <span className="source">{response.source}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Welcome Section (shown when no search yet) */}
        {!hasSearched && !loading && (
          <div className="welcome-section">
            <div className="justices-intro">
              <h2>Meet the Justices</h2>
              <div className="justice-preview-cards">
                <div className="preview-card">
                  <div className="preview-avatar">👩‍⚖️</div>
                  <h3>Elena Kagan</h3>
                  <p className="preview-philosophy">Pragmatic Contextualist</p>
                  <p className="preview-description">
                    Focuses on practical consequences and real-world impact of legal decisions
                  </p>
                </div>

                <div className="preview-card">
                  <div className="preview-avatar">⚖️</div>
                  <h3>Sonia Sotomayor</h3>
                  <p className="preview-philosophy">Living Constitutionalism</p>
                  <p className="preview-description">
                    Emphasizes evolving interpretation and empathy for affected individuals
                  </p>
                </div>

                <div className="preview-card">
                  <div className="preview-avatar">👨‍⚖️</div>
                  <h3>John Roberts</h3>
                  <p className="preview-philosophy">Institutionalist / Moderate Conservative</p>
                  <p className="preview-description">
                    Prioritizes narrow rulings and maintaining Court legitimacy
                  </p>
                </div>
              </div>
            </div>

            <div className="example-questions">
              <h3>Example Questions:</h3>
              <ul>
                <li>What is the difference between strict scrutiny and rational basis review?</li>
                <li>How does the Commerce Clause affect federal power?</li>
                <li>What is qualified immunity and why is it controversial?</li>
                <li>How should we interpret the Second Amendment?</li>
                <li>What are the limits of executive power?</li>
              </ul>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>
          Educational tool powered by AI • Not official Supreme Court content • 
          Responses simulate judicial philosophies based on historical opinions
        </p>
      </footer>
    </div>
  );
}

export default App;