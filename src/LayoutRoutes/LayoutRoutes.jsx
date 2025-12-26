import React from 'react';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Header from '../components/Header/Header';
import Home from '../components/Pages/Home/Home';
import Footer from '../components/Footer/Footer';
import Services from "../components/Pages/Services/Services";
import About from '../components/Pages/About/About';
import Work from '../components/Pages/Work/Work';
import Client from '../components/Pages/Client/Client';
import Article from '../components/Pages/Article/Article';
import Contact from '../components/Pages/Contact/Contact'
function LayoutRoutes(){
    return(
        <Router>
            <Header/>
            <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/transportation-react-webgit" element={<Home/>}/>
            <Route path="/services" element={<Services/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/work" element={<Work/>}/>
            <Route path="/client" element={<Client/>}/>
            <Route path="/article" element={<Article/>}/>
            <Route path="/contact" element={<Contact/>}/>
            </Routes>
            <Footer/>
        </Router>
    )
}

export default LayoutRoutes;