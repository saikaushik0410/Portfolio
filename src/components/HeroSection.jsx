import React from "react";
import { MapPin, Phone, Mail, Linkedin, Github } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <div className="flex justify-center mb-3">
          <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
            AI/ML Engineer • Data Scientist
          </span>
        </div>
        <h1 className="text-4xl font-bold mb-3">Sai Kaushik Surampudi</h1>
        <p className="text-lg text-indigo-100 mb-6">
          M.S. in Artificial Intelligence | Specializing in Machine Learning, Generative AI, and Scalable Cloud Pipelines
        </p>
        <div className="flex justify-center gap-3 flex-wrap mb-4 text-sm">
          <span className="flex items-center gap-1"><MapPin size={16}/>Dallas, TX</span>
          <span className="flex items-center gap-1"><Phone size={16}/> (508) 542-5600</span>
          <span className="flex items-center gap-1"><Mail size={16}/> saikaushiksurampudi@yahoo.com</span>
        </div>
        <div className="flex justify-center gap-4">
          <a href="https://linkedin.com" target="_blank" className="bg-white text-indigo-700 font-semibold px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-50">
            <Linkedin size={18}/> LinkedIn
          </a>
          <a href="https://github.com" target="_blank" className="bg-white text-indigo-700 font-semibold px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-50">
            <Github size={18}/> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
