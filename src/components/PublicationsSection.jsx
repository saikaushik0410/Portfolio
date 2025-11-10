import React from "react";

export default function PublicationsSection() {
  return (
    <section className="max-w-5xl mx-auto py-16 px-4">
      <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">📚 Publications</h2>
      <div className="border-l-4 border-red-400 bg-white p-5 rounded-lg shadow-sm">
        <h3 className="font-semibold text-lg">Word Level LSTM and Recurrent Neural Network for Automatic Text Generation</h3>
        <p className="text-slate-600 text-sm mt-1">
          H.V.K.S. Buddana, S. S. Kaushik, P. Manogna, S. K. P. S. — 2021 International Conference on Computer Communication and Informatics (ICCCI), Coimbatore, India
        </p>
        <a href="https://ieeexplore.ieee.org" className="text-blue-600 text-sm font-medium mt-2 inline-block">View on IEEE →</a>
      </div>
    </section>
  );
}
