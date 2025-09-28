"use client";
import { ArrowRight } from "lucide-react";

export default function GetInTouch() {
  return (
    <section className="w-full flex justify-center px-4 py-12">
      <div className="w-full max-w-5xl bg-blue-600 text-white rounded-2xl p-10 text-center">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Get In Touch</h2>

        {/* Description */}
        <p className="text-sm md:text-base max-w-2xl mx-auto mb-6">
          Contact us now to enquire our plumbing services, whether you have a
          commercial project that requires support, or a domestic plumbing task
          that needs the attention of a trusted professional.
        </p>

        {/* Button */}
        <button className="inline-flex items-center gap-2 bg-white text-blue-600 font-medium text-sm md:text-base px-5 py-2 rounded-lg shadow hover:bg-gray-100 transition">
          Book a Professional Plumber
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
