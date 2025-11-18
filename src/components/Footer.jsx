import React from 'react';
import { FaFacebook, FaLinkedin, FaTwitter, FaYoutube } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="bg-neutral">
      <footer className="footer sm:footer-horizontal text-neutral-content p-10 container mx-auto">
        <nav>
          <h6 className="footer-title text-xl">Services</h6>
          <a className="link link-hover">Branding</a>
          <a className="link link-hover">Design</a>
          <a className="link link-hover">Marketing</a>
          <a className="link link-hover">Advertisement</a>
        </nav>
        

        <nav>
          <h6 className="footer-title text-xl">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Jobs</a>
          <a className="link link-hover">Press kit</a>
        </nav>

        <nav>
          <h6 className="footer-title text-xl">Help</h6>
          <a className="link link-hover">Customer Support</a>
          <a className="link link-hover">Delivery Details</a>
          <a className="link link-hover">Terms & Conditions</a>
          <a className="link link-hover">Privacy Policy</a>
        </nav>

          

        <nav>
          <h6 className="footer-title text-xl">Legal</h6>
          <a className="link link-hover">Terms of use</a>
          <a className="link link-hover">Privacy policy</a>
          <a className="link link-hover">Cookie policy</a>

          {/* Social Media Icons */}
          <div className="flex gap-3 mt-3">
            <a
              href="https://www.facebook.com/profile.php?id=61560530100569"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-500"
            >
              <FaFacebook size={20} />
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400"
            >
              <FaTwitter size={20} />
            </a>

            <a
              href="https://www.youtube.com/watch?v=U9FkaK7bYhA"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-500"
            >
              <FaYoutube size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </nav>
            <nav>
          <h6 className="footer-title text-xl">Subscribe to newsletter</h6>
          <input type="email"  className='bg-white  text-black py-2 px-12 rounded-sm' placeholder='Enter your email' />
          <button className='btn bg-blue-700 text-white font-semibold mt-6'>Subscribe</button>
        </nav>
        <nav>

        </nav>
      </footer>
    </div>
  );
};

export default Footer;
