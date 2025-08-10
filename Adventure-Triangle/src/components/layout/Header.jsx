"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react"

const menuItems = [
  { key: "certifications", label: "Certifications", icon: "🎓", path: "/certifications" },
  {
    key: "triangle",
    label: "Triangle Escapes",
    icon: "▲",
    path: "#triangle-section",
    mobileOnly: true,
  },
  { key: "support", label: "Support", icon: "🛟", path: "#support" },
  // Add About Us as a direct link
  { key: "aboutus", label: "About Us", icon: "🏢", path: "/about" },
  {
    key: "about",
    label: "About Company",
    icon: "🏢",
    dropdown: [
      {
        title: "ABOUT",
        links: [
          { label: "About Company", path: "/about" },
          { label: "Newsroom", path: "/newsroom" },
          { label: "Pricing", path: "/pricing" },
        ],
      },
      {
        title: "WORK WITH US",
        links: [
          { label: "Careers", path: "/careers" },
          { label: "Diversity", path: "/diversity" },
          { label: "Our Partner", path: "/partners" },
        ],
      },
      {
        title: "CONTACT",
        links: [
          { label: "Contact Sales", path: "/contact-sales" },
          { label: "Contact Support", path: "/contact-support" },
        ],
      },
    ],
  },
  { key: "blogs", label: "Blogs", icon: "📝", path: "/blogs" },
]

