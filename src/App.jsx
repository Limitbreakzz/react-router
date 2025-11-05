import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Link } from 'react-router-dom';
import About from './pages/About'
import Home from './pages/Home'
import Personal from './pages/Personal'


const App = () => {
  return (
    <>
      <div className='min-h-screen  bg-white rounded-xl shodow-lg overflow-hidden'>
        <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/personal" element={<Personal />} />
          </Routes>
          <div className="flex justify-center items-center h-16 space-x-6">
            <Link to="/" className="text-blue-600 hover:text-blue-800">หน้าแรก</Link>
            <Link to="/about" className="text-blue-600 hover:text-blue-800">เกี่ยวกับเรา</Link>
            <Link to="/personal" className="text-blue-600 hover:text-blue-800">ประวัติส่วนตัว</Link>
          </div>  
        </Router>
      </div>

    </>
  )
}

export default App
