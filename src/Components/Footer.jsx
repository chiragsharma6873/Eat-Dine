
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import QRCode from 'qrcode'
import Animated from './Animated'
import { quickLinks, sitemapLinks, socialLinks } from '../data/data'
import { Mail, Phone, Star } from 'lucide-react'

const Footer = () => {
  const [qrCode, setQrCode] = useState('')

  useEffect(() => {
    const generateQR = async () => {
      try {
        const reviewURL = `${window.location.origin}/review`

        const image = await QRCode.toDataURL(reviewURL, {
          width: 300,
          margin: 2,
          errorCorrectionLevel: 'H',
          color: {
            dark: '#1D1708',
            light: '#FFFFFF'
          }
        })

        setQrCode(image)
      } catch (error) {
        console.error('QR Code Error:', error)
      }
    }

    generateQR()
  }, [])

  return (
    <footer className="relative mt-44 px-6 md:px-10 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 justify-items-center">

          {/* Column 1 - Logo & Description */}
          <div className="flex flex-col items-center text-center">

            <Animated>
              <img
                src="/assets/nav-img.png"
                alt="Eat & Dine Logo"
                className="h-22 w-23 object-contain"
              />
            </Animated>

            <Animated delay={0.2}>
              <p className="mt-3 text-sm/6 text-zinc-600 max-w-81.25">
                Serving freshly prepared dishes with authentic flavour,
                premium ingredients and exceptional hospitality every day.
              </p>
            </Animated>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {socialLinks.map((item, index) => (
                <Animated key={item.name} delay={index * 0.05}>
                  <a
                    href={item.href}
                    aria-label={item.name}
                    target={item.href !== '#' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="size-9 rounded-full border border-slate-300 grid place-content-center hover:border-[#F36B08] hover:bg-[#F36B08] transition-all duration-300"
                  >
                    {item.icon}
                  </a>
                </Animated>
              ))}
            </div>

          </div>

          {/* Column 2 - Quick Links */}
          <div className="flex flex-col items-center text-center">
            <p className="font-semibold mb-5 text-[#1D1708]">
              Quick Links
            </p>

            <div className="flex flex-col items-center gap-3">
              {quickLinks.map((link, index) => (
                <Animated key={link.href} delay={index * 0.05}>
                  <Link
                    to={link.href}
                    className="text-sm text-zinc-600 hover:text-[#F36B08] transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </Animated>
              ))}
            </div>
          </div>

          {/* Column 3 - Get In Touch */}
          <div className="flex flex-col items-center text-center">
            <p className="font-semibold mb-5 text-[#1D1708]">
              Get In Touch
            </p>

            <div className="flex flex-col items-center gap-3">

              <Animated>
                <a
                  href="mailto:Eat&dine@gmail.com"
                  className="flex items-center justify-center gap-2 text-sm text-zinc-600 hover:text-[#F36B08] transition-colors duration-300"
                >
                  <Mail size={16} className="shrink-0" />
                  Eat&dine@gmail.com
                </a>
              </Animated>

              <Animated delay={0.2}>
                <a
                  href="tel:677-584-3473"
                  className="flex items-center justify-center gap-2 text-sm text-zinc-600 hover:text-[#F36B08] transition-colors duration-300"
                >
                  <Phone size={16} className="shrink-0" />
                  677-584-3473
                </a>
              </Animated>

            </div>
          </div>

          {/* Column 4 - Sitemap */}
          <div className="flex flex-col items-center text-center">
            <p className="font-semibold mb-5 text-[#1D1708]">
              Sitemap
            </p>

            <div className="flex flex-col items-center gap-3">
              {sitemapLinks.map((link, index) => (
                <Animated key={link.name} delay={index * 0.05}>
                  <a
                    href={link.href}
                    className="text-sm text-zinc-600 hover:text-[#F36B08] transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </Animated>
              ))}
            </div>
          </div>

          {/* Column 5 - Review QR Code */}
          <div className="flex flex-col items-center text-center">

            <p className="font-semibold mb-3 text-[#1D1708]">
              Share Your Experience
            </p>

            <Animated delay={0.2}>
              <div className="bg-white p-3 rounded-2xl shadow-md">
                {qrCode ? (
                  <img
                    src={qrCode}
                    alt="Scan to review EAT & DINE"
                    className="w-28 h-28 object-contain"
                  />
                ) : (
                  <div className="w-28 h-28 flex items-center justify-center text-xs text-zinc-400">
                    Loading QR...
                  </div>
                )}
              </div>
            </Animated>

            <div className="flex items-center gap-1 text-[#F36B08] mt-3">
              {[1, 2, 3, 4, 5].map(star => (
                <Star
                  key={star}
                  size={13}
                  fill="currentColor"
                />
              ))}
            </div>

            <p className="text-xs text-zinc-500 mt-2 max-w-40">
              Scan to rate our food, service and share your feedback.
            </p>

            <Link
              to="/review"
              className="text-sm font-semibold text-[#F36B08] hover:text-[#d95800] mt-3 transition-colors"
            >
              Write a Review
            </Link>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-slate-300 py-6 flex flex-col items-center justify-center gap-3 text-sm text-zinc-500 text-center">

          <p>
            Designed by <span className="text-[#1D1708] font-medium">CHIRAG SHARMA</span>
          </p>

        </div>

      </div>

    </footer>
  )
}

export default Footer
