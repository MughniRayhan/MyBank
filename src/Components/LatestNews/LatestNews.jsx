import React from 'react';

const articles = [
  {
    id:1,
    title: 'New AutoPay Feature Launched',
    summary: 'Our new AutoPay feature lets you schedule recurring payments effortlessly.',
    date: 'May 2025',
  },
  {
    id:2,
    title: 'Mobile App Gets a Fresh Look',
    summary: 'Explore our redesigned mobile banking app with improved navigation.',
    date: 'April 2025',
  },
  {
    id:3,
    title: 'How to Secure Your Digital Wallet',
    summary: 'Tips and tools for keeping your online banking safe and secure.',
    date: 'March 2025',
  },
];

const LatestNews = () => {
  return (
    <section className="py-16 mt-[80px]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">News & Announcements</h2>
        <div className="flex flex-wrap gap-8 justify-center items-center bg-primary py-12 px-5 rounded-2xl" >
          {articles.map((article) => (
            <div key={article.id} 
            className="bg-white mt-4 rounded-xl shadow-xl p-6 hover:shadow-lg transition
             border border-stone-300">
              <h3 className="text-xl font-semibold border-b border-dashed border-gray-400 mb-2 pb-1">{article.title}</h3>
              <p className="text-sm text-gray-500 mb-2">{article.date}</p>
              <p className="text-gray-700 text-sm">{article.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
