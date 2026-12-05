import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Courses from './components/Courses';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import WhatsAppButton from './components/WhatsAppButton';
import Login from './components/Login';
export default function App(){const [route,setRoute]=useState(window.location.hash);useEffect(()=>{const update=()=>setRoute(window.location.hash);window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[]);const [booking,setBooking]=useState(null);const onBook=(course='')=>setBooking({course});if(route==='#login')return <Login/>;return <><a className="skip-link" href="#main">Skip to content</a><Navbar onBook={onBook}/><main id="main"><Hero onBook={onBook}/><Features/><Courses onBook={onBook}/><About onBook={onBook}/><Testimonials/></main><Footer onBook={onBook}/><WhatsAppButton/>{booking && <BookingModal course={booking.course} onClose={()=>setBooking(null)}/>}</>;}
