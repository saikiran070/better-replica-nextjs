import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'

function calculateMonthlyPayment(principal, annualRate, years){
  if(!principal || !annualRate || !years) return 0
  const monthlyRate = annualRate / 100 / 12
  const n = years * 12
  const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, n)
  const denominator = Math.pow(1 + monthlyRate, n) - 1
  return denominator === 0 ? principal / n : numerator / denominator
}

export default function MortgageCalculator({initial}){
  const router = useRouter()
  const [homePrice, setHomePrice] = useState(initial?.homePrice || 500000)
  const [downPayment, setDownPayment] = useState(initial?.downPayment || 100000)
  const [interestRate, setInterestRate] = useState(initial?.interestRate || 3.75)
  const [termYears, setTermYears] = useState(initial?.termYears || 30)
  const [taxes, setTaxes] = useState(initial?.taxes || 265)
  const [zip, setZip] = useState(initial?.zip || '')

  const loanAmount = Math.max(0, homePrice - downPayment)
  const monthlyPI = calculateMonthlyPayment(loanAmount, interestRate, termYears)
  const monthlyTaxes = Number(taxes || 0)
  const monthlyTotal = monthlyPI + monthlyTaxes

  useEffect(()=>{
    const params = {...router.query}
    if(zip) params.zip = zip
    if(taxes) params.taxes = taxes
    router.replace({ pathname: router.pathname, query: params }, undefined, { shallow: true })
  }, [zip, taxes])

  return (
    <section className="calc-card">
      <form className="calc-form" onSubmit={e => e.preventDefault()}>
        <div className="field-row">
          <label>Home price</label>
          <input type="number" value={homePrice} onChange={e=>setHomePrice(Number(e.target.value))} />
        </div>
        <div className="field-row">
          <label>Down payment</label>
          <input type="number" value={downPayment} onChange={e=>setDownPayment(Number(e.target.value))} />
        </div>
        <div className="field-row">
          <label>Interest rate (%)</label>
          <input type="number" step="0.01" value={interestRate} onChange={e=>setInterestRate(Number(e.target.value))} />
        </div>
        <div className="field-row">
          <label>Term (years)</label>
          <select value={termYears} onChange={e=>setTermYears(Number(e.target.value))}>
            <option value={15}>15</option>
            <option value={20}>20</option>
            <option value={30}>30</option>
          </select>
        </div>
        <div className="field-row">
          <label>Monthly taxes</label>
          <input type="number" value={taxes} onChange={e=>setTaxes(Number(e.target.value))} />
        </div>
        <div className="field-row">
          <label>Zip</label>
          <input value={zip} onChange={e=>setZip(e.target.value)} />
        </div>
      </form>
      <div className="calc-results">
        <div className="result-row"><span>Loan amount</span><strong>${loanAmount.toLocaleString()}</strong></div>
        <div className="result-row"><span>Principal & interest</span><strong>${monthlyPI ? monthlyPI.toFixed(2) : '0.00'}</strong></div>
        <div className="result-row"><span>Taxes</span><strong>${monthlyTaxes.toFixed(2)}</strong></div>
        <div className="result-total"><span>Total monthly</span><strong>${monthlyTotal ? monthlyTotal.toFixed(2) : '0.00'}</strong></div>
      </div>
    </section>
  )
}