const Header = () => {
  const [showDropdown, setShowDropdown] = useState(null)
  const [hoveredMenu, setHoveredMenu] = useState(null)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileView, setIsMobileView] = useState(false)

  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth < 768)
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)
  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  const dropdownVariants = {
    hidden: { opacity: 0, y: -8, scale: 0.98 },
    show: { opacity: 1, y: 8, scale: 1, transition: { duration: 0.18, ease: "easeOut" } },
    exit: { opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.12, ease: "easeIn" } },
  }

  return (
    <header className="sticky top-0 z-[80]">
      {/* Global animated utilities */}
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes glowPulse {
          0% { opacity: .35; filter: blur(10px); }
          50% { opacity: .7; filter: blur(16px); }
          100% { opacity: .35; filter: blur(10px); }
        }
      `}</style>

      <div className="relative">
        {/* Top runner line */}
        <div className="absolute inset-x-0 -top-px h-[2px] overflow-hidden">
          <motion.div
            className="h-full w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
            animate={{ x: ["-33%", "133%"] }}
            transition={{ duration: 5.5, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
        </div>

        {/* Header background: deep glass + animated gradients (DARK, TEXT=WHITE) */}
        <div
          className="
            border-b border-white/10
            bg-[#0B0F1A]/60 supports-[backdrop-filter]:bg-[#0B0F1A]/40
            backdrop-blur-2xl
          "
          style={{
            backgroundImage:
              "radial-gradient(1200px 900px at 0% 0%, rgba(99,102,241,.22), transparent 60%), radial-gradient(1200px 900px at 100% 0%, rgba(34,211,238,.18), transparent 60%), linear-gradient(90deg, rgba(255,255,255,.04), rgba(255,255,255,.04))",
            backgroundSize: "cover, cover, 200% 200%",
            animation: "gradientShift 22s ease infinite",
          }}
        >
          <nav className="container mx-auto px-4 py-3 text-white">
            <div className="flex items-center justify-between">
              {/* Brand */}
              <Link to="/" className="flex items-center gap-3 group">
                <div className="relative">
                  {/* Animated glow halo behind logo block */}
                  <motion.div
                    className="absolute inset-0 -m-[6px] rounded-2xl"
                    style={{
                      background:
                        "conic-gradient(from 0deg, rgba(34,211,238,.5), rgba(99,102,241,.5), rgba(236,72,153,.5), rgba(34,211,238,.5))",
                      filter: "blur(10px)",
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    aria-hidden="true"
                  />
                  <div className="relative h-10 w-10 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600 shadow-lg ring-1 ring-white/10 flex items-center justify-center">
                   <img src="/logo1.svg" alt="AT Logo" className="w-10 h-10" />
                  </div>
                </div>
                <span className="text-base sm:text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white group-hover:opacity-90 transition-opacity">
                  ADVENTURE TRIANGLE
                </span>
              </Link>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-6">
                <ul className="flex items-center gap-6 font-semibold">
                  {menuItems
                    .filter((it) => !it.mobileOnly)
                    .map((item) => (
                      <li
                        key={item.key}
                        className="relative group"
                        onMouseEnter={() => {
                          if (item.dropdown) {
                            setShowDropdown(item.key)
                            setHoveredMenu(item.key)
                          } else {
                            setHoveredMenu(item.key)
                          }
                        }}
                        onMouseLeave={() => {
                          if (item.dropdown) setShowDropdown(null)
                          setHoveredMenu(null)
                        }}
                      >
                        {item.dropdown ? (
                          <>
                            <button
                              className="
                                flex items-center gap-1 py-2
                                text-white/90 hover:text-white
                                transition-colors
                              "
                              aria-haspopup="true"
                              aria-expanded={showDropdown === item.key}
                            >
                              <span className="hidden sm:inline">{item.icon}</span>
                              <span>{item.label}</span>
                              <ChevronDown className="h-4 w-4 opacity-70" />
                            </button>

                            {/* Hover underline (white gradient) */}
                            <AnimatePresence>
                              {hoveredMenu === item.key && (
                                <motion.span
                                  layoutId="nav-underline"
                                  className="absolute left-2 right-2 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-white/0 via-white to-white/0"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.15 }}
                                />
                              )}
                            </AnimatePresence>

                            {/* Dropdown pointer */}
                            <AnimatePresence>
                              {showDropdown === item.key && (
                                <motion.span
                                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-[#0D1220] border-l border-t border-white/10 z-50"
                                  initial={{ opacity: 0, y: -6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -4 }}
                                  transition={{ duration: 0.15 }}
                                />
                              )}
                            </AnimatePresence>

                            {/* Dropdown */}
                            <AnimatePresence>
                              {showDropdown === item.key && (
                                <motion.div
                                  variants={dropdownVariants}
                                  initial="hidden"
                                  animate="show"
                                  exit="exit"
                                  className="absolute top-full left-1/2 -translate-x-1/2 z-50"
                                >
                                  {/* Animated gradient border wrapper */}
                                  <div className="relative p-[1.5px] rounded-2xl">
                                    <motion.div
                                      className="pointer-events-none absolute inset-0 -m-8"
                                      style={{
                                        background:
                                          "conic-gradient(from 0deg, rgba(34,211,238,.6), rgba(99,102,241,.6), rgba(236,72,153,.6), rgba(34,211,238,.6))",
                                      }}
                                      animate={{ rotate: 360 }}
                                      transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                                    />
                                    <div
                                      className="
                                        relative w-[360px] rounded-2xl
                                        bg-[#0D1220]/95 backdrop-blur-xl
                                        border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,.45)]
                                        p-6 grid grid-cols-3 gap-4 text-sm text-white
                                      "
                                    >
                                      {item.dropdown.map((section) => (
                                        <div key={section.title}>
                                          <h4 className="font-bold mb-2 text-white/80 tracking-wide">
                                            {section.title}
                                          </h4>
                                          <ul className="space-y-1.5">
                                            {section.links.map((link) => (
                                              <li key={link.label}>
                                                <Link
                                                  to={link.path}
                                                  className="
                                                    group flex items-center justify-between py-1.5 px-2 rounded-md
                                                    hover:bg-white/5 hover:text-white
                                                    transition-colors
                                                  "
                                                  onClick={() => setShowDropdown(null)}
                                                >
                                                  <span className="text-white/90 group-hover:text-white">
                                                    {link.label}
                                                  </span>
                                                  <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition" />
                                                </Link>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (
                          <>
                            <Link
                              to={item.path}
                              className="
                                flex items-center gap-1 py-2
                                text-white/90 hover:text-white
                                transition-colors
                              "
                            >
                              <span className="hidden sm:inline">{item.icon}</span>
                              <span>{item.label}</span>
                            </Link>
                            <AnimatePresence>
                              {hoveredMenu === item.key && (
                                <motion.span
                                  layoutId="nav-underline"
                                  className="absolute left-2 right-2 -bottom-1 h-[2px] rounded-full bg-gradient-to-r from-white/0 via-white to-white/0"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  exit={{ opacity: 0 }}
                                  transition={{ duration: 0.15 }}
                                />
                              )}
                            </AnimatePresence>
                          </>
                        )}
                      </li>
                    ))}
                </ul>

                {/* Booking Button - Desktop (white text, neon ring) */}
                <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/booking"
                    className="relative inline-flex items-center justify-center px-5 py-2 rounded-full font-bold text-white"
                  >
                    <span
                      className="
                        absolute inset-0 rounded-full
                        bg-gradient-to-r from-cyan-500 via-indigo-500 to-pink-500
                      "
                    />
                    <span className="absolute -inset-[2px] rounded-full opacity-60 animate-[glowPulse_3s_ease-in-out_infinite]"
                      style={{
                        background:
                          "conic-gradient(from 0deg, rgba(34,211,238,.45), rgba(99,102,241,.45), rgba(236,72,153,.45), rgba(34,211,238,.45))",
                        filter: "blur(12px)",
                      }}
                    />
                    <span className="relative">Booking</span>
                  </Link>
                </motion.div>
              </div>

              {/* Mobile Controls */}
              <div className="md:hidden flex items-center">
                <Link
                  to="/booking"
                  className="mr-3 px-4 py-1.5 rounded-full font-bold text-white bg-gradient-to-r from-cyan-500 via-indigo-500 to-pink-500 shadow hover:opacity-95 transition"
                >
                  Book
                </Link>
                <button
                  onClick={toggleMobileMenu}
                  className="text-white p-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
                  aria-label="Toggle menu"
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>

            {/* Mobile Menu (dark glass, white text) */}
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="md:hidden overflow-hidden"
                >
                  <div className="py-4">
                    <ul className="space-y-2">
                      {menuItems.map((item) => (
                        <li key={item.key}>
                          {item.dropdown ? (
                            <details
                              open={showDropdown === item.key}
                              onToggle={(e) => setShowDropdown(e.target.open ? item.key : null)}
                              className="group"
                            >
                              <summary
                                className="
                                  flex items-center justify-between w-full list-none cursor-pointer
                                  py-2 px-4 font-semibold rounded-lg
                                  bg-white/5 hover:bg-white/10
                                  text-white/90 hover:text-white transition
                                "
                              >
                                <span className="flex items-center gap-2">
                                  <span>{item.icon}</span>
                                  {item.label}
                                </span>
                                <ChevronDown
                                  className={`h-4 w-4 transition-transform ${showDropdown === item.key ? "rotate-180" : ""}`}
                                />
                              </summary>
                              <div className="pl-6 py-3 space-y-3">
                                {item.dropdown.map((section) => (
                                  <div key={section.title}>
                                    <h4 className="font-bold mb-1 text-white/80 text-sm">{section.title}</h4>
                                    <ul className="space-y-1">
                                      {section.links.map((link) => (
                                        <li key={link.label}>
                                          <Link
                                            to={link.path}
                                            className="
                                              block py-1 px-2 rounded-md
                                              hover:bg-white/5 hover:text-white
                                              transition text-sm text-white/90
                                            "
                                            onClick={closeMobileMenu}
                                          >
                                            {link.label}
                                          </Link>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </details>
                          ) : (
                            <Link
                              to={item.path}
                              className="
                                block py-2 px-4 font-semibold rounded-lg
                                bg-white/5 hover:bg-white/10
                                text-white/90 hover:text-white transition
                              "
                              onClick={closeMobileMenu}
                            >
                              <span className="mr-2">{item.icon}</span>
                              {item.label}
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </nav>
        </div>

        {/* Bottom runner line */}
        <div className="absolute inset-x-0 -bottom-[2px] h-[2px] overflow-hidden">
          <motion.div
            className="h-full w-1/3 bg-gradient-to-r from-transparent via-white to-transparent"
            animate={{ x: ["-33%", "133%"] }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
        </div>
      </div>
    </header>
  )
}

export default Header
