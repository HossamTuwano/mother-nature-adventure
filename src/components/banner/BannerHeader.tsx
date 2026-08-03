import { useRef, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router";
import logo from "../../assets/logo.png";
import NavDropdown from "../nav/NavDropdown";
import {
  TREKKING_DATA,
} from "../nav/navData";

const BannerHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const timeoutRef = useRef<any>(null);
  const location = useLocation();

  const navItems = [
    { id: "home", name: "Home", path: "/" },
    { id: "safaris", name: "Safaris", path: "/safaris" },
    {
      id: "trekking",
      name: "Mount Trekking",
      hasDropdown: true,
      data: TREKKING_DATA,
      path: "/routes",
    },
    { id: "zanzibar", name: "Zanzibar", path: "/zanzibar" },
  ];

  const handleMouseEnter = (id: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  return (
    <>
      <header className="absolute top-0 left-0 right-0 flex justify-between items-center px-6 md:px-12 py-5 z-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/">
            <div className="w-16 h-10">
              <img src={logo} alt="Logo" className="w-full h-full" />
            </div>
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex gap-8 items-center font-sans relative"
          onMouseLeave={handleMouseLeave}
        >
          <div className="flex items-center gap-8 mr-10">
            {navItems.map((item) => {
              const isActive =
                item.path === "/"
                  ? location.pathname === "/"
                  : item.path === "/safaris"
                  ? location.pathname.startsWith("/safari")
                  : item.path
                  ? location.pathname.startsWith(item.path)
                  : false;

              return (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => {
                    if (item.hasDropdown) {
                      handleMouseEnter(item.id);
                    } else {
                      if (timeoutRef.current) clearTimeout(timeoutRef.current);
                      setActiveDropdown(null);
                    }
                  }}
                >
                  <Link
                    to={item.path}
                    className={`text-sm font-medium transition-colors py-2 flex items-center gap-1 cursor-pointer ${
                      activeDropdown === item.id || isActive
                        ? "text-primary font-bold"
                        : "text-muted-grey hover:text-primary"
                    }`}
                  >
                    {item.name}
                    {item.hasDropdown && <span className="text-[10px]">▼</span>}
                  </Link>
                </div>
              );
            })}
          </div>

          <div
            className="absolute top-full left-1/2 -translate-x-1/2 w-full flex justify-center pointer-events-none"
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
          >
            <NavDropdown
              data={
                navItems.find((item) => item.id === activeDropdown)?.data || []
              }
              isOpen={activeDropdown !== null}
              onClose={() => setActiveDropdown(null)}
              title={""}
            />
          </div>
        </nav>

        <div className="hidden md:flex items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border border-muted-grey text-muted-grey px-5 py-2 cursor-pointer rounded text-sm hover:bg-muted-grey hover:text-white transition-all"
          >
            Contact Us
          </motion.button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-muted-grey hover:text-earth-tone transition-colors"
          >
            {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="absolute top-full left-0 right-0 bg-white shadow-lg flex flex-col items-center py-6 gap-6 md:hidden overflow-hidden"
            >
              {navItems.map((link) => {
                const isActive =
                  link.path === "/"
                    ? location.pathname === "/"
                    : link.path === "/safaris"
                    ? location.pathname.startsWith("/safari")
                    : link.path
                    ? location.pathname.startsWith(link.path)
                    : false;

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm font-medium flex items-center gap-1 transition-colors ${
                      isActive
                        ? "text-primary font-bold"
                        : "text-muted-grey hover:text-primary"
                    }`}
                  >
                    {link.name}
                    {link.hasDropdown && <span className="text-[10px]">▼</span>}
                  </Link>
                );
              })}
              <button className="bg-transparent border la-muted-grey text-muted-grey px-5 py-2 cursor-pointer rounded text-sm hover:bg-muted-grey hover:text-white transition-all">
                Contact Us
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default BannerHeader;
