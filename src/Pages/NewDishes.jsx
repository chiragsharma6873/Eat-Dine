
import React, { useState } from 'react'
import { ArrowUpRight, ShoppingBag, Utensils } from 'lucide-react'
import { Link } from 'react-router-dom'

const dishes = [
  {
    id: 1,
    name: 'Creamy Alfredo Pasta',
    category: 'Main Course',
    price: 349,
    description: 'Rich and creamy white sauce pasta with herbs and parmesan.',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=800',
    tag: 'Bestseller',
  },
  {
    id: 2,
    name: 'Classic Margherita Pizza',
    category: 'Main Course',
    price: 299,
    description: 'Fresh mozzarella, tomato sauce and aromatic basil.',
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800',
    tag: 'Popular',
  },
  {
    id: 3,
    name: 'Garden Fresh Salad',
    category: 'Starters',
    price: 229,
    description: 'Fresh greens, cherry tomatoes and our house dressing.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800',
    tag: 'Healthy',
  },
  {
    id: 4,
    name: 'Crispy French Fries',
    category: 'Starters',
    price: 149,
    description: 'Golden crispy fries served with a special dipping sauce.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800',
    tag: 'Favourite',
  },
  {
    id: 5,
    name: 'Chocolate Dessert',
    category: 'Desserts',
    price: 199,
    description: 'A delicious chocolate treat for your sweet cravings.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800',
    tag: 'Sweet Pick',
  },
  {
    id: 6,
    name: 'Fresh Berry Pancakes',
    category: 'Desserts',
    price: 249,
    description: 'Fluffy pancakes topped with fresh berries and syrup.',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=800',
    tag: 'Special',
  },
  {
    id: 7,
    name: 'Fresh Fruit Smoothie',
    category: 'Drinks',
    price: 179,
    description: 'A refreshing blend of seasonal fruits.',
    image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=800',
    tag: 'Refreshing',
  },
  {
    id: 8,
    name: 'Cold Coffee',
    category: 'Drinks',
    price: 159,
    description: 'Chilled creamy coffee topped with a smooth foam.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800',
    tag: 'Popular',
  },
]

const categories = [
  'All',
  'Starters',
  'Main Course',
  'Desserts',
  'Drinks',
]

const Dishes = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredDishes =
    activeCategory === 'All'
      ? dishes
      : dishes.filter((dish) => dish.category === activeCategory)

  return (
    <main className="bg-[#ECE4DA] text-[#1D1708] min-h-screen">

      {/* HERO SECTION */}
      <section className="relative px-6 md:px-16 lg:px-24 pt-28 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12">

          <div>
            <p className="text-[#F36B08] uppercase tracking-[5px] text-sm font-semibold mb-5">
              Our Delicious Menu
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.08] mb-7">
              GOOD FOOD.
              <br />
              <span className="text-[#F36B08]">GOOD MOOD.</span>
            </h1>

            <p className="text-[#615B15] text-lg leading-8 max-w-lg mb-9">
              Discover delicious flavours, freshly prepared ingredients,
              and unforgettable dishes made to bring people together.
            </p>

            <a
              href="#menu"
              className="inline-flex items-center gap-3 bg-[#F36B08] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#1D1708] transition duration-300"
            >
              Explore Our Menu
              <ArrowUpRight size={20} />
            </a>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[#E7CFA9] rounded-[40px] rotate-3" />
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1000"
              alt="Delicious restaurant food"
              className="relative w-full h-[350px] md:h-[480px] object-cover rounded-[35px]"
            />
            <div className="absolute bottom-6 left-6 bg-[#ECE4DA] px-6 py-4 rounded-2xl">
              <p className="text-sm text-[#615B15]">Made with love</p>
              <p className="font-bold text-xl">Fresh & Delicious</p>
            </div>
          </div>

        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="px-6 md:px-16 lg:px-24 py-20">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-14">
            <p className="text-[#F36B08] uppercase tracking-[5px] text-sm font-semibold mb-4">
              Taste The Difference
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mb-5">
              Explore Our <span className="text-[#F36B08]">Dishes</span>
            </h2>

            <p className="text-[#615B15] max-w-xl mx-auto leading-7">
              From delightful starters to irresistible desserts,
              discover something special for every craving.
            </p>
          </div>

          {/* CATEGORY FILTER */}
          <div className="flex flex-wrap justify-center gap-3 mb-14">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition duration-300 ${
                  activeCategory === category
                    ? 'bg-[#F36B08] text-white'
                    : 'bg-[#E7CFA9] text-[#1D1708] hover:bg-[#F36B08] hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* DISH CARDS */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                className="group bg-[#E7CFA9] rounded-[25px] overflow-hidden hover:-translate-y-2 transition duration-500"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />

                  <span className="absolute top-4 left-4 bg-[#F36B08] text-white text-xs font-semibold px-4 py-2 rounded-full">
                    {dish.tag}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs uppercase tracking-widest text-[#615B15] mb-2">
                    {dish.category}
                  </p>

                  <h3 className="text-xl font-bold mb-3">
                    {dish.name}
                  </h3>

                  <p className="text-sm text-[#615B15] leading-6 min-h-[72px]">
                    {dish.description}
                  </p>

                  <div className="flex justify-between items-center mt-5 pt-4 border-t border-[#A99165]/40">
                    <span className="text-2xl font-bold text-[#F36B08]">
                      ₹{dish.price}
                    </span>

                    <span className="text-[#1D1708] flex items-center gap-2 text-sm font-semibold">
                      <Utensils size={17} />
                      Freshly Made
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredDishes.length === 0 && (
            <p className="text-center py-10">No dishes found.</p>
          )}

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="px-6 md:px-16 lg:px-24 pb-24">
        <div className="max-w-7xl mx-auto bg-[#1D1708] rounded-[35px] px-8 py-16 md:p-20 text-center text-[#ECE4DA]">

          <ShoppingBag className="mx-auto text-[#F36B08] mb-6" size={42} />

          <p className="text-[#F36B08] uppercase tracking-[5px] text-sm mb-5">
            Your Table Is Waiting
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            GOOD FOOD IS
            <br />
            <span className="text-[#F36B08]">ALWAYS A GOOD IDEA.</span>
          </h2>

          <p className="text-[#ECE4DA]/70 max-w-xl mx-auto mb-9 leading-7">
            Bring your friends and family and enjoy a memorable
            dining experience at EAT & DINE.
          </p>

          <Link
            to="/contact"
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

export default Dishes
