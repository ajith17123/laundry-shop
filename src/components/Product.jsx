import '../assets/style/Product.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import store from '../assets/images/p1.jpg';

function Product () {
    return (

<>

<section className='store-sec py-5'>
  <div className='container'>
     <div className='row align-items-center g-5'>
        
    <div className='col-12 col-lg-6' data-aos="fade-right">
       <h1 className='store-title'>BagItUp Stores <br />
                <span className="highlight-text">Near You</span></h1>
        <p className='store-sub-title'>
        Find your nearest BagItUp store and experience premium care, just around the corner.
        </p>      
        <div className='store-search-box' data-aos="fade-up" data-aos-delay="200">
            <div className='search-left-icon'>
               <i className="bi bi-geo-alt-fill"></i>
            </div>
            <select className='search-custom'>
                <option value="disabled">Search By City</option>
                <option value="adyar">Adyar, Chennai</option>
                  <option value="velachery">Velachery, Chennai</option>
                  <option value="anna-nagar">Anna Nagar, Chennai</option>
                  <option value="t-nagar">T. Nagar, Chennai</option>
            </select>
            <button className="search-submit-btn" type="button" title="Search Store">
            <i className="bi bi-search"></i>
            </button>
        </div> 

      <div className='store-trust-badge' data-aos="fade-up" data-aos-delay="400">
         <div className='badge-tick-icon'>
            <i className="bi bi-check-lg"></i>
         </div>
         <span className="badge-txt">Premium care. Trusted by millions.</span>
      </div>

    </div>

    <div className='col-12 col-lg-6' data-aos="fade-left">
       <div className='store-img-wrapper'>
          <img src={store} alt="storelocator" className='img-fluid store-hero-vector' />
          <div className='franchise-floating-tag' data-aos="zoom-in" data-aos-delay="300">
            <i className="bi bi-shop"></i> Franchise Opportunity
          </div>
       </div>
    </div>

     </div>
  </div>
</section>

<section className='stores-grid py-5'>
   <div className='container'>

      <div className='text-center mb-5' data-aos="fade-down">
         <h2 className="grid-main-title">
        Our Stores Across <span className="highlight-text">India</span>
      </h2>
      <p className="grid-sub-title mx-auto">
        Find a BagItUp laundry and dry clean store near you and experience premium laundry, dry cleaning, shoe, curtain, carpet cleaning and more.
      </p>
      </div>

     <div className='row g-4 justify-content-center'>
        
       <div className='col-12 col-md-6' data-aos="fade-up" data-aos-delay="100">
         <div className='store-card'>
            <h4 className="card-store-name">BagItUp Dry Clean Laundry Store Chennai</h4>
            <div className='card-y'>
               <p className="card-store-address">
            Shop no 12, Main Road, Near Adyar Flyover, Adyar, Chennai, Tamil Nadu 600020
              </p>
            </div>
            <div className="card-btns-group">
            <button className='btn-prod'>Check Pricing</button>
          </div>
         </div>
       </div>

       <div className='col-12 col-md-6' data-aos="fade-up" data-aos-delay="200">
         <div className='store-card'>
            <h4 className="card-store-name">BagItUp Dry Clean Laundry Store Delhi</h4>
            <div className='card-y'>
               <p className="card-store-address">
            Khasra no 54, Block C, Main Market, Near Metro Station, Connaught Place, New Delhi 110001
          </p>
            </div>
            <div className="card-btns-group">
            <button className='btn-prod'>Check Pricing</button>
          </div>
         </div>
       </div>

       <div className='col-12 col-md-6' data-aos="fade-up" data-aos-delay="300">
         <div className='store-card'>
            <h4 className="card-store-name">BagItUp Dry Clean & Laundry Store Kolkata</h4>
            <div className='card-y'>
               <p className="card-store-address">
            74-B, Sector 5, Salt Lake City, Near Wipro Crossing, Kolkata, West Bengal 700091
          </p>
            </div>
            <div className="card-btns-group">
            <button className='btn-prod'>Check Pricing</button>
          </div>
         </div>
       </div>

     </div>

   </div>
</section>

</>

    )
}
export default Product;