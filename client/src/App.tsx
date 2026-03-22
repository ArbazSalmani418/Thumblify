import { Route, Routes, useLocation } from "react-router-dom";
import HomePage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";
import LenisScroll from "./components/LenisScroll";
import Generate from "./pages/Generate";
import MyGeneration from "./pages/MyGeneration";
import YtPreview from "./pages/YtPreview";
import Login from "./components/Login";
import { useEffect } from "react";
import { Toaster} from 'react-hot-toast'


export default function App() {

    const location = useLocation()
    useEffect(() => {
        if (location.pathname === "/" && location.hash === "#contact") {
            const timer = setTimeout(() => {
                const el = document.getElementById("contact")
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
            }, 150)
            return () => clearTimeout(timer)
        } else {
            window.scrollTo(0, 0)
        }
    }, [location.pathname, location.hash])

    
    return (
        <>
            <Toaster/>
            <LenisScroll />
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/generate" element={<Generate />} />
                <Route path="/generate/:id" element={<Generate />} />
                <Route path="/my-generation" element={<MyGeneration />} />
                <Route path="/preview" element={<YtPreview />} />
                <Route path="/login" element={<Login />} />
                
            </Routes>
            <Footer />
        </>
    );
}