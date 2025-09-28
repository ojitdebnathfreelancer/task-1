"use client";
import {
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto md:px-0 px-4 py-12 grid lg:grid-cols-4 gap-8 text-sm text-gray-700">
        {/* Logo + Social */}
        <div className="">
          <h2 className="text-lg font-bold mb-4">Business Logo</h2>
          <div className="flex space-x-4">
            <a href="#" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:col-span-2">
          {/* Our Services */}
          <div>
            <h3 className="font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#">Plumbing</a>
              </li>
              <li>
                <a href="#">Drainage</a>
              </li>
              <li>
                <a href="#">Bathrooms</a>
              </li>
              <li>
                <a href="#">Commercial</a>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-semibold mb-4">Useful Links</h3>
            <div className="grid grid-cols-2">
              <ul className="space-y-2">
                <li>
                  <a href="#">Contact Us</a>
                </li>
                <li>
                  <a href="#">Updates</a>
                </li>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Rates</a>
                </li>
              </ul>
              <ul className="space-y-2">
                <li>
                  <a href="#">Customer Services</a>
                </li>
                <li>
                  <a href="#">Updates</a>
                </li>
                <li>
                  <a href="#">Locations</a>
                </li>
                <li>
                  <a href="#">Sitemap</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold mb-4">Contact Info</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 mt-1" />
              <span>1 Sail Street, London, SE11 6NQ</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4" />
              <a href="mailto:enquiries@PlumbingPros.com">
                enquiries@PlumbingPros.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <a href="tel:02045276474">020 4527 6474</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200 py-4 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-6">
        <p>© Plumbing Pros. All Rights Reserved</p>
        <p>Website by IH Adventure And Creative</p>
      </div>
    </footer>
  );
}
