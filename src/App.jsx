import { Suspense } from 'react'
import './App.css'
import Countries from './countries/Countries'

const coutriesPromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())

function App() {
  return (
    <>
      <Suspense fallback={<p>Loading...</p>} >
        <Countries countriesPromise={coutriesPromise} />
      </Suspense>
    </>
  )
}

export default App
