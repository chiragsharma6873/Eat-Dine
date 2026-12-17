
import React, { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { MenuIcon, XIcon } from 'lucide-react'
import GooeyNav from './GooeyNav'

// Navigation items
const items = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Dishes', href: '/dishes' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
]

const Navbar = () => {
  const location = useLocation()

  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [isBookingOpen, setIsBookingOpen] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
  })

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Lock body scroll when mobile menu or booking modal is open
  useEffect(() => {
    document.body.style.overflow =
      mobileOpen || isBookingOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen, isBookingOpen])

  // Handle form inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // Handle booking submission
  const handleBooking = (e) => {
    e.preventDefault()

    console.log('Reservation Details:', formData)
    alert('Your reservation request has been submitted!')

    setIsBookingOpen(false)

    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      guests: '2',
    })
  }

  // Open booking modal
  const openBooking = () => {
    setMobileOpen(false)
    setIsBookingOpen(true)
  }

  // Current active navigation index
  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.href === location.pathname)
  )

  return (
    <>
      {/* ================= NAVBAR ================= */}

      <nav
        className={`fixed top-0 left-0 z-30 w-full px-4 md:px-8 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="relative flex items-center justify-between font-medium py-4 mx-auto max-w-7xl">

          {/* Restaurant Logo */}

          <NavLink to="/" className="shrink-0">
            <img
              src="/assets/nav-img.png"
              alt="Eat & Dine Restaurant"
              className="h-[72px] w-20 object-contain"
            />
          </NavLink>

          {/* Desktop Gooey Navigation */}

          <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
           <GooeyNav
  items={items}
  initialActiveIndex={activeIndex}
  theme="light"
  color="#F36B08"
  activeTextColor="#FFFFFF"
  size="md"
  frame
  particleCount={15}
  spread={56}
  animationTime={600}
  timeVariance={300}
  gooeyness={0.5}
  wobble={0.5}
  hoverEffect
  onChange={(index, item) => console.log(index, item.label)}
/>
          </div>

          {/* Desktop Booking Button */}

          <button
            type="button"
            onClick={openBooking}
            className="hidden md:block bg-orange-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full transition duration-300"
          >
            Book a Table
          </button>

          {/* Mobile Menu Button */}

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="md:hidden bg-zinc-800 text-white p-2 rounded-md"
          >
            <MenuIcon size={24} />
          </button>

        </div>
      </nav>

      {/* ================= MOBILE SIDEBAR ================= */}

      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
          mobileOpen
            ? 'visible'
            : 'invisible pointer-events-none'
        }`}
      >
        {/* Background Overlay */}

        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            mobileOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Sidebar */}

        <div
          className={`absolute top-0 right-0 h-full w-[80%] max-w-sm bg-white shadow-xl p-8 transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between mb-12">

            <h2 className="text-xl font-bold text-[#1D1708]">
              Menu
            </h2>

            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="bg-zinc-800 text-white p-2 rounded-md"
            >
              <XIcon size={22} />
            </button>

          </div>

          {/* Mobile Navigation Links */}

          <div className="flex flex-col items-start gap-7 font-medium">

            {items.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `text-lg transition duration-300 ${
                    isActive
                      ? 'text-orange-500'
                      : 'text-[#1D1708] hover:text-orange-500'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* Mobile Booking Button */}

            <button
              type="button"
              onClick={openBooking}
              className="w-full bg-orange-500 hover:bg-amber-600 text-white px-5 py-3 rounded-full mt-3 transition"
            >
              Book a Table
            </button>

          </div>
        </div>
      </div>

      {/* ================= BOOKING POPUP ================= */}

      {isBookingOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setIsBookingOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            className="relative bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Close Button */}

            <button
              type="button"
              onClick={() => setIsBookingOpen(false)}
              aria-label="Close booking form"
              className="absolute top-4 right-5 text-3xl text-zinc-500 hover:text-orange-500"
            >
              &times;
            </button>

            <p className="text-orange-500 uppercase tracking-widest text-sm font-semibold mb-2">
              Table Reservation
            </p>

            <h2
              id="booking-title"
              className="text-3xl font-bold text-zinc-900 mb-2"
            >
              Book a Table
            </h2>

            <p className="text-zinc-500 text-sm mb-6">
              Reserve your table for a memorable dining experience.
            </p>

            {/* Booking Form */}

            <form onSubmit={handleBooking} className="space-y-4">

              {/* Full Name */}

              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-medium mb-1"
                >
                  Full Name
                </label>

                <input
                  id="booking-name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-zinc-200 rounded-lg p-3 outline-none focus:border-orange-500"
                />
              </div>

              {/* Email */}

              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-sm font-medium mb-1"
                >
                  Email Address
                </label>

                <input
                  id="booking-email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border border-zinc-200 rounded-lg p-3 outline-none focus:border-orange-500"
                />
              </div>

              {/* Phone */}

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-sm font-medium mb-1"
                >
                  Phone Number
                </label>

                <input
                  id="booking-phone"
                  name="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-zinc-200 rounded-lg p-3 outline-none focus:border-orange-500"
                />
              </div>

              {/* Date and Time */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-medium mb-1"
                  >
                    Date
                  </label>

                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    min={new Date().toLocaleDateString('en-CA')}
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full min-w-0 border border-zinc-200 rounded-lg p-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-sm font-medium mb-1"
                  >
                    Time
                  </label>

                  <input
                    id="booking-time"
                    name="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full min-w-0 border border-zinc-200 rounded-lg p-3 outline-none focus:border-orange-500"
                  />
                </div>

              </div>

              {/* Number of Guests */}

              <div>
                <label
                  htmlFor="booking-guests"
                  className="block text-sm font-medium mb-1"
                >
                  Number of Guests
                </label>

                <select
                  id="booking-guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full border border-zinc-200 rounded-lg p-3 bg-white outline-none focus:border-orange-500"
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                  <option value="6">6 Guests</option>
                  <option value="7+">7+ Guests</option>
                </select>
              </div>

              {/* Submit Button */}

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 rounded-lg transition"
              >
                Confirm Reservation
              </button>

            </form>
          </div>
        </div>
      )}

    </>
  )
}

export default Navbar
