'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function UserNavbar() {
  const pathname = usePathname();

  const navLinkStyle = (path) => ({
    padding: '10px 20px',
    margin: '0 8px',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '14px',
    textDecoration: 'none',
    color: pathname === path ? 'white' : '#8B0000',
    background: pathname === path
      ? 'linear-gradient(135deg, #8B0000, #DC143C, #000000)'
      : 'white',
    transition: '0.3s',
    boxShadow: pathname === path ? '0 4px 12px rgba(0,0,0,0.2)' : 'none',
  });

  const handleLogout = () => {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.removeItem('currentUser');
      localStorage.removeItem('adminUser');
    }
  };

  return (
    <nav style={{
      background: 'white',
      padding: '20px',
      borderBottom: '2px solid #DC143C',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
    }}>
      <h1 style={{
        fontSize: '20px',
        color: '#8B0000',
        fontWeight: 'bold'
      }}>
        Citation Manager
      </h1>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Link href="/user" style={navLinkStyle('/user')}>My Citations</Link>
        <Link href="/user/search" style={navLinkStyle('/user/search')}>Search</Link>
        <Link href="/user/profile" style={navLinkStyle('/user/profile')}>Profile</Link>
        <Link href="/" style={{
          padding: '10px 20px',
          marginLeft: '12px',
          borderRadius: '8px',
          fontWeight: 'bold',
          fontSize: '14px',
          textDecoration: 'none',
          color: '#8B0000',
          border: '2px solid #DC143C',
          background: 'white',
          transition: '0.3s',
        }}
        onClick={handleLogout}
        onMouseOver={(e) => {
          e.target.style.background = 'linear-gradient(135deg, #8B0000, #DC143C, #000000)';
          e.target.style.color = 'white';
          e.target.style.border = 'none';
        }}
        onMouseOut={(e) => {
          e.target.style.background = 'white';
          e.target.style.color = '#8B0000';
          e.target.style.border = '2px solid #DC143C';
        }}>
          Logout
        </Link>
      </div>
    </nav>
  );
}