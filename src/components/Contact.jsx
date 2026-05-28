import '../assets/style/Contact.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Contact () {
    return (

<>

<section className='info-banner'>
   <div className='container'>
      <p className='cont-head' data-aos="fade-down">Get To Know Us</p>
      <div className='row g-4'>
           
    <div className='col-md-6' data-aos="fade-right">
        <h1 className='cont-title'>Have A Concern Or Suggestion</h1>
        <p className='cont-sub-title'>Contact Us , We Will answer all</p>
    </div>

    <div className='col-md-3' data-aos="fade-left" data-aos-delay="100">
       <h5 className='cont-h'>Carrers</h5>
       <p className="cont-p">Would you like to join our growing team?</p>
       <a href="mailto:bagitup@gmail.com" className='carr-bag'>bagitup@gmail.com</a>
    </div>

    <div className='col-md-3' data-aos="fade-left" data-aos-delay="200">
       <h5 className='cont-h'>Feedback</h5>
       <p className="cont-p">Need assistance with our laundry services? Send a message.</p>
       <a href="mailto:bagitup@gmail.com" className='carr-bag'>support@bagitup.com</a>
    </div>

      </div>
   </div>
</section>


<section className='get-in py-5'>
    <div className='container'>
        <h2 className='sec-title mb-3' data-aos="zoom-in">Get In Touch</h2>
        <div className='row align-items-center'>
             
       <div className='card touch-card' data-aos="fade-up" data-aos-delay="100">
          <form className='cont-card'>

          <div className="mb-3">
          <label className="form-label">Name</label>
          <input type="text" className="form-control custom-input" placeholder="Your Name" required />
          </div>

          <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control custom-input" placeholder="Your Email" required />
          </div>

          <div className="mb-4">
          <label className="form-label">Message</label>
          <textarea className="form-control custom-input" rows="4" placeholder="Your Message" required></textarea>
          </div>

          <button type="submit" className="btn btn-submit">
          Send Message
          </button>  

          </form>
       </div>

        </div>
    </div>
</section>

<section className='cont-sec py-5'>
  <div className="social-action-buttons" data-aos="fade-up" data-aos-delay="300">
      
      <a href="tel:+919856985362" className="action-btn call-btn">
        <i className="bi bi-telephone-fill"></i> Call Us
      </a>

      <a href="https://instagram.com/your_profile" target="_blank" rel="noopener noreferrer" className="action-btn insta-btn">
        <i className="bi bi-instagram"></i> Instagram
      </a>

      <a href="https://youtube.com/your_channel" target="_blank" rel="noopener noreferrer" className="action-btn yt-btn">
        <i className="bi bi-youtube"></i> YouTube
      </a>

      <a href="mailto:support@bagitup.com" className="action-btn mail-btn">
        <i className="bi bi-envelope-fill"></i> Mail Us
      </a>
    </div>
</section>

</>

    )
}
export default Contact;