import { useState } from 'react'

import { BrowserRouter, Routes, Route } from "react-router";

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/collab" element={<div>collab</div>} />
        <Route path="/realtime" element={<div>RealTime</div>} />
        <Route path="/test" element={<div>Test</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
