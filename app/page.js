'use client';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <div className="container">
        <div className="main-card">
          <h1 className="title">Citation Manager</h1>
          <p className="subtitle">
            Streamline your research workflow with our comprehensive citation management system. 
            Choose your role to get started.
          </p>

          <div className="role-selection">
            <Link href="/login/admin" className="role-card">
              <h3 className="role-title">Admin Portal</h3>
              <button className="role-button">Access Admin Panel</button>
            </Link>

            <Link href="/login/user" className="role-card">
              <h3 className="role-title">User Portal</h3>
              <button className="role-button">Start Managing Citations</button>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          padding: 2rem;
        }

        .main-card {
          background: white;
          padding: 4rem 3rem;
          border-radius: 24px;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 600px;
          border: 1px solid #f0f0f0;
          position: relative;
          overflow: hidden;
          text-align: center;
        }

        .main-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 6px;
          background: linear-gradient(90deg, #8B0000, #DC143C, #B22222, #8B0000);
        }

        .title {
          color: #2c3e50;
          font-size: 3rem;
          font-weight: 800;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, #2c3e50, #8B0000);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .subtitle {
          color: #6c757d;
          font-size: 1.2rem;
          font-weight: 400;
          margin-bottom: 3rem;
          line-height: 1.6;
        }

        .role-selection {
          display: flex;
          gap: 2rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .role-card {
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 20px;
          padding: 2rem;
          min-width: 200px;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          text-decoration: none;
          color: inherit;
        }

        .role-card:hover {
          transform: translateY(-8px);
          border-color: #DC143C;
          box-shadow: 0 20px 40px rgba(220, 20, 60, 0.15);
        }

        .role-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #8B0000, #DC143C);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .role-card:hover::before {
          transform: scaleX(1);
        }

        .role-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .role-button {
          background: linear-gradient(135deg, #8B0000 0%, #DC143C 50%, #000000 100%);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          width: 100%;
        }

        .role-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(139, 0, 0, 0.3);
          background: linear-gradient(135deg, #A00000 0%, #F0143C 50%, #1a1a1a 100%);
        }

        @media (max-width: 768px) {
          .container {
            padding: 1rem;
          }
          .main-card {
            padding: 2.5rem 2rem;
          }
          .title {
            font-size: 2.2rem;
          }
          .subtitle {
            font-size: 1.1rem;
          }
          .role-selection {
            flex-direction: column;
            gap: 1.5rem;
          }
          .role-card {
            min-width: auto;
          }
        }

        @media (max-width: 480px) {
          .title {
            font-size: 1.8rem;
          }
          .main-card {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </>
  );
}
