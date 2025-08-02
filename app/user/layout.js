
'use client';
import UserNavbar from '@/components/UserNavbar'; 

export default function UserLayout({ children }) {
  return (
    <>
      <UserNavbar />
      <main style={{ padding: '20px' }}>{children}</main>
    </>
  );
}
