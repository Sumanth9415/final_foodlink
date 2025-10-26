import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="mx-auto py-8 max-w-6xl px-4">
      <section className="relative bg-white rounded-lg shadow-md overflow-hidden">
        {/* Hero image - place the provided image at public/hero.jpg so this loads as /hero.jpg */}
        <div className="sm:flex sm:items-center">
          <div className="sm:w-1/2 p-8">
            <h1 className="text-4xl font-extrabold text-green-700">FoodLink</h1>
            <p className="mt-4 text-lg text-gray-700">Connect surplus food with people and organisations that need it — reduce waste, feed communities.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/register" className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700">Get Started</Link>
              <Link to="/community" className="px-6 py-2 border border-green-600 text-green-600 rounded hover:bg-green-50">Explore Community</Link>
            </div>
          </div>
          <div className="sm:w-1/2 h-64 sm:h-96 md:h-[32rem]">
            {/* When you place the image file at client/public/hero.jpg it will be served at /hero.jpg */}
            <img
              src="/hero.jpg"
              alt="Volunteers serving food"
              className="w-full h-full object-cover sm:rounded-r-lg"
              onError={(e) => {
                // Fallback to a hosted Unsplash image if local hero.jpg is missing
                // remove onError to avoid infinite loop if the fallback fails
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://images.unsplash.com/photo-1542736667-069246bdbc76?auto=format&fit=crop&w=1200&q=80';
                console.warn('Failed to load /hero.jpg — using fallback image');
              }}
            />
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-green-700">For Donors</h3>
          <p className="mt-2 text-gray-600">Quickly list surplus food and choose pickup or drop-off options. Help reduce waste and support local causes.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-green-700">For NGOs</h3>
          <p className="mt-2 text-gray-600">Receive, coordinate and manage donations. Keep track of inventory and volunteers in one place.</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold text-green-700">For Volunteers</h3>
          <p className="mt-2 text-gray-600">Sign up for pickups and deliveries, view real-time tracking and earn recognition for your help.</p>
        </div>
      </section>

      <section className="mt-8 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800">How it works</h2>
        <ol className="mt-4 list-decimal list-inside text-gray-700">
          <li>Donors create a donation listing with details and availability.</li>
          <li>NGOs or volunteers claim the donation and arrange pickup/delivery.</li>
          <li>Volunteers coordinate and mark completion; everyone sees updates in the community.</li>
        </ol>
      </section>

      <footer className="mt-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} FoodLink — Built to reduce food waste and support communities.
      </footer>
    </div>
  );
};

export default HomePage;
