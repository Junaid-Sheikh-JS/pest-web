import React from 'react';
import './index.css'
import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import Navbar from './Components/Nav';
import Footer from './Components/Footeritem';

function App() {
  return (
    <>
    <div>

      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <Footer/>
    </div>
    </>
  );
}

export default App;
