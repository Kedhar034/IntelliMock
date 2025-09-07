import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import MockDetails from './components/MockDetails';
import { Main } from './components/Main';
import { Home } from './components/Home';
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
      </div>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/interview' element={<MockDetails />} />
        {/* <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} /> */}
        <Route path='/chat' element={<Main />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
