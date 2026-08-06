import React from "react";
import {
  FaWhatsapp,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";
import { FaMapLocationDot } from "react-icons/fa6";
import { IoCallOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative bg-slate-950 text-gray-400 overflow-hidden">
      
      {/* background glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid gap-14 sm:grid-cols-2 md:grid-cols-4">
        
        {/* BRAND */}
        <div className="space-y-6">
          <img
            src="/Images/footer-logo.png"
            alt="Shiksha Source Logo"
            className="w-40 object-contain"
          />

          <p className="text-sm leading-relaxed text-gray-400">
            Helping students complete projects with clarity, confidence,
            and complete understanding — not just submission.
          </p>

          <p className="text-xs text-gray-500">
            Built for students. Designed for results.
          </p>

          {/* SOCIAL */}
          <div className="flex gap-4 pt-2 text-lg">
            <a
              href="https://www.linkedin.com/company/111507010/admin/dashboard/"
              className="hover:text-white transition transform hover:-translate-y-1"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://www.instagram.com/shikshasource?igsh=ZmJ4eDVvdHY1OXpk"
              className="hover:text-white transition transform hover:-translate-y-1"
            >
              <FaInstagram />
            </a>
            <a
              href="https://wa.me/919482384644"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition transform hover:-translate-y-1"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="text-white font-semibold mb-6 tracking-wide">
            What We Help You With
          </h3>

          <ul className="space-y-3 text-sm">
            {[
              "Final Year Projects",
              "Mini Projects",
              "Documentation & IEEE Papers",
              "Viva Preparation",
              "Bug Fixing",
              "Deployment Assistance",
            ].map((item, i) => (
              <li
                key={i}
                className="hover:text-white transition cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-6 tracking-wide">
            Quick Access
          </h3>

          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/aboutus" className="hover:text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/LogIn" className="hover:text-white transition">
                Sign In
              </Link>
            </li>
            <li>
              <Link to="/signup" className="hover:text-white transition">
                Sign Up
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT + CTA */}
        <div>
          <h3 className="text-white font-semibold mb-6 tracking-wide">
            Get Help Fast
          </h3>

          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <IoCallOutline className="text-base text-gray-300" />
              <span>+91 94823 84644</span>
            </li>

            <li className="flex items-center gap-3">
              <FaMapLocationDot className="text-base text-gray-300" />
              <span>Serving Students Across India</span>
            </li>
          </ul>

          {/* CTA */}
          <a
            href="https://wa.me/919482384644"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center mt-6 bg-green-600 text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-lg hover:-translate-y-1"
          >
            Chat on WhatsApp →
          </a>

          <p className="text-xs text-gray-500 mt-3">
            Usually replies within minutes
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-slate-800"></div>

      {/* BOTTOM */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
        
        <p>
          © {new Date().getFullYear()} Shiksha Source. All rights reserved.
        </p>

        <div className="flex gap-6 mt-3 sm:mt-0">
          <Link to="/privacy" className="hover:text-white transition">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-white transition">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;