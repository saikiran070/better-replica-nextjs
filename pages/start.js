import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Start(){
  return (
    <div>
      <Head>
        <title>Start — Better Replica</title>
      </Head>
      <Header />
      <main className="container start-page">
        <h2>Get started</h2>
        <p>Begin an application — this Start page is a simplified flow for entering basic info.</p>
        <form className="start-form" onSubmit={e=>{ e.preventDefault(); alert('Submitted (demo)') }}>
          <label>What are you looking for?</label>
          <select>
            <option>Buy a home</option>
            <option>Refinance</option>
            <option>Home equity</option>
          </select>
          <label>Estimated purchase price</label>
          <input type="number" placeholder="e.g. 400000" />
          <label>ZIP</label>
          <input placeholder="ZIP code" />
          <button className="btn">Continue</button>
        </form>
      </main>
      <Footer />
    </div>
  )
}