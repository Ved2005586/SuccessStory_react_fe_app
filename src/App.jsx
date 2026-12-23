import { useState } from 'react'
import SuccessStory from "./SuccessStory";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
	<SuccessStory/>
    </>
  )
}

export default App
