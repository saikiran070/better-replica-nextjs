import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function About(){
  return (
    <div>
      <Head>
        <title>Better Replica — About Us</title>
      </Head>
      <Header />
      <main className="container about">
        <h2>About Us</h2>
        <p>We replicated the look and feel of Better.com for learning purposes. This page contains team values, mission, and a short company timeline.</p>
        <section className="values">
          <div className="value-card">
            <h3>Mission</h3>
            <p>Make lending simpler and accessible through better design and faster tools.</p>
          </div>
          <div className="value-card">
            <h3>Values</h3>
            <ul>
              <li>Transparency</li>
              <li>Speed</li>
              <li>Customer-first</li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}