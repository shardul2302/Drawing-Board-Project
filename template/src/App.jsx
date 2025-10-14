import { useState } from 'react'
import Test from './pages/Test'

import { BrowserRouter, Routes, Route } from "react-router";
import RealTime from './pages/RealTime';

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/collab" element={<collab/>} />
        <Route path="/realtime/:roomid" element={<RealTime/>} />
        <Route path="/" element={<Test />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
