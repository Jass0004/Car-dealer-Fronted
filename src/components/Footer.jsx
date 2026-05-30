import { Link } from 'react-router-dom';
import { FaCar, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4 mt-auto">
      <div className="container text-md-left">
        <div className="row text-md-left">
          
          <div className="col-md-3 col-lg-3 col-xl-3 mx-auto mt-3">
            <h5 className="text-uppercase mb-4 font-weight-bold text-primary d-flex align-items-center gap-2">
              <FaCar />
              <span>Ghar Ki <span className="text-warning">Car</span></span>
            </h5>
            <p className="text-light small">
              Ghar Ki Car is a premium marketplace for quality certified new and pre-owned cars. 
              Find your perfect ride with complete peace of mind, crystal-clear pricing, and flawless customer support.
            </p>
          </div>

          <div className="col-md-2 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-warning">Quick Links</h6>
            <p><Link to="/" className="text-light text-decoration-none hover-white small">Home</Link></p>
            <p><Link to="/cars" className="text-light text-decoration-none small">Browse Cars</Link></p>
            <p><Link to="/compare" className="text-light text-decoration-none small">Compare Cars</Link></p>
            <p><Link to="/contact" className="text-light text-decoration-none small">Contact Us</Link></p>
          </div>

          <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-warning">Brands</h6>
            <p><Link to="/cars?brand=Maruti Suzuki" className="text-light text-decoration-none small">Maruti Suzuki</Link></p>
            <p><Link to="/cars?brand=Hyundai" className="text-light text-decoration-none small">Hyundai</Link></p>
            <p><Link to="/cars?brand=Tata" className="text-light text-decoration-none small">Tata</Link></p>
            <p><Link to="/cars?brand=Mahindra" className="text-light text-decoration-none small">Mahindra</Link></p>
          </div>

          <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mt-3">
            <h6 className="text-uppercase mb-4 font-weight-bold text-warning">Contact</h6>
            <p className="small text-light d-flex align-items-center gap-2">
              <FaMapMarkerAlt className="text-primary" /> Bathinda, Punjab, India
            </p>
            <p className="small text-light d-flex align-items-center gap-2">
              <FaEnvelope className="text-primary" /> jaswindersingh026860@gmail.com
            </p>
            <p className="small text-light d-flex align-items-center gap-2">
              <FaPhoneAlt className="text-primary" /> +91 6280079724
            </p>
          </div>

        </div>

        <hr className="mb-4 mt-4 bg-secondary" />

        <div className="row align-items-center">
          <div className="col-md-7 col-lg-8">
            <p className="small text-light mb-0">
              © {new Date().getFullYear()} Ghar Ki Car. All Rights Reserved. Designed with ❤️ by jaswinder singh
            </p>
          </div>
          <div className="col-md-5 col-lg-4">
            <div className="text-md-right d-flex gap-3 justify-content-md-end mt-2 mt-md-0">
              {/* <a href="#" className="text-white text-decoration-none"><FaFacebook size={18} className="text-light hover-primary" /></a> */}
              {/* <a href="#" className="text-white text-decoration-none"><FaTwitter size={18} className="text-light hover-primary" /></a> */}
              <a href="https://instagram.com/codebyjass" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none"><FaInstagram size={18} className="text-light hover-primary" title="@codebyjass" /></a>
              <a href="https://www.linkedin.com/in/jaswinder6280079724" target="_blank" rel="noopener noreferrer" className="text-white text-decoration-none"><FaLinkedin size={18} className="text-light hover-primary" title="jaswinder6280079724" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
