import React from 'react';
import './Contact.css';
import { FaInstagram, FaWhatsapp, FaTelegramPlane, FaTiktok } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { FiArrowUpRight } from 'react-icons/fi';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-bg-glow"></div>
      
      <div className="container">
        <div className="contact-wrapper">
          
          <div className="contact-info">
            {/* YENİ: Get In Touch Text */}
            <div className="get-in-touch reveal-top">
              <span className="dot"></span>
              GET IN TOUCH
            </div>

            <span className="contact-badge reveal-top" style={{animationDelay: '0.2s'}}>
              Open for Collaborations
            </span>
            
            <h2 className="contact-title reveal-left">
              Ready to Make <br /> <span>Your Brand Viral?</span>
            </h2>
            
            <p className="contact-desc reveal-left-delay">
              Transforming your digital presence with data-driven SMM strategies, 
              high-end visual storytelling, and seamless web experiences.
            </p>
            
            <div className="direct-contact reveal-bottom">
              <div className="mail-card">
                <div className="mail-icon-box">
                  <HiOutlineMail size={28} />
                </div>
                <div className="mail-details">
                  <p className="mail-label">Drop an Email</p>
                  <a href="mailto:naila.abuzarova@gmail.com" className="mail-link">
                    naila.abuzarova@gmail.com
                  </a>
                </div>
                <div className="mail-glow"></div>
              </div>
            </div>
          </div>

          <div className="social-grid">
            <a href="https://wa.me/994XXXXXXXXX" target="_blank" rel="noreferrer" className="social-card whatsapp reveal-card-1">
              <div className="social-content">
                <FaWhatsapp className="main-icon" size={40} />
                <h3>WhatsApp</h3>
                <p>Instant Consultation</p>
              </div>
              <div className="tooltip">Start Chat <FiArrowUpRight /></div>
            </a>

            <a href="#" target="_blank" rel="noreferrer" className="social-card instagram reveal-card-2">
              <div className="social-content">
                <FaInstagram className="main-icon" size={40} />
                <h3>Instagram</h3>
                <p>Visual Stories</p>
              </div>
              <div className="tooltip">Follow Trends <FiArrowUpRight /></div>
            </a>

            <a href="#" target="_blank" rel="noreferrer" className="social-card tiktok reveal-card-3">
              <div className="social-content">
                <FaTiktok className="main-icon" size={40} />
                <h3>TikTok</h3>
                <p>Viral Content</p>
              </div>
              <div className="tooltip">Watch Clips <FiArrowUpRight /></div>
            </a>

            <a href="#" target="_blank" rel="noreferrer" className="social-card telegram reveal-card-4">
              <div className="social-content">
                <FaTelegramPlane className="main-icon" size={40} />
                <h3>Telegram</h3>
                <p>Direct Inquiry</p>
              </div>
              <div className="tooltip">Send Message <FiArrowUpRight /></div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;