'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    
    const adminSession = sessionStorage.getItem('adminSession');
    if (adminSession) {
      const { isLoggedIn } = JSON.parse(adminSession);
      if (isLoggedIn) {
        router.push('/admin');
      }
    }
  }, [router]);

  const handleSignUp = async () => {
    if (!email || !password || !confirmPassword) {
      alert('Please fill all fields.');
      return;
    }
    
    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      alert('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch('/api/admin/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert('Admin account created successfully! You can now log in.');
        setIsSignUp(false);
        setEmail('');
        setPassword('');
        setConfirmPassword('');
      } else {
        alert(data.message || 'Failed to create admin account.');
      }
    } catch (error) {
      console.error('Signup error:', error);
      alert('An error occurred during signup. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        sessionStorage.setItem('adminSession', JSON.stringify({
          isLoggedIn: true,
          email: data.admin.email,
          adminId: data.admin._id,
        }));
        
        router.push('/admin');
      } else {
        alert(data.message || 'Invalid email or password.');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('An error occurred during login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <>
      <style jsx>{`
        .container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .login-card {
          background: white;
          padding: 3rem 2.5rem;
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 400px;
          border: 1px solid #f0f0f0;
          position: relative;
          overflow: hidden;
        }

        .login-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #8B0000, #DC143C, #B22222);
        }

        .title {
          text-align: center;
          margin-bottom: 2rem;
          color: #2c3e50;
          font-size: 2rem;
          font-weight: 700;
          position: relative;
        }

        .subtitle {
          text-align: center;
          margin-bottom: 2.5rem;
          color: #6c757d;
          font-size: 0.95rem;
          font-weight: 400;
        }

        .form-group {
          margin-bottom: 1.5rem;
          position: relative;
        }

        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          color: #495057;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .form-input {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #e9ecef;
          border-radius: 12px;
          font-size: 16px;
          transition: all 0.3s ease;
          background: #fafafa;
          box-sizing: border-box;
        }

        .form-input:focus {
          outline: none;
          border-color: #DC143C;
          background: white;
          box-shadow: 0 0 0 3px rgba(220, 20, 60, 0.1);
        }

        .form-input:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .btn {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 12px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          position: relative;
          overflow: hidden;
        }

        .btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none !important;
        }

        .btn-primary {
          background: linear-gradient(135deg, #8B0000 0%, #DC143C 50%, #000000 100%);
          color: white;
          margin-bottom: 1rem;
        }

        .btn-primary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(139, 0, 0, 0.3);
          background: linear-gradient(135deg, #A00000 0%, #F0143C 50%, #1a1a1a 100%);
        }

        .btn-secondary {
          background: linear-gradient(135deg, #6c757d 0%, #495057 100%);
          color: white;
        }

        .btn-secondary:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(108, 117, 125, 0.3);
          background: linear-gradient(135deg, #7d868d 0%, #5a6268 100%);
        }

        .toggle-text {
          text-align: center;
          margin-top: 1.5rem;
          color: #6c757d;
          font-size: 0.9rem;
        }

        .toggle-link {
          color: #DC143C;
          cursor: pointer;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .toggle-link:hover {
          color: #8B0000;
          text-decoration: underline;
        }

        .admin-badge {
          background: linear-gradient(135deg, #8B0000, #DC143C);
          color: white;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          display: inline-block;
          margin-bottom: 1rem;
        }

        .loading-spinner {
          display: inline-block;
          width: 16px;
          height: 16px;
          border: 2px solid #ffffff;
          border-radius: 50%;
          border-top-color: transparent;
          animation: spin 1s ease-in-out infinite;
          margin-right: 8px;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 480px) {
          .login-card {
            margin: 1rem;
            padding: 2rem 1.5rem;
          }
          
          .title {
            font-size: 1.7rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="login-card">
          <div className="admin-badge">Admin Portal</div>
          <h2 className="title">{isSignUp ? 'Create Admin Account' : 'Admin Login'}</h2>
          <p className="subtitle">
            {isSignUp 
              ? 'Set up your admin credentials' 
              : 'Enter your credentials to access admin panel'
            }
          </p>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="admin@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>

          {isSignUp && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={loading}
              />
            </div>
          )}

          <button 
            className="btn btn-primary" 
            onClick={isSignUp ? handleSignUp : handleLogin}
            disabled={loading}
          >
            {loading && <span className="loading-spinner"></span>}
            {loading 
              ? (isSignUp ? 'Creating...' : 'Signing In...') 
              : (isSignUp ? 'Create Account' : 'Sign In')
            }
          </button>

          <div className="toggle-text">
            {isSignUp ? 'Already have an account? ' : 'Need to create an account? '}
            <span className="toggle-link" onClick={toggleMode}>
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}