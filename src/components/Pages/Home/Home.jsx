import React from 'react';
import Welcome from '../Welcome/Welcome';
import Services from '../Services/Services';
import About from '../About/About';
import Staff from '../Staff/Staff';
import Pricing from '../Pricing/Pricing';
import Faq from '../FAQ/Faq';
import Work from '../Work/Work';
import Client from '../Client/Client';
import Article from '../Article/Article';
import Contact from '../Contact/Contact';
const Home =()=>{
    return(
        <>
    <Welcome/>
    <Services/>
    <About/>
    <Staff/>
    <Pricing/>
    <Faq/>
    <Work/>
    <Client/>
    <Article/>
    <Contact/>
        </>
    )
}


export default Home