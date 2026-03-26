import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Detail from './pages/Detail';
import Edit from './pages/Edit';
import Form from './pages/Form';
import './App.css';

function App() {
  return (
    <div className="app">
      <nav className="main-nav">
        <Link to="/" className="logo">Безопасность электронных услуг</Link>
        <div className="nav-links">
          <Link to="/">Главная</Link>
          <Link to="/add">Добавить заявку</Link>
        </div>
      </nav>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detail/:id" element={<Detail />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/add" element={<Form />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
