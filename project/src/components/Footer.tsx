import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: "https://github.com/KijoSal-dev", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/salome-k-51269993/", label: "LinkedIn" },
    { icon: Twitter, href: "https://x.com/SashaSallykijo", label: "Twitter" },
    { icon: Mail, href: "mailto:sallykijo@gmail.com", label: "Email" }
  ];

  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            {/* Logo/Name */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">Sally Kungu</h3>
              <p className="text-gray-400">
                Data Science & Engineering Fellow · AI Software Engineer
              </p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-slate-800 text-gray-400 hover:text-white hover:bg-blue-500 transition-all duration-300 transform hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © {currentYear} Sally Kungu. All rights reserved. Built with React, TypeScript, and Tailwind CSS.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
