// BankingFeatures.jsx
import React from 'react';
import { FaFileInvoice, FaUniversity, FaSyncAlt, FaChartLine } from 'react-icons/fa';

const features = [
  {
    id: 1,
    title: 'One-Stop Bill Payment Hub',
    description: 'Easily pay electricity, water, gas, internet, and more from a single dashboard.',
    icon: <FaFileInvoice className="text-blue-600 text-4xl mb-4" />,
  },
  {
    id: 2,
    title: 'Your Finances at a Glance',
    description: 'View your current balance, recent activity, and linked accounts in one place.',
    icon: <FaUniversity className="text-green-600 text-4xl mb-4" />,
  },
  {
    id: 3,
    title: 'Set It and Forget It',
    description: 'Schedule recurring transfers or bill payments securely and effortlessly.',
    icon: <FaSyncAlt className="text-purple-600 text-4xl mb-4" />,
  },
  {
    id: 4,
    title: 'Full Billing History & Reports',
    description: 'Download past transactions, get monthly summaries, and stay organized.',
    icon: <FaChartLine className="text-yellow-600 text-4xl mb-4" />,
  },
];

const BankingFeatures = () => {
  return (
    <section className="py-12 bg-base-200 mt-[80px]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Banking & Billing Management</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div key={feature.id} className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
              {feature.icon}
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-accent text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BankingFeatures;
