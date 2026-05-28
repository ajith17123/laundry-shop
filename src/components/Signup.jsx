import '../assets/style/Signup.css';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Signup () {
    return (

<>

    <section className="signup-sec py-5">
      <div className="container d-flex align-items-center justify-content-center">
        
        <div className="signup-card-box" data-aos="fade-up" data-aos-delay="100">
          <h2 className="login-title text-center" data-aos="zoom-in" data-aos-delay="300">
            Join BagItUp</h2>
          
          <form className="login-form">
            <div className="mb-3">
              <label className="login-label-custom">Name</label>
              <input 
                type="name" 
                className="login-control-custom" 
                placeholder="Enter Your Name" 
                required 
              />
            </div>
            <div className="mb-3">
              <label className="login-label-custom">Mail</label>
              <input 
                type="email" 
                className="login-control-custom" 
                placeholder="Enter Mail-Id" 
                required 
              />
            </div>

            <div className="mb-4">
              <label className="login-label-custom">Password</label>
              <input 
                type="password" 
                className="login-control-custom" 
                placeholder="*********" 
                required 
              />
            </div>

            <div className="mb-4">
              <label className="login-label-custom">Confirm Password</label>
              <input 
                type="password" 
                className="login-control-custom" 
                placeholder="*********" 
                required 
              />
            </div>

            <button type="submit" className="login-submit-btn">
              Register Now
            </button>

          </form>

          <div className="login-footer-links text-center mt-4">
            <span className="alt-txt">Already Have An Account? </span>
            <Link to="/login" className="signup-redirect-link">
              Login
            </Link>
          </div>

        </div>

      </div>
    </section>

</>

    )
}
export default Signup;