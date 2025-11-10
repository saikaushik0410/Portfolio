import React from "react";

export default function ExperienceSection() {
  return (
    <section className="max-w-5xl mx-auto py-16 px-4">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">💼 Work Experience</h2>
      <div className="border-l-4 border-orange-400 bg-white p-5 rounded-lg shadow-sm">
        <h3 className="font-semibold text-lg">Software Developer</h3>
        <p className="text-orange-600 text-sm">ROS Software Stack Developer – Leap Robots</p>
        <p className="text-slate-500 text-xs mb-3">Hyderabad, India • December 2019 – March 2021</p>
        <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
          <li>Deployed ROS-based navigation systems achieving 95% localization accuracy.</li>
          <li>Integrated LiDAR & vision segmentation pipelines reducing false positives by 30%.</li>
          <li>Developed modular Python nodes improving trajectory tracking speed by 25%.</li>
          <li>Enhanced fusion frameworks decreasing obstacle latency by 20%.</li>
          <li>Scaled pipelines with Kafka & AWS EC2 handling millions of events daily.</li>
        </ul>
      </div>
    </section>
  );
}
