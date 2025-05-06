// FAQSection.jsx
import React from 'react';

const faqs = [
  {
    question: 'How do I pay my DESCO bill online?',
    answer: 'Log in to your account, go to Bill Payment, select DESCO, and follow the instructions.',
  },
  {
    question: 'Is my banking information secure?',
    answer: 'Yes, we use industry-standard encryption and security measures to protect your data.',
  },
  {
    question: 'Can I schedule future payments?',
    answer: 'Absolutely! Use our AutoPay feature to set up recurring transactions.',
  },
];

const FaqBlog = () => {
  return (
    <section className="py-16 bg-white mt-[80px]">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="collapse collapse-arrow bg-gray-100 p-6 rounded-xl shadow">
                 <input type="radio" name="my-accordion-2" defaultChecked />
              <h3 className="collapse-title font-semibold text-base mb-2">{faq.question}</h3>
              <p className="collapse-content text-gray-700 text-sm">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqBlog;
