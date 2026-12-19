
import React, { useState } from 'react'
import Animated from './Animated'
import { testimonials } from '../data/data'
import CircularCarousel from './CircularCarousel'
import { StarIcon } from 'lucide-react'

const TestimonialSection = () => {

  const [activeIndex, setActiveIndex] = useState(0)

  const carouselItems = testimonials.map((item) => ({
    src: item.avatar,
    alt: item.name,
    title: item.name,
    subtitle: item.location,
  }))

  const activeTestimonial = testimonials[activeIndex]

  return (
    <section
      id="testimonials"
      className="mt-44 px-4 md:px-8 overflow-hidden"
    >

      {/* Heading */}
      <div className="text-center mb-10">

        <Animated delay={0.2}>
          <p className="text-orange-500 font-medium uppercase mb-4">
            LOVED BY FOOD LOVERS
          </p>
        </Animated>

        <Animated delay={0.3}>
          <h2 className="text-4xl md:text-5xl max-w-lg mx-auto text-balance">
            What Our Guests Say
          </h2>
        </Animated>

      </div>

      {/* Circular Carousel */}
      <div className="w-full max-w-6xl mx-auto h-[420px] md:h-[500px]">

        <CircularCarousel
          items={carouselItems}
          preset="orbit"
          intro="rise"
          cardWidth={200}
          aspectRatio={1}
          gap={35}
          autoplay="drift"
          speed={12}
          direction="left"
          draggable={true}
          momentum={0.6}
          snap={true}
          pauseOnHover={true}
          focusOnClick={true}
          captions={true}
          onChange={(index) => setActiveIndex(index)}
          fadeColor="#ECE4DA"
          cornerRadius={18}
        />

      </div>

      {/* Selected Guest Review */}
      {activeTestimonial && (
        <div className="max-w-2xl mx-auto text-center mt-6 px-4">

          <div className="flex justify-center gap-1 mb-5">

            {[...Array(activeTestimonial.rating)].map((_, i) => (
              <StarIcon
                key={i}
                className="size-5 fill-orange-500 text-orange-500"
              />
            ))}

          </div>

          <p className="text-zinc-600 text-base md:text-lg leading-relaxed mb-6">
            "{activeTestimonial.review}"
          </p>

          <h3 className="font-semibold text-lg">
            {activeTestimonial.name}
          </h3>

          <p className="text-zinc-500 text-sm mt-1">
            {activeTestimonial.location}
          </p>

        </div>
      )}

    </section>
  )
}

export default TestimonialSection
