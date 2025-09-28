"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    question: "Do plumbers deal with heating?",
    answer:
      "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
  },
  {
    question: "Do you charge a call out fee?",
    answer:
      "Yes, depending on location and time. Please contact us for details.",
  },
  {
    question: "How quickly can your company send out an engineer?",
    answer: "In most cases, we can send an engineer within 24 hours.",
  },
  {
    question: "What should I do if I get a water leak?",
    answer:
      "Turn off the main water supply immediately and call us for assistance.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-3xl mx-auto py-12 px-4">
      <h2 className="text-center text-2xl font-bold text-gray-900 mb-8">
        Frequently asked questions
      </h2>

      <div className="space-y-2">
        {faqData.map((faq, index) => (
          <div key={index} className="border-b">
            <button
              onClick={() => toggleFAQ(index)}
              className={`w-full flex justify-between items-center py-4 text-left text-lg font-medium `}
            >
              {faq.question}
              {openIndex === index ? (
                <ChevronUp className="h-5 w-5 text-gray-500" />
              ) : (
                <ChevronDown className="h-5 w-5 text-gray-500" />
              )}
            </button>

            {openIndex === index && (
              <p className="text-gray-600 pb-4">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
