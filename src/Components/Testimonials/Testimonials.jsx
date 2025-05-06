import React from 'react';
import { FaQuoteRight } from "react-icons/fa";

const testimonials = [
  {
    name: 'Rahim Uddin',
    img:"https://img.icons8.com/?size=100&id=23240&format=png&color=000000",
    feedback: 'The mobile banking experience is seamless! Paying my utility bills has never been easier.',
  },
  {
    name: 'Farhana Islam',
    img:"https://img.icons8.com/?size=100&id=23237&format=png&color=000000",
    feedback: 'Excellent customer service and a very secure platform. Highly recommended!',
  },
  {
    name: 'Tanvir Hasan',
    img:"https://img.icons8.com/?size=100&id=23241&format=png&color=000000",
    feedback: 'I love how everything from savings to transactions is accessible in one app.',
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 bg-base-200 mt-[60px]">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">What Our Customers Say</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-lg transition  pb-8"
            >
                <FaQuoteRight className='text-gray-500'/>
                <img src={t.img} alt="" className='w-[60px] mx-auto'/>
                <h4 className="mt-1 font-semibold text-green-700 pb-3 border-b border-stone-300">{t.name}</h4>
              <p className="text-secondary italic text-sm mt-5 ">"{t.feedback}"</p>
              
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
