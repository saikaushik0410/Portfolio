import React from "react";

export default function SkillsSection() {
  const categories = {
    "Programming": ["Python", "SQL", "C++", "Java", "Go", "React Native"],
    "AI & ML": ["PyTorch", "TensorFlow", "Scikit-learn", "Hugging Face", "LLMs", "Generative AI", "RAG Pipelines"],
    "Data Engineering": ["Apache Spark", "Airflow", "Kafka", "Snowflake", "ETL/ELT"],
    "Cloud & DevOps": ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "MLflow"],
    "Visualization": ["Power BI", "Tableau", "OpenCV", "D3.js"],
    "Specialized": ["SLAM", "Computer Vision", "Sensor Fusion", "3D Imaging"]
  };

  return (
    <section className="max-w-5xl mx-auto py-16 px-4">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">💻 Technical Skills</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(categories).map(([category, skills]) => (
          <div key={category} className="bg-white rounded-xl p-5 shadow-sm">
            <h3 className="font-semibold text-slate-800 mb-2">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s} className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
