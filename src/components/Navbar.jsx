import { useState, useEffect, useRef } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Refs to detect clicks outside of elements
  const searchRef = useRef(null);
  const menuRef = useRef(null);

  const navLinks = [
    { name: "Shop", href: "#shop" },
    { name: "Women", href: "#women" },
    { name: "Men", href: "#men" },
    { name: "Collections", href: "#collections" },
  ];

  // Effect to close menu on window resize and handle clicks outside
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };

    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="container-wide mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          {/* Logo */}
          <a href="#" className="flex items-center transition-opacity hover:opacity-80 text-xl md:text-2xl font-medium tracking-[0.2em] uppercase">
            <img
              src={logo}
              alt="Tagless Logo"
              className="h-25 md:h-20 w-auto object-contain "
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:opacity-60 transition-opacity"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Search Desktop */}
            <div className="hidden md:flex items-center" ref={searchRef}>
              {isSearchOpen ? (
                <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-2">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-40 lg:w-56 px-3 py-1.5 text-sm bg-secondary border-none outline-none focus:ring-1 focus:ring-foreground"
                    autoFocus
                  />
                  <button
                    onClick={() => setIsSearchOpen(false)}
                    className="p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 hover:opacity-60 transition-opacity"
                  aria-label="Search"
                >
                  <Search className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Cart */}
            <button
              className="p-2 hover:opacity-60 transition-opacity relative"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 flex items-center justify-center bg-foreground text-background text-[10px] font-medium rounded-full">
                0
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border animate-in slide-in-from-top duration-300">
          <div className="px-4 py-6 space-y-4">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-secondary border-none outline-none"
              />
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-2 text-lg font-light tracking-wide border-b border-border/50"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
