import React from "react";
import { useState, useEffect } from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from './components/Dashboard';
import AddMeal from './components/AddMeal';
import Profile from './components/Profile';
import Login from './components/Login';
import Register from './components/Register';
import ManageFood from './components/ManageFood';
import Home from './components/Home';
import MealsPage from './components/MealsPage';
import EditProfile from "./components/EditProfile";
import Contact from './components/Contact';
import About from './components/About';

export default function App() {
{/*const [user, setUser] = useState(null);*/}
  const [user, setUser] = useState(() => {
  return JSON.parse(localStorage.getItem("currentUser")) || null;
});
  const [meals, setMeals] = useState([]);

  const addMeal = (meal) => setMeals(prev => [...prev, {...meal, id: Date.now() }]);
  const deleteMeal = (id) => setMeals(prev => prev.filter(m => m.id !== id));

 return (
    <Router>
      <div className="flex flex-col min-h-screen">
        {/* Header עכשיו מקבל user ו-setUser */}
        {/*<Header user={user} setUser={setUser} />*/}
        <Header />
        <main className='flex-grow'>
          <Routes>
            <Route path='/dashboard' element={<Dashboard meals={meals} user={user} />} />
            <Route path='/' element={<Home />} />
            <Route path='/add' element={<AddMeal onAddMeal={addMeal} />} />
            <Route path='/profile' element={<Profile user={user} />} />
            {/* Login ו-Register עכשיו מקבלים setUser */}
            <Route path='/login' element={<Login setUser={setUser} />} />
            <Route path='/register' element={<Register setUser={setUser} />} />
            <Route path='/manage-food' element={<ManageFood />} />
            <Route path='/meals' element={<MealsPage meals={meals} onDelete={deleteMeal} />} />
            <Route path='/edit-profile' element={<EditProfile user={user} setUser={setUser} />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/about' element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}