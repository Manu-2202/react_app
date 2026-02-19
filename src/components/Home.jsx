import { useState } from 'react'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
      <button onClick={() => setCount((count) => count + 1)}>
        One Up
      </button>
      <p>count is {count}</p>
    </>
  )
}

export default Home
