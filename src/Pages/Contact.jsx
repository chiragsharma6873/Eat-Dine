
import React, { useState } from 'react'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Send,
  MessageCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Demo form: no message is sent to a server yet.
    setSubmitted(true)
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    })
  }

  const contactDetails = [
    {
      icon: MapPin,
      title: 'Visit Us',
      detail: 'Eat&Dine Near Connaught Place A block',
      sub: 'We would love to welcome you',
    },
    {
      icon: Phone,
      title: 'Call Us',
      detail: '+91 677-584-3473',
      sub: 'Available during restaurant hours',
    },
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'Eat&dine@gmail.com',
      sub: 'We usually respond within 24 hours',
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      detail: 'Monday – Sunday',
      sub: '11:00 AM – 11:00 PM',
    },
  ]

  return (
    <main className="bg-[#ffffff] text-[#1D1708] min-h-screen">

      {/* HERO SECTION */}
      <section className="px-6 md:px-16 lg:px-24 pt-28 pb-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-[#F36B08] uppercase tracking-[5px] text-sm font-semibold mb-5">
              Get In Touch
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.08] mb-7">
              LET'S START
              <br />
              <span className="text-[#F36B08]">A CONVERSATION.</span>
            </h1>

            <p className="text-[#615B15] text-lg leading-8 max-w-lg mb-9">
              Have a question, want to make a reservation, or simply
              want to say hello? We are always happy to hear from you.
            </p>

            <a
              href="#contact-form"
              className="inline-flex items-center gap-3 bg-[#F36B08] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#1D1708] transition duration-300"
            >
              Contact Us
              <ArrowUpRight size={20} />
            </a>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[#E7CFA9] rounded-[40px] rotate-3" />

            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1000"
              alt="EAT & DINE restaurant interior"
              className="relative w-full h-[350px] md:h-[470px] object-cover rounded-[35px]"
            />

            <div className="absolute bottom-6 left-6 bg-[#ECE4DA] px-6 py-4 rounded-2xl">
              <p className="text-sm text-[#615B15]">We are here for you</p>
              <p className="font-bold text-xl">Let's Connect!</p>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="px-6 md:px-16 lg:px-24 py-16">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-[#F36B08] uppercase tracking-[5px] text-sm font-semibold mb-4">
              Reach Out To Us
            </p>

            <h2 className="text-4xl md:text-6xl font-bold">
              WE'D LOVE TO <span className="text-[#F36B08]">HEAR FROM YOU.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactDetails.map((item, index) => {
              const Icon = item.icon

              return (
                <div
                  key={index}
                  className="bg-[#E7CFA9] rounded-[25px] p-7 hover:-translate-y-2 transition duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#F36B08] text-white flex items-center justify-center mb-6">
                    <Icon size={25} />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="font-semibold text-[#F36B08] mb-2 break-words">
                    {item.detail}
                  </p>

                  <p className="text-sm text-[#615B15] leading-6">
                    {item.sub}
                  </p>
                </div>
              )
            })}
          </div>

        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="contact-form" className="px-6 md:px-16 lg:px-24 py-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-start">

          <div className="pt-5">
            <p className="text-[#F36B08] uppercase tracking-[5px] text-sm font-semibold mb-5">
              Send Us A Message
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-7">
              HAVE SOMETHING
              <br />
              <span className="text-[#F36B08]">ON YOUR MIND?</span>
            </h2>

            <p className="text-[#615B15] text-lg leading-8 mb-10 max-w-lg">
              Whether it's feedback, a special request, or a question
              about our menu, drop us a message. Our team is ready to help.
            </p>

            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 bg-[#E7CFA9] rounded-full flex items-center justify-center">
                <Phone className="text-[#F36B08]" />
              </div>
              <div>
                <p className="font-bold">Let's Talk</p>
                <p className="text-sm text-[#615B15]">Call us for quick assistance</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#E7CFA9] rounded-full flex items-center justify-center">
                <Mail className="text-[#F36B08]" />
              </div>
              <div>
                <p className="font-bold">Write To Us</p>
                <p className="text-sm text-[#615B15]">Send us your questions anytime</p>
              </div>
            </div>
          </div>

          <div className="bg-[#E7CFA9] rounded-[30px] p-7 md:p-10">

            <h3 className="text-3xl font-bold mb-3">
              Send a Message
            </h3>

            <p className="text-[#615B15] mb-8">
              Fill in the details below and let us know how we can help.
            </p>

            {submitted && (
              <div className="bg-green-100 text-green-800 p-4 rounded-xl mb-6">
                Your message has been submitted successfully!
                <br />
                <span className="text-sm">
                  Note: This is currently a demo form and does not send messages to a server.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label className="block font-semibold mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-[#ECE4DA] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#F36B08]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#ECE4DA] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#F36B08]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter message subject"
                  required
                  className="w-full bg-[#ECE4DA] rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-[#F36B08]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Your Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full bg-[#ECE4DA] rounded-xl px-5 py-4 outline-none resize-none focus:ring-2 focus:ring-[#F36B08]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#F36B08] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-[#1D1708] transition duration-300"
              >
                Send Message
                <Send size={19} />
              </button>

            </form>
          </div>

        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="px-6 md:px-16 lg:px-24 py-16">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-[#F36B08] uppercase tracking-[5px] text-sm font-semibold mb-4">
              Find Our Restaurant
            </p>

            <h2 className="text-4xl md:text-6xl font-bold">
              COME <span className="text-[#F36B08]">VISIT US.</span>
            </h2>
          </div>

          <div className="bg-[#E7CFA9] rounded-[30px] overflow-hidden p-4">
            <iframe
              title="Restaurant location map"
              src="https://www.google.com/maps?q=New%20Delhi%2C%20India&output=embed"
              width="100%"
              height="400"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[22px]"
            />
          </div>

          <p className="text-center text-sm text-[#615B15] mt-4">
            Replace this sample map with your actual restaurant location.
          </p>

        </div>
      </section>

      {/* SOCIAL MEDIA */}
      <section className="px-6 md:px-16 lg:px-24 py-14">
        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-3xl font-bold mb-4">
            FOLLOW OUR <span className="text-[#F36B08]">JOURNEY.</span>
          </h2>

          <p className="text-[#615B15] mb-8">
            Stay connected and discover what's cooking at EAT & DINE.
          </p>

          <div className="flex justify-center gap-5">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-14 h-14 rounded-full bg-[#E7CFA9] flex items-center justify-center hover:bg-[#F36B08] hover:text-white transition"
            >
              <span className="font-bold text-xl">◎</span>
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-14 h-14 rounded-full bg-[#E7CFA9] flex items-center justify-center hover:bg-[#F36B08] hover:text-white transition"
            >
              <span className="font-bold text-xl">f</span>
            </a>

            <a
              href="https://wa.me/"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="w-14 h-14 rounded-full bg-[#E7CFA9] flex items-center justify-center hover:bg-[#F36B08] hover:text-white transition"
            >
              <MessageCircle size={23} />
            </a>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 lg:px-24 pb-24">
        <div className="max-w-7xl mx-auto bg-[#1D1708] rounded-[35px] px-8 py-16 md:p-20 text-center text-[#ECE4DA]">

          <p className="text-[#F36B08] uppercase tracking-[5px] text-sm mb-5">
            Make It A Special Day
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            GREAT FOOD.
            <br />
            <span className="text-[#F36B08]">GREAT COMPANY.</span>
          </h2>

          <p className="text-[#ECE4DA]/70 max-w-xl mx-auto mb-9 leading-7">
            Book your table and make your next meal a memorable experience.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-3 bg-[#F36B08] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#ECE4DA] hover:text-[#1D1708] transition duration-300"
          >
            Reserve Your Table
            <ArrowUpRight size={20} />
          </Link>

        </div>
      </section>

    </main>
  )
}

export default Contact
