// OrganizationGrid.jsx
import React from 'react';
import { FaBolt, FaWater, FaBuilding } from 'react-icons/fa';

const organizations = [
  { name: 'DESCO', icon: <FaBolt className="text-yellow-500 text-4xl" /> },
  { name: 'NESCO', icon: <FaBolt className="text-blue-500 text-4xl" /> },
  { name: 'WASA', icon: <FaWater className="text-teal-500 text-4xl" /> },
  { name: 'TITAS Gas', icon: <FaBuilding className="text-gray-600 text-4xl" /> },
  { name: 'DPDC', icon: <FaBolt className="text-red-500 text-4xl" /> },
];

const Organizations = () => {
  return (
    <section className="py-10 mt-[80px] bg-base-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Pay Bills to Trusted Partners</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 ">
          {organizations.map((org, index) => (
            <div
              key={index}
              className="bg-gradient-to-r from-blue-50 from to-white/0 shadow-md rounded-xl p-4 flex flex-col items-center justify-center hover:shadow-lg transition"
            >
              {org.icon}
              <p className="mt-2 font-semibold text-gray-700">{org.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Organizations;
