// app/layout.js
import './globals.css';

export const metadata = {
  title: 'Athlete Directory',
  description: 'Explore player profiles and stats',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 text-slate-800">
        {children}
      </body>
    </html>
  );
}
