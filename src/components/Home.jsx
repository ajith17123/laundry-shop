import '../assets/style/Home.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import hero from '../assets/images/hero1.jpg';
import pro1 from '../assets/images/pa1.jpg';
import pro2 from '../assets/images/pa2.jpg';
import pro3 from '../assets/images/pa3.jpg';
import img1 from '../assets/images/aa1.jpg';
import img2 from '../assets/images/aa2.jpg';

function Home () {
    return (

<>

<section className='hero-sec'>
  <div className='container'>
     <div className='row align-items-center'>
       
    <div className='col-12 col-lg-6' data-aos="fade-right" data-aos-delay="100">
       <h1 className='hero-title'>
        Laundry & Dry Cleaning <br />
        Services <span className="highlight-text">Near You</span>
       </h1>
       <p className="hero-subtitle">
                Trusted care for every garment — pickup, clean & deliver.
        </p>
        <div className="hero-btns-group ">
            <Link to="/login" className="btn-hero-1">
             Schedule Your Pickup
            </Link>
            <Link to="/product" className="btn-hero-2">
             See Our Pricing
            </Link>
        </div>

       <div className="hero-features row g-3">
                <div className="col-4 d-flex align-items-center feature-item">
                  <div className="feature-icon-box">
                    <i className="bi bi-headset"></i>
                  </div>
                  <span className="feature-text">Customer Support</span>
                </div>
                
                <div className="col-4 d-flex align-items-center feature-item">
                  <div className="feature-icon-box">
                    <i className="bi bi-truck"></i>
                  </div>
                  <span className="feature-text">Super Fast Delivery</span>
                </div>
                
                <div className="col-4 d-flex align-items-center feature-item">
                  <div className="feature-icon-box">
                    <i className="bi bi-shield-check"></i>
                  </div>
                  <span className="feature-text">Fresh & Eco-Friendly</span>
                </div>
              </div>

    </div>

    <div className="col-12 col-lg-6 text-center" data-aos="fade-left" data-aos-delay="300">
       <div className="hero-img-wrapper">
        <img src={hero} alt="BagItUp Laundry Service" className="img-fluid hero-vector" />
       </div>
    </div>

     </div>
  </div>
</section>

{/* {servicesection} */}

<section className='serv-sec py-5'>
  <div className='container'>
    <h2 className='sec-title mb-5'>Our Services</h2>
    <div className='row g-4 justify-content-center'>
      
    <div className='col-12 col-md-6 col-lg-4' data-aos="fade-up" data-aos-delay="100">
       <div className='service-card h-100'>
          <div className='service-img-frame'>
            <img src={pro1} alt="Curtain & Carpet Cleaning" className='img-fluid service-card-pic' />
          </div>
          <div className='service-card-body'>
            <h4 className='service-card-title'>Curtain & Carpet Cleaning</h4>
            <p className='service-card-desc'>
              Premium dry-cleaning for silk, cotton, velvet, and chenille fabrics. Keep your interiors spotless and allergen-free with Laundrywala’s expert care.
            </p>
            <Link to="/login" className='service-card-link'>
              <i className="bi bi-caret-right-fill"></i> More Curtain And Carpets Laundry
            </Link>
          </div>
       </div>
    </div>

    <div className='col-12 col-md-6 col-lg-4' data-aos="fade-up" data-aos-delay="200">
       <div className='service-card h-100'>
          <div className='service-img-frame'>
            <img src={pro2} alt="Curtain & Carpet Cleaning" className='img-fluid service-card-pic' />
          </div>
          <div className='service-card-body'>
            <h4 className='service-card-title'>Baby Clothes & Toy Cleaning</h4>
            <p className='service-card-desc'>
              Safe, hygienic wash for babywear and soft toys using dermatologically tested detergents perfect for delicate fabrics and sensitive skin.
            </p>
            <Link to="/login" className='service-card-link'>
              <i className="bi bi-caret-right-fill"></i> More Your Baby's Clothes & Toys
            </Link>
          </div>
       </div>
    </div>

    <div className='col-12 col-md-6 col-lg-4' data-aos="fade-up" data-aos-delay="300">
       <div className='service-card h-100'>
          <div className='service-img-frame'>
            <img src={pro3} alt="Curtain & Carpet Cleaning" className='img-fluid service-card-pic' />
          </div>
          <div className='service-card-body'>
            <h4 className='service-card-title'>Winter Wear Laundry</h4>
            <p className='service-card-desc'>
              Professional cleaning for sweaters, coats, jeans, and pyjamas gentle on fibers, tough on dirt, and designed for freshness that lasts.
            </p>
            <Link to="/login" className='service-card-link'>
              <i className="bi bi-caret-right-fill"></i> More Sweaters, Jeans, and Pyjamas
            </Link>
          </div>
       </div>
    </div>


    </div>

    <div className='text-center mt-5' data-aos="zoom-in" data-aos-delay="400">
      <Link to="/login" className='btn-schedule-pickup'>
        Schedule Pickup
      </Link>
    </div>

  </div>
</section>

{/* {aboutsection} */}

<section className='about-sec py-5'>
  <div className='container'>
    <h2 className='sec-title'>Who We Are</h2>
    <div className='row align-items-center'>
      
    <div className='col-12'>
       <div className='about-text'>
         <p className='about-para mb-3'>
             At <strong>BagItUp</strong>, we are redefining garment care by combining state-of-the-art eco-cleaning technology with traditional fabric expertise. We understand that your clothes are an investment, which is why every garment undergoes a rigorous multi-stage quality check to ensure premium freshness and immaculate care.
             Our mission is simple: to give you back your weekends while keeping your wardrobe looking brand new. From daily wear to premium silk and winter wear laundry, we treat every fabric like our own with eco-friendly, skin-safe cleaning standards.
         </p>
       </div>
    </div>

    </div>

    <button className='abt-btn'><Link className='btn-about' to="/about">Read More About Us</Link></button>
  </div>
</section>

{/* {imagesection} */}

<section className='img-sec py-5'>
  <div className='container'>
    <div className='row g-4'>
       
    <div className='col-12 col-md-6'>
        <div className='card card-img h-100'>
            <div className='img-side'>
              <img src={img1} alt="laundry" className='img-fluid img-gall' />
            </div>
        </div>
    </div>

    <div className='col-12 col-md-6'>
        <div className='card card-img h-100'>
            <div className='img-side'>
              <img src={img2} alt="laundry" className='img-fluid img-gall' />
            </div>
        </div>
    </div>

    </div>
  </div>
</section>

{/* {statsection} */}

<section className='stat-sec py-5'>
  <div className='container'>
    <div className='row g-4 text-center justify-content-center'>
  
      <div className='col-6 col-md-3' data-aos="fade-up" data-aos-delay="100">
        <div className='stat-item-card'>
          <div className='stat-icon-box'>
            <i className="bi bi-emoji-smile-fill"></i>
          </div>
          <h2 className='stat-count-number'>25K+</h2>
          <p className='stat-meta-label'>Happy Customers</p>
        </div>
      </div>

      <div className='col-6 col-md-3' data-aos="fade-up" data-aos-delay="200">
        <div className='stat-item-card'>
          <div className='stat-icon-box'>
            <i className="bi bi-shop-window"></i>
          </div>
          <h2 className='stat-count-number'>50+</h2>
          <p className='stat-meta-label'>Stores Nationwide</p>
        </div>
      </div>

      <div className='col-6 col-md-3' data-aos="fade-up" data-aos-delay="300">
        <div className='stat-item-card'>
          <div className='stat-icon-box'>
            <i className="bi bi-shield-check"></i>
          </div>
          <h2 className='stat-count-number'>1M+</h2>
          <p className='stat-meta-label'>Garments Processed</p>
        </div>
      </div>

      <div className='col-6 col-md-3' data-aos="fade-up" data-aos-delay="400">
        <div className='stat-item-card'>
          <div className='stat-icon-box'>
            <i className="bi bi-lightning-charge-fill"></i>
          </div>
          <h2 className='stat-count-number'>99%</h2>
          <p className='stat-meta-label'>On-Time Delivery</p>
        </div>
      </div>

    </div>
  </div>
</section>

</>

    )
}
export default Home ;