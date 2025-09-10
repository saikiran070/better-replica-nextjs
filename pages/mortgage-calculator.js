import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'
import MortgageCalculator from '../components/MortgageCalculator'
import { useRouter } from 'next/router'

export default function CalcPage(){
  const router = useRouter()
  const query = router.query
  const initial = {
    taxes: query?.taxes ? Number(query.taxes) : 265,
    zip: query?.zip || query?.zip_code || ''
  }

  return (
    <>
      <Head>
        <title>Mortgage Calculator</title>
      </Head>
      <Header />
      <main className="container calc-page">
        <h2>Mortgage Calculator</h2>
        <p>Use the form to estimate principal, interest, taxes and total monthly payment.</p>
        <MortgageCalculator initial={initial} />
      </main>
      <Footer />
    </>
  )
}