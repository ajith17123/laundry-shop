import '../assets/style/About.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';
import about1 from '../assets/images/ab1.jpg';
import about2 from '../assets/images/ab2.jpg';

function About () {
    return (

<>

<section className='about-page'>
   <div className='container'>
     <h2 className='about-title' data-aos="fade-down">About BagItUp</h2>

  <div className='row align-items-center g-4'>

     <div className='col-lg-6 col-12' data-aos="fade-right">
        <div className="about-img-frame">
                <img src={about1} alt="Our Premium Laundry Process" className="img-fluid about-pic" />
        </div>
     </div>

     <div className='col-12 col-lg-6' data-aos="fade-left">
         <div className='about-text'>
           <span className='about-tag'>Who We Are</span>
           <h3 className='ab-sec-heading'>We Take Care of Your Garments Like Our Own</h3>
           <p className="about-desc">
                  At BagItUp, we combine state-of-the-art German eco-cleaning technology with traditional fabric care expertise. Every piece of clothing undergoes a strict 5-stage quality check, from fabric analysis to custom stain treatment and premium steam pressing.
           </p>
           <p className="about-desc">
                  Our mission is simple: to give you back your weekends while making sure your premium wear stays looking brand new, vibrant, and perfectly fresh.
           </p>
         </div>
     </div>

  </div>

  <div className='row align-items-center g-4'>

     <div className='col-12 col-lg-6' data-aos="fade-right">
         <div className='about-text'>
           <span className='about-tag'>Our Philosophy</span>
           <h3 className='ab-sec-heading'>Eco-Friendly Cleaning, No Compromises</h3>
           <p className="about-desc">
               We believe that looking good shouldn't cost the Earth. That’s why BagItUp uses 100% biodegradable solvents, toxin-free detergents, and energy-efficient lagoon wet cleaning systems that protect both your skin and our planet's water resources.
           </p>
           
        <div className="about-mini-features" data-aos="fade-up" data-aos-delay="200">
            <div className="mini-feat-item">
                <i className="bi bi-droplet-half"></i> <span>Save up to 40% more water</span>
            </div>
            <div className="mini-feat-item">
                <i className="bi bi-flower1"></i> <span>Zero harsh chemicals or odors</span>
            </div>
        </div>

         </div>
     </div>

     <div className='col-lg-6 col-12' data-aos="fade-left">
        <div className="about-img-frame">
                <img src={about2} alt="Our Premium Laundry Process" className="img-fluid about-pic" />
        </div>
     </div>

  </div>

   </div>
</section>

</>

    )
}
export default About;