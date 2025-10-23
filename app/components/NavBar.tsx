// components/NavBar.js
import Link from 'next/link';

export default function NavBar() {
  return (
    <nav style={{ padding: '10px', background: 'blue'}}>
      <Link href="/" style={{ marginRight: '10px'}}>Home</Link>
      <Link href="/about">About</Link>
    </nav>
);
}

