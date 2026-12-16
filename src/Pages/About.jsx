
import React from "react";
import { ArrowUpRight, Leaf, Heart, Award, Utensils } from "lucide-react";

const About = () => {
  return (
    <main className="bg-[#ECE4DA] text-[#1D1708] overflow-hidden">

      {/* HERO SECTION */}
      <section className="min-h-[480px] flex flex-col items-center justify-center text-center px-6 py-24">

        <p className="text-[#F36B08] text-sm tracking-[3px] font-semibold mb-6">
          DISCOVER OUR STORY
        </p>

        <h1 className="text-5xl md:text-7xl font-medium leading-tight max-w-4xl">
          More Than Food,
          <br />
          It's An Experience.
        </h1>

        <p className="text-[#615B53] max-w-2xl mt-7 leading-8 text-base md:text-lg">
          At EAT & DINE, every dish tells a story,
          every flavour creates a memory, and
          every moment is worth celebrating.
        </p>

      </section>


      {/* OUR STORY */}
      <section className="px-6 md:px-16 lg:px-24 py-16 md:py-24">

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          <div className="overflow-hidden rounded-xl">
            <img
              src="https://i.pinimg.com/736x/28/5d/a3/285da377af7cda3ed2b46a63d83f637e.jpg"
              alt="EAT & DINE restaurant experience"
              className="w-full h-[320px] md:h-[520px] object-cover hover:scale-105 transition-transform duration-700 rounded-lg"
            />
          </div>

          <div>

            <p className="text-[#F36B08] tracking-[3px] text-sm font-semibold mb-5">
              OUR STORY
            </p>

            <h2 className="text-4xl md:text-5xl font-medium leading-tight mb-7">
              A Passion for
              <br />
              Exceptional Dining
            </h2>

            <p className="text-[#615B53] leading-8 mb-5">
              EAT & DINE is built around a simple idea:
              bringing people together through great food.
              We believe that dining is not just about
              eating, but about creating unforgettable
              experiences.
            </p>

            <p className="text-[#615B53] leading-8">
              From carefully selected ingredients to
              thoughtfully prepared dishes, every detail
              reflects our passion for quality and flavour.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <span className="w-12 h-[2px] bg-[#F36B08]"></span>
              <span className="font-semibold tracking-wider">
                EAT & DINE
              </span>
            </div>

          </div>

        </div>

      </section>


      {/* MISSION & VISION */}
      <section className="px-6 md:px-16 lg:px-24 py-16">

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-[#E7CFA9] p-9 md:p-14 rounded-xl">
            <span className="text-[#F36B08] text-sm font-bold">
              01 / OUR PURPOSE
            </span>

            <h2 className="text-3xl md:text-4xl font-medium mt-6 mb-5">
              Our Mission
            </h2>

            <p className="text-[#615B53] leading-8">
              To serve delicious food, provide exceptional
              hospitality and make every guest feel welcome.
            </p>
          </div>

          <div className="bg-[#E7CFA9] p-9 md:p-14 rounded-xl">
            <span className="text-[#F36B08] text-sm font-bold">
              02 / OUR FUTURE
            </span>

            <h2 className="text-3xl md:text-4xl font-medium mt-6 mb-5">
              Our Vision
            </h2>

            <p className="text-[#615B53] leading-8">
              To create a memorable dining destination
              where quality, flavour and experiences
              come together.
            </p>
          </div>

        </div>

      </section>


      {/* WHY CHOOSE US */}
      <section className="px-6 md:px-16 lg:px-24 py-20 text-center">

        <p className="text-[#F36B08] text-sm tracking-[3px] font-semibold mb-5">
          WHY EAT & DINE?
        </p>

        <h2 className="text-4xl md:text-5xl font-medium mb-16">
          What Makes Us Special
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {[
            {
              icon: Leaf,
              title: "Fresh Ingredients",
              desc: "Quality ingredients in every dish."
            },
            {
              icon: Heart,
              title: "Made With Love",
              desc: "Every meal is prepared with care."
            },
            {
              icon: Award,
              title: "Premium Quality",
              desc: "A commitment to quality and flavour."
            },
            {
              icon: Utensils,
              title: "Great Experience",
              desc: "A welcoming atmosphere for everyone."
            }
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="border border-[#1D1708]/15 rounded-xl p-8 hover:bg-[#E7CFA9] transition-all duration-300 group"
              >
                <Icon
                  size={35}
                  strokeWidth={1.5}
                  className="text-[#F36B08] mx-auto mb-6 group-hover:scale-110 transition-transform"
                />

                <h3 className="text-xl font-semibold mb-4">
                  {item.title}
                </h3>

                <p className="text-[#615B53] leading-7">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>

      </section>


      {/* RESERVATION CTA */}
      <section className="bg-[#E7CFA9] px-6 py-24 text-center">

        <p className="text-[#F36B08] tracking-[3px] text-sm font-semibold mb-5">
          YOUR TABLE IS WAITING
        </p>

        <h2 className="text-4xl md:text-6xl font-medium mb-8">
          Make Every Meal
          <br />
          Memorable.
        </h2>

        <a
          href="/#booking-process"
          className="inline-flex items-center gap-3 bg-[#F36B08] text-white px-8 py-4 rounded-full hover:bg-[#1D1708] transition-all duration-300"
        >
          Book a Table
          <ArrowUpRight size={19} />
        </a>

      </section>

    </main>
  );
};

export default About;
