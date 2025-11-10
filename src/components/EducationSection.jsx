import React from "react";

export default function EducationSection() {
  const schools = [
    {
      degree: "Masters of Science, Artificial Intelligence",
      spec: "Data Analytics Specialization",
      school: "Indiana Wesleyan University",
      location: "Marion, Tennessee",
      period: "August 2025 – Present",
      status: "Current",
      color: "border-green-400",
    },
    {
      degree: "Masters of Science, Artificial Intelligence",
      spec: "Machine Learning Specialization",
      school: "University of North Texas",
      location: "Dallas, Texas",
      period: "August 2021 – May 2023",
      status: "Completed",
      color: "border-blue-400",
    },
    {
      degree: "Bachelor of Technology",
      spec: "Electronics and Communication Engineering",
      school: "Marri Laxman Reddy Institute of Technology and Management",
      location: "Hyderabad, India",
      period: "June 2017 – July 2021",
      status: "Completed",
      color: "border-pink-400",
    },
  ];

  return (
    <section className="max-w-5xl mx-auto py-16 px-4">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
        🎓 Education
      </h2>
      <div className="space-y-5">
        {schools.map((s, i) => (
          <div key={i} className={`border-l-4 ${s.color} bg-white p-5 rounded-lg shadow-sm`}>
            <h3 className="font-semibold">{s.degree}</h3>
            <p className="text-indigo-600 text-sm">{s.spec}</p>
            <p className="text-slate-600 text-sm">{s.school}</p>
            <p className="text-slate-500 text-xs mt-1">{s.location} • {s.period}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
