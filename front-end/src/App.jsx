// Imports MUST be at the top

/*import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/")
      .then(res => setMessage(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Frontend + Backend Connected</h1>
      <p>{message}</p>
    </div>
  );
}

// Only one default export allowed
export default App;
*/

export default function BookABreak() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">Book-a-break</h1>
        <ul className="flex space-x-6 text-gray-700 font-medium">
          <li><a href="#promises" className="hover:text-indigo-500">Our Promises</a></li>
          <li><a href="#services" className="hover:text-indigo-500">Services</a></li>
          <li><a href="#pricing" className="hover:text-indigo-500">Pricing</a></li>
        </ul>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:bg-indigo-700 transition">Book Now</button>
      </nav>

      {/* Hero Section */}
      <header className="text-center py-16 bg-indigo-50">
        <img
          src="https://source.unsplash.com/1200x500/?hotel,resort"
          alt="Relaxing vacation"
          className="w-full h-80 object-cover rounded-2xl shadow mb-6"
        />
        <h2 className="text-4xl font-bold text-indigo-600">Celebrate your.life</h2>
        <p className="mt-3 text-lg text-gray-600">Find the perfect stay with us today.</p>
        <div className="mt-6 space-x-4">
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl shadow hover:bg-indigo-700 transition">View Hotels</button>
          <button className="bg-white border border-indigo-600 text-indigo-600 px-6 py-3 rounded-2xl shadow hover:bg-indigo-50 transition">Learn More</button>
        </div>
      </header>

      {/* Promises Section */}
      <section id="promises" className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl p-8 mt-12">
        <h2 className="text-2xl font-semibold mb-6 text-indigo-500">Our 3 promises</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div id="services">
            <img
              src="https://source.unsplash.com/600x400/?breakfast,hotel"
              alt="Hotel breakfast"
              className="w-full h-48 object-cover rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Services to celebrate!</h3>
            <p className="text-gray-600">
              All stays include breakfast, late check-out (12.00pm), parking space, wifi, airco
              and a cancellation policy.
            </p>
            <p className="text-gray-600 mt-2">
              All hotels comply with our high customer service standards.
            </p>
          </div>

          <div id="pricing">
            <img
              src="https://source.unsplash.com/600x400/?travel,pricing"
              alt="Fair pricing"
              className="w-full h-48 object-cover rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Fair pricing</h3>
            <p className="text-gray-600">
              We use transparent pricing & fees. Try our calculator to find out more.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 mt-16 py-6 border-t">
        <p>© {new Date().getFullYear()} Book-a-break. All rights reserved.</p>
      </footer>
    </div>
  );
}
