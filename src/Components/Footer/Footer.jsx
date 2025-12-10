import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaPinterestP, FaInstagram } from "react-icons/fa";

import i1 from "../../assets/blog1.webp";
import i2 from "../../assets/blog2.webp";
import i3 from "../../assets/img2.jpg";
import i4 from "../../assets/blog3.webp";
import i5 from "../../assets/img3.jpg";
import i6 from "../../assets/img31.jpg";
import i7 from "../../assets/img4.webp";

function Footer() {
    return (
        <footer className="footerSection">
            <div className="footerHead">
                <span className="footerHandle">@IGHANDLE</span>
            </div>
            <div className="footerGallery">
                <img src={i1} alt="" />
                <img src={i2} alt="" />
                <img src={i3} alt="" />
                <img src={i4} alt="" />
                <img src={i5} alt="" />
                <img src={i6} alt="" />
                <img src={i7} alt="" />
            </div>

            <div className="footerMain">
                <div className="footerLeft">
                    <p>MENU</p>
                    <span>SERVICES</span>
                    <span>PORTFOLIO</span>
                    <span>ABOUT</span>
                    <span>CONTACT</span>
                    <span>BLOG</span>
                    <span>INQUIRE</span>
                </div>

                <div className="footerCenter">
                    <div className="footerLogo">EJ</div>
                    <h3>ELEANOR JEAN</h3>
                    <p>interior design</p>
                </div>

                <div className="footerRight">
                    <div className="footerSocial">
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
                    <button className="footerBtn">SUBSCRIBE</button>
                </div>
            </div>

            <div className="footerBottom">
                <p>COPYRIGHT 2024 © ELEANOR JEAN. ALL RIGHTS RESERVED. MADE BY BLAIR STAKY</p>
            </div>

        </footer>
    );
}

export default Footer;
