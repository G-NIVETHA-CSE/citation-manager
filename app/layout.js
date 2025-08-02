import './globals.css';

export const metadata = {
  title: 'Simple Citation Manager',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
