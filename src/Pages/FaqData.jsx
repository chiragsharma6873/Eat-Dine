
import React, { useState } from 'react'
import { Plus, Minus, ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

const faqData = [
  {
    category: 'Reservations',
    questions: [
      {
        question: 'How can I reserve a table at EAT & DINE?',
        answer:
          'You can reserve a table through our Book a Table option on the website. Select your preferred date, time and number of guests, then submit your booking.',
      },
      {
        question: 'Can I cancel or modify my reservation?',
        answer:
          'Yes. Please contact our restaurant team with your booking details if you need to modify or cancel your reservation.',
      },
      {
        question: 'Do I need to pay in advance to reserve a table?',
        answer:
          'Reservation requirements may vary depending on the occasion and availability. Please contact our team for confirmation.',
      },
    ],
  },
  {
    category: 'Food & Menu',
    questions: [
      {
        question: 'Do you offer vegetarian food options?',
        answer:
          'Yes! We offer a variety of delicious vegetarian dishes. Please check our Dishes page for menu options.',
      },
      {
        question: 'Can I request customization in my food?',
        answer:
          'Absolutely. Let our staff know about your preferences or special dietary requirements when placing your order.',
      },
      {
        question: 'Do your menu prices include taxes?',
        answer:
          'Please check your final bill for applicable taxes and charges. Our team will be happy to clarify any pricing questions.',
      },
    ],
  },
  {
    category: 'Dining Experience',
    questions: [
      {
        question: 'What are your restaurant opening hours?',
        answer:
          'Our sample opening hours are 11:00 AM to 11:00 PM, Monday to Sunday. Please confirm the current timings with our team.',
      },
      {
        question: 'Do you accept group bookings?',
        answer:
          'Yes, we welcome group dining. For larger groups or special occasions, please contact us in advance.',
      },
      {
        question: 'Can I celebrate birthdays and special occasions?',
        answer:
          'Of course! Contact our team before your visit to discuss arrangements for your special celebration.',
      },
    ],
  },
  {
    category: 'Orders & Payments',
    questions: [
      {
        question: 'Which payment methods do you accept?',
        answer:
          'Please contact our restaurant team to confirm the currently accepted payment methods.',
      },
      {
        question: 'Do you offer takeaway or home delivery?',
        answer:
          'Please contact us directly to check takeaway and delivery availability in your area.',
      },
    ],
  },
]

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [openQuestion, setOpenQuestion] = useState('Reservations-0')

  const categories = ['All', ...faqData.map((item) => item.category)]

  const visibleFAQs =
    activeCategory === 'All'
      ? faqData
      : faqData.filter((item) => item.category === activeCategory)

  const toggleQuestion = (id) => {
    setOpenQuestion(openQuestion === id ? null : id)
  }

  return (
    <main className="min-h-screen bg-[#ffffff] text-[#1D1708]">

      {/* HERO */}
      <section className="px-6 md:px-16 lg:px-24 pt-28 pb-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-[#F36B08] uppercase tracking-[5px] text-sm font-semibold mb-5">
              Frequently Asked Questions
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.08] mb-7">
              GOT
              <br />
              <span className="text-[#F36B08]">QUESTIONS?</span>
            </h1>

            <p className="text-[#615B15] text-lg leading-8 max-w-lg mb-9">
              Everything you need to know about dining, reservations,
              our menu and the EAT & DINE experience.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#F36B08] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#1D1708] transition duration-300"
            >
              Ask Us Anything
              <ArrowUpRight size={20} />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[#E7CFA9] rounded-[40px] rotate-3" />

            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
              alt="Beautiful restaurant dining experience"
              className="relative w-full h-[350px] md:h-[470px] object-cover rounded-[35px]"
            />

            <div className="absolute bottom-6 left-6 bg-[#ECE4DA] px-6 py-4 rounded-2xl">
              <p className="text-sm text-[#615B15]">Here to help</p>
              <p className="font-bold text-xl">Every Question Matters</p>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="px-6 md:px-16 lg:px-24 py-20">
        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-[#F36B08] uppercase tracking-[5px] text-sm font-semibold mb-4">
              Find Your Answers
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mb-5">
              HOW CAN WE <span className="text-[#F36B08]">HELP?</span>
            </h2>

            <p className="text-[#615B15] max-w-xl mx-auto leading-7">
              Browse our frequently asked questions to find quick answers
              about your EAT & DINE experience.
            </p>
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category)
                  setOpenQuestion(null)
                }}
                className={`px-5 py-3 rounded-full font-semibold transition duration-300 ${
                  activeCategory === category
                    ? 'bg-[#F36B08] text-white'
                    : 'bg-[#E7CFA9] text-[#1D1708] hover:bg-[#F36B08] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* ACCORDION */}
          <div className="space-y-10">
            {visibleFAQs.map((group) => (
              <div key={group.category}>

                <h3 className="text-2xl font-bold mb-5 flex items-center gap-3">
                  <span className="w-2 h-8 bg-[#F36B08] rounded-full" />
                  {group.category}
                </h3>

                <div className="space-y-4">
                  {group.questions.map((item, index) => {
                    const id = `${group.category}-${index}`
                    const isOpen = openQuestion === id

                    return (
                      <div
                        key={id}
                        className="bg-[#E7CFA9] rounded-[20px] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleQuestion(id)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-5 p-6 md:p-7 text-left"
                        >
                          <span className="text-base md:text-lg font-bold">
                            {item.question}
                          </span>

                          <span className="shrink-0 w-10 h-10 rounded-full bg-[#F36B08] text-white flex items-center justify-center">
                            {isOpen ? (
                              <Minus size={20} />
                            ) : (
                              <Plus size={20} />
                            )}
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-6 md:px-7 pb-7">
                            <div className="border-t border-[#A99165]/50 pt-5">
                              <p className="text-[#615B15] leading-7">
                                {item.answer}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* STILL HAVE QUESTIONS */}
      <section className="px-6 md:px-16 lg:px-24 py-10">
        <div className="max-w-7xl mx-auto bg-[#E7CFA9] rounded-[30px] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">

          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-[#F36B08] rounded-2xl flex items-center justify-center text-white shrink-0">
              <MessageCircle size={30} />
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Still Have Questions?
              </h3>
              <p className="text-[#615B15]">
                Our team is always happy to help you.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#F36B08] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#1D1708] transition duration-300 shrink-0"
          >
            Contact Our Team
            <ArrowUpRight size={20} />
          </Link>

        </div>
      </section>

      {/* RESERVATION CTA */}
      <section className="px-6 md:px-16 lg:px-24 py-20">
        <div className="max-w-7xl mx-auto bg-[#1D1708] rounded-[35px] px-8 py-16 md:p-20 text-center text-[#ECE4DA]">

          <p className="text-[#F36B08] uppercase tracking-[5px] text-sm mb-5">
            Your Dining Experience Awaits
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            LESS QUESTIONS.
            <br />
            <span className="text-[#F36B08]">MORE GOOD FOOD.</span>
          </h2>

          <p className="text-[#ECE4DA]/70 max-w-xl mx-auto mb-9 leading-7">
            Now that you know more about us, come and enjoy delicious
            food and unforgettable moments at EAT & DINE.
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

export default FAQ
