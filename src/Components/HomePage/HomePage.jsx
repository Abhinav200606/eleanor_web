import React from 'react'
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram,FaBars } from "react-icons/fa";
import bgImg from '../../assets/homebackground.webp';
import "./Home.css";
function HomePage() {
    return (
        <div>
            <header className="home d-flex flex-column justify-content-center align-items-center text-black" style={{ backgroundImage: `url(${bgImg})` }}>
                <div className="homeOne d-flex justify-content-between align-items-center w-100 px-5 pt-3">
                    <div className="mediaIcons d-flex gap-3">
                        <a href="https://facebook.com">
                            <FaFacebookF />
                        </a>
                        <a href="https://twitter.com">
                            <FaTwitter />
                        </a>
                        <a href="https://pinterest.com">
                            <FaPinterestP />
                        </a>
                        <a href="https://instagram.com">
                            <FaInstagram />
                        </a>
                    </div>

                    <div className="text-center logo-block">
                        <h5 className="Title m-0">ELEANOR JEAN</h5>
                        <small className="TittleDown">interior design</small>
                    </div>

                    <div className="d-flex align-items-center gap-3" onClick={() => {
    document.getElementById("mailSection").scrollIntoView({ behavior: "smooth" });
  }}>
                        <span className="inquireBtn">INQUIRE</span>
                        <FaBars className='menu'/>
                    </div>
                </div>

                <div className="homeContent text-center">
                    <h1 className="heroHeading">
                        We create spaces that feel<br />
                        cozy <span className="italic">and</span> comfortable.
                    </h1>

                    <div className="line mt-3"></div>

                    <p className="mt-3 establish">established 2015 · Aspen, CO</p><br/><br/>
                    <div className="scrollArrow" onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}>
  ↓
</div>

                </div>

            </header>
        </div>
    )
}

export default HomePage
