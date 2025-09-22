import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-blue-500/5 to-transparent" />

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Image */}
          <div className="mb-4">
            <div className="w-36 h-36 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
              {/* Place photo.png in /public and use src="/photo.png" */}
              <img 
                src="/photo.png" 
                alt="Sally Kungu" 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            {/* Name displayed separately below the image */}
            <div className="mt-4">
              <span className="text-2xl font-bold text-white tracking-wide">Sally Kungu</span>
            </div>
          </div>

          {/* Tagline */}
          <p className="text-lg sm:text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
            Business Information Technology Graduate · Data Science & Engineering Fellow · AI Software Engineer
          </p>

          {/* Bio */}
          <p className="text-xl sm:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            I specialize in building AI-powered applications, designing scalable software, 
            and leveraging data science to drive innovation.  
            Passionate about bridging <span className="text-blue-300 font-semibold">technology</span>, 
            <span className="text-purple-300 font-semibold">data</span>, and  
            <span className="text-green-300 font-semibold"> business</span> to shape the future of the digital world.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              size="lg" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
              onClick={() => scrollToSection('projects')}
            >
              Explore My Work
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-gray-400 text-gray-300 hover:bg-white hover:text-black px-8 py-3 rounded-full font-semibold transition-all duration-300"
            >
              Download CV
              <Download className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            {[
              { icon: Github, href: "https://github.com/KijoSal-dev", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/salome-k-51269993/", label: "LinkedIn" },
              { icon: Mail, href: "mailto:sallykijo@gmail.com", label: "Email" }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="p-3 rounded-full bg-white/10 backdrop-blur-sm text-gray-300 hover:text-white hover:bg-blue-500 transition-all duration-300 transform hover:scale-110"
                aria-label={social.label}
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;