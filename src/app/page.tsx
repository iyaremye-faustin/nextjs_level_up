import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <header className="bg-white shadow">
    <div className="container mx-auto flex justify-between items-center py-4 px-6">
      <h1 className="text-2xl font-bold text-blue-600">MyBrand</h1>
      <nav className="space-x-6 hidden md:flex">
        <a href="#" className="hover:text-blue-600">Home</a>
        <a href="#features" className="hover:text-blue-600">Features</a>
        <a href="#pricing" className="hover:text-blue-600">Pricing</a>
        <a href="#contact" className="hover:text-blue-600">Contact</a>
      </nav>
      <a href="#" className="hidden md:inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Get Started
      </a>
    </div>
  </header>

  <section className="bg-gray-100 py-20">
    <div className="container mx-auto text-center px-6">
      <h2 className="text-4xl md:text-5xl font-bold mb-6">Build Your Next Project Faster</h2>
      <p className="text-lg text-gray-600 mb-8">
        A modern, responsive landing page built with Tailwind CSS.
      </p>
      <a href="#features" className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-700">
        Explore Features
      </a>
    </div>
  </section>


  <section id="features" className="py-20">
    <div className="container mx-auto px-6">
      <h3 className="text-3xl font-bold text-center mb-12">Features</h3>
      <div className="grid md:grid-cols-3 gap-12">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="text-blue-600 text-4xl mb-4">⚡</div>
          <h4 className="text-xl font-semibold mb-2">Fast Performance</h4>
          <p className="text-gray-600">Optimized for speed and efficiency, ensuring smooth user experience.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="text-blue-600 text-4xl mb-4">📱</div>
          <h4 className="text-xl font-semibold mb-2">Responsive Design</h4>
          <p className="text-gray-600">Looks great on all devices, from desktops to smartphones.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <div className="text-blue-600 text-4xl mb-4">🔒</div>
          <h4 className="text-xl font-semibold mb-2">Secure & Reliable</h4>
          <p className="text-gray-600">Built with best practices to ensure safety and reliability.</p>
        </div>
      </div>
    </div>
  </section>


  <section className="bg-blue-600 py-16 text-center text-white">
    <h3 className="text-3xl font-bold mb-4">Ready to get started?</h3>
    <p className="mb-6">Join us today and start building amazing projects.</p>
    <a href="#" className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-200">
      Sign Up Now
    </a>
  </section>

  <footer className="bg-gray-900 text-gray-400 py-6">
    <div className="container mx-auto text-center">
      <p>&copy; 2025 MyBrand. All rights reserved.</p>
    </div>
  </footer>
    </div>
  );
}
