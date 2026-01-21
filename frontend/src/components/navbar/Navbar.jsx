import { useEffect, useState } from "react";
import { Layers, Menu, X } from "lucide-react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">AI Gateway</span>
        </div>

        <div className="hidden md:flex space-x-8">
          <a href="#features" className="text-gray-300 hover:text-white">Features</a>
          <a href="#docs" className="text-gray-300 hover:text-white">Docs</a>
          <a href="#pricing" className="text-gray-300 hover:text-white">Pricing</a>
          <button className="px-6 py-2 bg-white text-black rounded-full">
            Get Started
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black px-4 py-4 space-y-3">
          <a href="#features" className="block">Features</a>
          <a href="#docs" className="block">Docs</a>
          <a href="#pricing" className="block">Pricing</a>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
