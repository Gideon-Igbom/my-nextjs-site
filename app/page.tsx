// pages/home.js
import Link from 'next/link';
import NavBar from './components/NavBar';

export default function HomePage() {
  return (
    <>
      <NavBar />
      <h1>Welcome to the Home Page!</h1>
      <p>Next.js Router helps you move between pages easily. Each file in the "pages" folder becomes a route!</p>
    </>
);
}




