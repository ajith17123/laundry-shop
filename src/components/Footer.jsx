import '../assets/style/Footer.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Footer () {
    return (

<>

<footer className="footer-sec">
      <div className="container">
        <div className="row g-4">
     
          <div className="col-12 col-md-4">
            <h3 className="footer-brand">BagItUp</h3>
            <p className="footer-desc">
              Your premium neighborhood laundry and dry cleaning partner. We take the load off your hands with fresh, clean, and perfectly ironed garments delivered right to your doorstep.
            </p>
          </div>

          <div className="col-6 col-md-2">
            <h5 className="footer-title">Explore</h5>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/">Blog</Link></li>
              <li><Link to="/">Franchise</Link></li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h5 className="footer-title">Our Services</h5>
            <ul className="footer-links">
              <li><Link to="/product">Laundry Services</Link></li>
              <li><Link to="/product">Dry Cleaning</Link></li>
              <li><Link to="/product">Ironing</Link></li>
              <li><Link to="/product">Carpet Cleaning</Link></li>
              <li><Link to="/product">Curtain Cleaning</Link></li>
            </ul>
          </div>

          <div className="col-12 col-md-3 justify-content-center">
            <h5 className="footer-title">Get In Touch</h5>
            <ul className="footer-contact justify-content-center">
              <li><i className="bi bi-geo-alt-fill"></i> BagItUp, Laundry, Chennai</li>
              <li><i className="bi bi-telephone-fill"></i> +91 95856 98525</li>
              <li><i className="bi bi-envelope-fill"></i> bagitup@gmail.com</li>
            </ul>
            <div className="footer-socials mt-3">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" title="Instagram"><i className="bi bi-instagram"></i></a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" title="YouTube"><i className="bi bi-youtube"></i></a>
              <a href="https://wa.me/919585698525" target="_blank" rel="noreferrer" title="WhatsApp"><i className="bi bi-whatsapp"></i></a>
            </div>
          </div>

        </div>

        <hr className="footer-divider" />

        <div className="row">
          <div className="col-12 text-center">
            <p className="footer-copyright">
              &copy; 2026 <strong>BagItUp</strong>. All Rights Reserved.
            </p>
          </div>
        </div>

      </div>
    </footer>

</>

    )
}
export default Footer;