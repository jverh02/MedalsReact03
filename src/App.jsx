import { useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Country from './components/Country'

function App() {
  const [count, setCount] = useState(0)
  const [countries, setCountries] = useState([
    { id: 1, name: 'United States', gold: 2 },
  { id: 2, name: 'China', gold: 3 },
  { id: 3, name: 'France', gold: 0 },
  {id: 4, name: 'Mexico', gold: 1}
  ]);
  const medals = useRef([
  { id: 1, name: "gold" },
  { id: 2, name: "silver" },
  { id: 3, name: "bronze" },
]);
const medalArr = medals.current;

  function handleDelete(countryId) {
    console.log(`delete country: ${countryId}`);
    setCountries(countries.filter((w) => w.id !== countryId));
  }
  return (
    <>
    <div className="countries">
      {/* <Country/>
      <Country/> */}
      {countries.map((country) => (
        <Country key={country.id} id={country.id} name={country.name} medals={medalArr} onDelete={handleDelete}/>
        ))}
        </div>
    </>
  )
}

export default App
