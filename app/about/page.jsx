// pages/about.js
import Link from 'next/link';
import NavBar from '../components/NavBar';

export default function AboutPage() {
  return (
    <>
      <NavBar />
      <h1>About Next.js</h1>
      <p>Next.js is a framework built on top of React. It helps you build fast websites with cool features like routing, server-side rendering, and more!</p>
    </>
);
}
