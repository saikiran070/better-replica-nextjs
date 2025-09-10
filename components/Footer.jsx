export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>© {new Date().getFullYear()} Better Replica</div>
        <div>Designed as a learning replica — not affiliated with better.com</div>
      </div>
    </footer>
  )
}