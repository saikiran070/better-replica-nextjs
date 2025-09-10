import Link from 'next/link'
export default function Header(){
  return (
    <header className="site-header">
      <div className="container nav-row">
        <div className="brand">
          <Link href="/">Better Replica</Link>
        </div>
        <nav className="main-nav">
  <Link href="/">Home</Link>
  <Link href="/about-us">About</Link>
  <Link href="/mortgage-calculator">Calculator</Link>
  <Link href="/start">Start</Link>
</nav>

      </div>
    </header>
  )
}