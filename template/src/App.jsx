import { useState } from 'react'
import Test from './pages/Test'

import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/collab" element={<div>collab</div>} />
        <Route path="/realtime" element={<div>RealTime</div>} />
        <Route path="/" element={<Test />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
