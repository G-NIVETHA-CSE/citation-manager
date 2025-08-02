import AdminNavbar from '@/components/AdminNavbar';

export default function AdminLayout({ children }) {
  return (
    <div style={{
      background: 'white',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif',
    }}>
      <AdminNavbar />
      <div style={{
        padding: '2rem',
        maxWidth: '1000px',
        margin: '0 auto',
      }}>
        {children}
      </div>
    </div>
  );
}
