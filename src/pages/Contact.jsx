import { useState } from 'react';
import Layout from '../layouts/Layout';
import { contactsAPI } from '../services/api';
import { toast } from 'react-toastify';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaUser, FaComment } from 'react-icons/fa';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await contactsAPI.create(form);
      toast.success('Your message has been sent successfully! We will get back to you soon.');
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="container py-5">
        
        <div className="text-center max-w-lg mx-auto mb-5">
          <span className="text-primary fw-bold text-uppercase tracking-wider small">Get In Touch</span>
          <h2 className="fw-bold text-dark mt-1">Contact Ghar Ki Car</h2>
          <p className="text-muted">Have any queries, suggestions, or feedback? Send us a message and we'll reply shortly.</p>
        </div>

        <div className="row g-5">
          
          {/* Contact Details */}
          <div className="col-lg-5">
            <div className="card border-0 shadow-sm rounded-4 p-4 bg-primary text-white h-100 d-flex flex-column justify-content-between">
              <div>
                <h4 className="fw-bold text-white mb-4">Contact Information</h4>
                <p className="text-white-50 mb-5">Feel free to contact us via telephone call, direct email, or visit our local showroom office.</p>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="p-3 bg-white-10 rounded-circle text-white bg-opacity-25" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                    <FaPhoneAlt size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1 text-white">Call Support</h6>
                    <p className="mb-0 text-white-50">+91 98765 43210</p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3 mb-4">
                  <div className="p-3 bg-white-10 rounded-circle text-white bg-opacity-25" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1 text-white">Email Address</h6>
                    <p className="mb-0 text-white-50">support@gharkicar.com</p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="p-3 bg-white-10 rounded-circle text-white bg-opacity-25" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1 text-white">Office Headquarters</h6>
                    <p className="mb-0 text-white-50">Sector 62, Noida, Uttar Pradesh, India</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 text-white-50 small">
                Operating Hours: 10:00 AM to 7:00 PM (Monday - Saturday)
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
              <h4 className="fw-bold text-dark mb-4">Send a Message</h4>
              
              <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Full Name</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaUser className="text-muted" /></span>
                      <input
                        type="text"
                        className="form-control bg-light border-0 py-3"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold text-muted">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light border-0"><FaEnvelope className="text-muted" /></span>
                      <input
                        type="email"
                        className="form-control bg-light border-0 py-3"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-semibold text-muted">Phone Number</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0"><FaPhoneAlt className="text-muted" /></span>
                    <input
                      type="tel"
                      className="form-control bg-light border-0 py-3"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-semibold text-muted">Your Message</label>
                  <div className="input-group">
                    <span className="input-group-text bg-light border-0 align-items-start pt-3"><FaComment className="text-muted" /></span>
                    <textarea
                      className="form-control bg-light border-0"
                      name="message"
                      rows="5"
                      required
                      value={form.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-premium btn-premium-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                >
                  <FaPaperPlane />
                  {submitting ? 'Sending Message...' : 'Send Message'}
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </Layout>
  );
};

export default Contact;
