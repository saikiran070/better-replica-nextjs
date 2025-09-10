import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home(){
  return (
    <div>
      <Head>
        <title>Better Replica — Home</title>
      </Head>
      <Header />
      <main className="container hero">
        <section className="hero-left">
          <h1>Home loans simplified</h1>
          <p>Replica of Better.com pages — learn and extend. Clean layout, responsive design, and a working mortgage calculator page.</p>
          <div className="cta-row">
            <a className="btn" href="/start">Start</a>
            <a className="btn ghost" href="/mortgage-calculator">Calculator</a>
          </div>
        </section>
        <section className="hero-right">
          <div className="placeholder-card">Hero visual placeholder</div>
        </section>
      </main>
      <Footer />
    </div>
  )
}