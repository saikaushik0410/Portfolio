import React from "react";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Travelscrap – AI Powered Travel Scrapbook App",
      tags: ["React Native", "Python", "OpenAI API", "Firebase"],
      details: [
        "Generated personalized itineraries improving planning efficiency by 40%.",
        "Implemented RAG NLP workflows for contextual summarization.",
        "Reduced MVP delivery time by 30%."
      ],
      color: "border-green-500"
    },
    {
      title: "AGRIBOT – Autonomous Robot for Agriculture",
      tags: ["ROS", "Python", "SLAM", "GPS", "Multispectral Imaging"],
      details: [
        "Developed AI-driven robotic solution using ROS & SLAM.",
        "Built imaging pipelines for crop health monitoring.",
        "Increased crop anomaly detection accuracy by 25%."
      ],
      color: "border-green-500"
    }
  ];

  return (
    <section className="max-w-5xl mx-auto py-16 px-4">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">🚀 Featured Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div key={i} className={`border-l-4 ${p.color} bg-white p-5 rounded-lg shadow-sm`}>
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <div className="flex flex-wrap gap-2 my-2">
              {p.tags.map((t) => (
                <span key={t} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-md">{t}</span>
              ))}
            </div>
            <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
              {p.details.map((d, j) => <li key={j}>{d}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
