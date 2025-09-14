import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import MockDetails from './components/MockDetails';
import { Main } from './components/Main';
import { Home } from './components/Home';
import Register from './components/Register';
import Login from './components/Login';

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
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
