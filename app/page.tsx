'use client'

import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-amber-600">SweetDelights</div>
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-amber-900 hover:text-amber-600 transition">HOME</Link>
              <Link href="/#" className="text-amber-900 hover:text-amber-600 transition">PRODUCTS</Link>
              <Link href="/#" className="text-amber-900 hover:text-amber-600 transition">ABOUT</Link>
              <Link href="/#" className="text-amber-900 hover:text-amber-600 transition">CONTACT</Link>
            </div>
            <div>
              <Link 
                href="/sign-in" 
                className="px-4 py-2 text-sm font-medium text-white bg-amber-600 rounded-md hover:bg-amber-700 transition"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-amber-600 py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Delicious Handcrafted Treats
          </h1>
          <p className="text-xl text-amber-100 mb-8">
            Freshly baked cakes, pastries, and cookies made with premium ingredients
          </p>
          <Link 
            href="/#" 
            className="px-6 py-3 bg-white text-amber-700 rounded-full font-medium hover:bg-amber-100 transition"
          >
            Explore Our Menu
          </Link>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-wave-pattern bg-repeat-x"></div>
      </div>

      {/* Featured Products */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-amber-900 mb-12">
          Our Most Popular Treats
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Product Card 1 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1605807646983-377bc5a76493?q=80&w=3124&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Rich chocolate cake with smooth ganache frosting and chocolate shavings on top" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-amber-800 mb-2">
                Classic Chocolate Cake
              </h3>
              <p className="text-gray-600 mb-4">
                Rich, moist chocolate cake with smooth ganache frosting
              </p>
              <div className="flex justify-between items-center">
                <span className="text-amber-600 font-bold">$24.99</span>
                <button className="text-sm px-4 py-2 bg-amber-100 text-amber-700 rounded-full hover:bg-amber-200 transition">
                  Order Now
                </button>
              </div>
            </div>
          </div>

          {/* Product Card 2 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <div className="h-48 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1729875749326-6e065ea9a544?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Colorful French macarons arranged in a display box - pink, green, yellow, purple, and chocolate varieties" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-amber-800 mb-2">
                Assorted Macarons
              </h3>
              <p className="text-gray-600 mb-4">
                Delicate French macarons in six delightful flavors
              </p>
              <div className="flex justify-between items-center">
                <span className="text-amber-600 font-bold">$18.99</span>
                <button className="text-sm px-4 py-2 bg-amber-100 text-amber-700 rounded-full hover:bg-amber-200 transition">
                  Order Now
                </button>
              </div>
            </div>
          </div>

          {/* Product Card 3 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition">
            <div className="h-48 overflow-hidden">
              <img src="https://images.pexels.com/photos/5846040/pexels-photo-5846040.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Freshly baked chocolate chip cookies with chunks of chocolate and a gooey center" className="w-full h-full object-cover" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-amber-800 mb-2">
                Artisan Cookies
              </h3>
              <p className="text-gray-600 mb-4">
                Freshly baked cookies with premium chocolate chunks
              </p>
              <div className="flex justify-between items-center">
                <span className="text-amber-600 font-bold">$12.99</span>
                <button className="text-sm px-4 py-2 bg-amber-100 text-amber-700 rounded-full hover:bg-amber-200 transition">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* More Products Section */}
      <div className="container mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Additional Product 1 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
            <div className="h-40 overflow-hidden">
              <img src="https://images.pexels.com/photos/3752076/pexels-photo-3752076.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Strawberry shortcake with fresh strawberries and whipped cream" className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-amber-800 mb-1">Strawberry Shortcake</h3>
              <p className="text-amber-600 font-bold text-sm">$22.99</p>
            </div>
          </div>
          
          {/* Additional Product 2 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
            <div className="h-40 overflow-hidden">
              <img src="https://images.pexels.com/photos/27203525/pexels-photo-27203525/free-photo-of-turkish-tea-and-cakes-on-table.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Assorted fruit tarts with berries, kiwi, and custard filling" className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-amber-800 mb-1">Fruit Tarts</h3>
              <p className="text-amber-600 font-bold text-sm">$16.99</p>
            </div>
          </div>
          
          {/* Additional Product 3 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
            <div className="h-40 overflow-hidden">
              <img src="https://images.unsplash.com/photo-1645995575875-ea6511c9d127?q=80&w=3115&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Cinnamon rolls with cream cheese frosting" className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-amber-800 mb-1">Cinnamon Rolls</h3>
              <p className="text-amber-600 font-bold text-sm">$14.99</p>
            </div>
          </div>
          
          {/* Additional Product 4 */}
          <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition">
            <div className="h-40 overflow-hidden">
              <img src="https://plus.unsplash.com/premium_photo-1663839412123-44da7b5f481f?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Vanilla cupcakes with colorful sprinkles and buttercream frosting" className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-amber-800 mb-1">Vanilla Cupcakes</h3>
              <p className="text-amber-600 font-bold text-sm">$3.99 each</p>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-amber-100 py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <div className="rounded-lg overflow-hidden h-64 md:h-96">
                <img src="https://images.pexels.com/photos/3983579/pexels-photo-3983579.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Baker decorating a cake in a professional bakery kitchen" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="md:w-1/2 md:pl-12">
              <h2 className="text-3xl font-bold text-amber-900 mb-4">Our Story</h2>
              <p className="text-gray-700 mb-6">
                Founded in 2015, SweetDelights started as a small family bakery with a passion for creating 
                delicious treats using traditional recipes and modern techniques. Today, we continue to 
                bake everything fresh each morning using only the finest ingredients.
              </p>
              <p className="text-gray-700 mb-6">
                Our dedicated team of expert bakers puts love and care into every creation, ensuring 
                that each bite brings joy and satisfaction to our customers.
              </p>
              <Link 
                href="/#" 
                className="inline-block px-6 py-3 bg-amber-600 text-white rounded-full font-medium hover:bg-amber-700 transition"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-amber-900 mb-8">
          A Taste of Our Creations
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="overflow-hidden rounded-lg h-40 md:h-64">
            <img src="https://images.pexels.com/photos/1702373/pexels-photo-1702373.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Tiered wedding cake with white frosting and floral decorations" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-lg h-40 md:h-64">
            <img src="https://images.pexels.com/photos/2373520/pexels-photo-2373520.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Chocolate eclairs with glossy chocolate ganache" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-lg h-40 md:h-64">
            <img src="https://images.pexels.com/photos/9147796/pexels-photo-9147796.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Colorful cake pops in various flavors" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-lg h-40 md:h-64">
            <img src="https://images.pexels.com/photos/8478181/pexels-photo-8478181.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Freshly baked croissants with butter" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-lg h-40 md:h-64">
            <img src="https://images.pexels.com/photos/3791088/pexels-photo-3791088.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Cheesecake with fresh berries on top" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-lg h-40 md:h-64">
            <img src="https://images.pexels.com/photos/2291610/pexels-photo-2291610.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Chocolate brownies with walnuts" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-lg h-40 md:h-64">
            <img src="https://images.pexels.com/photos/11803470/pexels-photo-11803470.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Red velvet cupcakes with cream cheese frosting" className="w-full h-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-lg h-40 md:h-64">
            <img src="https://images.pexels.com/photos/1854652/pexels-photo-1854652.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Pastry chef decorating a specialty cake" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-amber-900 mb-12">
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Testimonial 1 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full overflow-hidden mr-4">
                <img src="https://images.pexels.com/photos/8530872/pexels-photo-8530872.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Customer portrait" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-800">Sarah Johnson</h4>
                <div className="flex text-amber-500">
                  <span>★★★★★</span>
                </div>
              </div>
            </div>
            <p className="text-gray-600">
              "The birthday cake I ordered exceeded all my expectations! Not only was it beautiful, 
              but it tasted amazing. Everyone at the party loved it!"
            </p>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full overflow-hidden mr-4">
                <img src="https://images.pexels.com/photos/3818981/pexels-photo-3818981.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Customer portrait" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-800">Michael Brown</h4>
                <div className="flex text-amber-500">
                  <span>★★★★★</span>
                </div>
              </div>
            </div>
            <p className="text-gray-600">
              "These are the best cookies I've ever had! Perfectly baked with just the right amount of 
              chewiness. I'm a customer for life now."
            </p>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <div className="h-12 w-12 rounded-full overflow-hidden mr-4">
                <img src="https://images.pexels.com/photos/5917491/pexels-photo-5917491.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Customer portrait" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-semibold text-amber-800">Emily Williams</h4>
                <div className="flex text-amber-500">
                  <span>★★★★★</span>
                </div>
              </div>
            </div>
            <p className="text-gray-600">
              "I ordered pastries for a corporate event and they were a huge hit! Fresh, delicious, 
              and beautifully presented. Will definitely order again."
            </p>
          </div>
        </div>
      </div>

      {/* Newsletter / CTA */}
      <div className="bg-amber-600 py-12">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Join Our Sweet Community</h2>
          <p className="text-amber-100 mb-6">
            Subscribe to our newsletter for exclusive offers, recipes, and updates
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow px-4 py-3 rounded-l-md focus:outline-none"
            />
            <button className="bg-amber-800 text-white px-6 py-3 rounded-r-md font-medium hover:bg-amber-900 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-amber-900 text-amber-200 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">SweetDelights</h3>
              <p className="mb-4">
                Crafting delicious moments with every bite.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-white transition">FB</a>
                <a href="#" className="hover:text-white transition">IG</a>
                <a href="#" className="hover:text-white transition">TW</a>
                <a href="#" className="hover:text-white transition">YT</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2">
                <li><Link href="/#" className="hover:text-white transition">All Products</Link></li>
                <li><Link href="/#" className="hover:text-white transition">Cakes</Link></li>
                <li><Link href="/#" className="hover:text-white transition">Pastries</Link></li>
                <li><Link href="/#" className="hover:text-white transition">Cookies</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/#" className="hover:text-white transition">About Us</Link></li>
                <li><Link href="/#" className="hover:text-white transition">Blog</Link></li>
                <li><Link href="/#" className="hover:text-white transition">Careers</Link></li>
                <li><Link href="/#" className="hover:text-white transition">Contact</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <address className="not-italic">
                <p>123 Baker Street</p>
                <p>Sweetville, CA 90210</p>
                <p className="mt-2">Phone: (555) 123-4567</p>
                <p>Email: hello@sweetdelights.com</p>
              </address>
            </div>
          </div>
          <div className="border-t border-amber-800 mt-8 pt-8 text-center">
            <p>© 2025 SweetDelights Bakery. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}