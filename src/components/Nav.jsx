import '../assets/style/Nav.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Nav () {
    return (

<>

<section className='nav-sec'>
  <nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <Link className="navbar-brand" to="/">BagItUp</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarNavDropdown">
      <ul className="navbar-nav ms-auto">
        <li className="nav-item">
          <Link className="nav-link" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">About Us</Link>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Services
          </a>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/product">Laundry Services</Link></li>
            <li><Link className="dropdown-item" to="/product">Dry Cleaning</Link></li>
            <li><Link className="dropdown-item" to="/product">Ironing</Link></li>
            <li><Link className="dropdown-item" to="/product">Carpet Cleaning</Link></li>
            <li><Link className="dropdown-item" to="/product">Curtain Cleaning</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/contact">Contact Us</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Stores</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/product">Franchise</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">Blog</Link>
        </li>
        <li className="nav-item">
          <button className='nav-button'><Link className="nav-link btn-nav" to="/login">Book Now</Link></button>
        </li>
      </ul>
    </div>
  </div>
</nav>
</section>

</>

    )
}
export default Nav;