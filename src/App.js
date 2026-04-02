import './App.css';
import { Route, Routes } from 'react-router-dom';
import Header from './Components/Header';
import Hero from './Components/Hero';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import About from './Components/About';
import Footer from './Components/Footer';
import Service from './Components/Service';
import Blog from './Components/Blog';
import Carlisting from './Components/Carlisting';
import Cardetails from './Components/Cardetails';
import Contact from './Components/Contact';
import AddCar from './Components/Addcar';
import Login from './Components/Login';


function App() {
  return (
    <>
      <Header /> {/* Always visible */}

      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="hero" element={<Hero />} />
        <Route path="about" element={<About />} />
        <Route path="service" element={<Service />} />
        <Route path="blog" element={<Blog />} />
        <Route path="carlisting" element={<Carlisting />} />
        <Route path="/car-details/:id" element={<Cardetails />} />
        <Route path="contact" element={<Contact />} />
        <Route path="/Addcar" element={<AddCar />} />
        <Route path="/login" element={<Login />} />
       
      </Routes>

      <Footer />
    </>
  );
}

export default App;