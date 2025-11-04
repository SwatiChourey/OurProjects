import React, { useState, useEffect, useRef } from "react";
// 1. Import useLocation from react-router-dom
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";

const purpleColor = "#6259e8";

// 2. Updated NavItem to be smarter about active state and rendering
const NavItem = ({ title, href, children, isMobile, closeMenu }) => {
  const [open, setOpen] = useState(false);
  const hasDropdown = children && children.length > 0;
  const dropdownRef = useRef(null);
  const location = useLocation(); // Use useLocation inside NavItem
  
  // Determine if the current link or any of its dropdown children are active
  const isLinkActive = href === location.pathname;
  const isDropdownParentActive = hasDropdown && children.some(child => child.href === location.pathname);
  const isActive = isLinkActive || isDropdownParentActive;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getTitleClass = () => {
    // Tailwind's JIT mode needs full class names, so we use inline style for color
    // and reserve classes for hover/layout.
    if (isMobile) {
      // Mobile items get a bolder font when active
      return `text-gray-800 hover:text-gray-900 hover:bg-gray-100/50 ${isActive ? 'font-bold' : ''}`;
    } else {
      // Desktop items are just font-medium by default
      return "text-gray-800 hover:text-gray-900 font-medium";
    }
  };

  // If it's a non-dropdown item, render a Link directly for seamless navigation
  if (!hasDropdown && href) {
    return (
      <li className={`${isMobile ? "w-full" : ""}`}>
        <Link
          to={href}
          onClick={isMobile ? closeMenu : null}
          // Apply purple color conditionally on desktop
          style={!isMobile && isActive ? { color: purpleColor } : {}}
          className={`block transition duration-150 p-2 lg:p-0 ${getTitleClass()}`}
        >
          {title}
        </Link>
      </li>
    );
  }

  // If it's a dropdown item, render a Button
  return (
    <li ref={dropdownRef} className={`relative ${isMobile ? "w-full" : ""}`}>
      <button
        onClick={() => {
          if (hasDropdown) {
            setOpen(!open);
          } else if (isMobile && closeMenu) {
            closeMenu();
          }
        }}
        className={`flex items-center justify-between w-full transition duration-150 p-2 lg:p-0 ${getTitleClass()}`}
        // Apply purple color conditionally to the dropdown title (e.g., Services) if a child is active
        style={!isMobile && isActive ? { color: purpleColor } : {}}
      >
        <span>{title}</span>
        {hasDropdown && (
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
              open ? "rotate-180" : "rotate-0"
            } ${isMobile ? "ml-2" : "ml-0"}`}
          />
        )}
      </button>

      {/* Dropdown UL */}
      {hasDropdown && open && (
        <ul
          className={`${
            isMobile
              ? "static bg-white/70 py-1 border-l-2 border-gray-100 ml-4"
              : "absolute top-full left-0 mt-2 bg-white shadow-xl rounded-md py-2 min-w-[10rem] z-10 border border-gray-100"
          }`}
        >
          {children.map((child, idx) => {
            const childIsActive = child.href === location.pathname;
            return (
              <li key={idx}>
                <Link
                  to={child.href}
                  onClick={isMobile ? closeMenu : null}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition duration-150"
                  // Apply purple color and bold to the active dropdown item
                  style={childIsActive ? { color: purpleColor, fontWeight: '600' } : {}}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation(); // Get the current location object
  const currentPath = location.pathname;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  // Helper function to get the link class for simple <Link> items
  const getLinkStyle = (path) => {
    return currentPath === path ? { color: purpleColor } : {};
  };

  return (
    <header className=" manrope-regular bg-white shadow-sm w-full fixed top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold tracking-tight text-gray-900 flex items-end"
        >
          <span className="text-3xl font-black">we</span>
          <span className="text-3xl font-black" style={{ color: purpleColor }}>
            e
          </span>
          <span className="text-3xl font-black">bix</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block">
          <ul className="flex items-center space-x-8">
            {/* Home Link (Now using NavItem for consistency) */}
            <NavItem title="Home" href="/" isMobile={false} />
            
            {/* About Us Link (Simple Link, apply style directly) */}
            <Link
              to="/about"
              className="text-gray-800 hover:text-gray-900 font-medium"
              style={getLinkStyle("/about")} // 3. Apply active color
            >
              About Us
            </Link>
            <Link to="/services"
              className="text-gray-800 hover:text-gray-900 font-medium"
              style={getLinkStyle("/services")}>
             Services
            </Link>
            
            {/* <Link
              to="/blog"
              className="text-gray-800 hover:text-gray-900 font-medium"
              style={getLinkStyle("/blog")}
            >
              Blog
            </Link>
            
            <NavItem
              title="Pages"
              isMobile={false}
              children={[
                { label: "Pricing", href: "/pricing" },
                { label: "Team", href: "/team" },
              ]}
            /> */}
             <Link
              to="/contact"
              className="text-gray-800 hover:text-gray-900 font-medium"
              style={getLinkStyle("/contact")} // 3. Apply active color
            >
              Contact
            </Link>
          </ul>
        </nav>

        {/* Button & Hamburger */}
        <div className="flex items-center space-x-4">
          {/* Desktop Button */}
          <Link
            to="/contact"
            className="hidden lg:flex px-8 py-3 rounded-2xl text-white font-medium items-center space-x-2 transition duration-300 transform hover:scale-[1.02] shadow-lg"
            style={{ backgroundColor: purpleColor }}
          >
            <span>Free Consultation</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-gray-800 hover:text-gray-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen
            ? "max-h-[80vh] opacity-100 py-2 border-t border-gray-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav className="px-6">
          <ul className="flex flex-col space-y-2">
            {/* Mobile Home Link */}
            <Link
              to="/"
              onClick={closeMenu}
              className="p-2 text-gray-800"
              style={currentPath === "/" ? { color: purpleColor, fontWeight: 'bold' } : {}}
            >
              Home
            </Link>
            {/* Mobile About Us Link */}
            <Link
              to="/about"
              onClick={closeMenu}
              className="p-2 text-gray-800"
              style={currentPath === "/about" ? { color: purpleColor, fontWeight: 'bold' } : {}}
            >
              About Us
            </Link>
             <Link
              to="/services"
              onClick={closeMenu}
              className="p-2 text-gray-800"
              style={currentPath === "/Services" ? { color: purpleColor, fontWeight: 'bold' } : {}}
            >
              Services
            </Link>
            {/* Mobile Blog Link */}
            <Link
              to="/contact"
              onClick={closeMenu}
              className="p-2 text-gray-800"
              style={currentPath === "/blog" ? { color: purpleColor, fontWeight: 'bold' } : {}}
            >
              Contact
            </Link>

          

            {/* Mobile Button */}
            <li className="pt-2">
              <Link
                to="/contact"
                onClick={closeMenu}
                className="w-full text-center block px-6 py-3 rounded-2xl text-white font-medium transition duration-300 hover:opacity-90"
                style={{ backgroundColor: purpleColor }}
              >
                Free Consultation
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;