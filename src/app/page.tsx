"use client";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-bold text-blue-600">GlobalVision</h1>
          <ul className="flex space-x-6 font-medium">
            <li><a href="#home" className="hover:text-blue-600">Home</a></li>
            <li><a href="#about" className="hover:text-blue-600">About</a></li>
            <li><a href="#services" className="hover:text-blue-600">Services</a></li>
            <li><a href="#team" className="hover:text-blue-600">Team</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section with One Picture */}
      <section id="home" className="text-center py-20 px-6 bg-blue-600 text-white">
        <img
          src="/global.jpg"
          alt="Global Vision"
          className="mx-auto rounded-lg shadow-lg mb-8 w-3/4"
        />
        <h2 className="text-5xl font-bold mb-4">Welcome to GlobalVision</h2>
        <p className="max-w-3xl mx-auto text-lg">
          A modern business platform designed to connect ideas, people, and
          technology worldwide. We empower brands to grow, innovate, and inspire.
        </p>
        <button className="mt-8 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100">
          Get Started
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">About Us</h3>
        <p className="max-w-4xl mx-auto text-gray-700 text-lg">
          GlobalVision was founded with a mission to bring world-class digital
          solutions to businesses of every scale. Our focus is innovation,
          sustainability, and growth, helping clients achieve global success.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Digital Solutions</h4>
            <p>From websites to apps, we design modern digital solutions.</p>
          </div>
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Global Marketing</h4>
            <p>Expand your reach with our data-driven global strategies.</p>
          </div>
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Innovation Hub</h4>
            <p>Turn bold ideas into powerful solutions for the future.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Our Team</h3>
        <p className="max-w-3xl mx-auto text-gray-700 mb-10">
          Meet the visionaries behind GlobalVision. We are passionate creators,
          innovators, and leaders from across the world.
        </p>
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Sheeza Fatima</h4>
            <p className="text-gray-600">Founder & CEO</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">John Doe</h4>
            <p className="text-gray-600">CTO</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Jane Smith</h4>
            <p className="text-gray-600">Creative Director</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-blue-600 text-white text-center">
        <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
        <form className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded mb-4 text-black"
          ></textarea>
          <button className="w-full bg-white text-blue-600 py-3 font-semibold rounded hover:bg-gray-100">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 GlobalVision. All rights reserved.</p>
      </footer>
    </div>
  );
}
