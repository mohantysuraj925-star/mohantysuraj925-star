import React, { useState } from 'react';

const config = {
  home: { bg: 'bg-emerald-950', border: 'border-emerald-700', text: 'text-emerald-400', accent: 'bg-emerald-600' },
  about: { bg: 'bg-orange-950', border: 'border-orange-700', text: 'text-orange-400', accent: 'bg-orange-600' },
  contact: { bg: 'bg-blue-950', border: 'border-blue-700', text: 'text-blue-400', accent: 'bg-blue-600' }
};

export default function App() {
  const [page, setPage] = useState('home');
  const [rating, setRating] = useState(0);
  const c = config[page];

  return (
    <div className={`min-h-screen ${c.bg} text-white p-4 md:p-10 transition-colors duration-500`}>
      <nav className={`max-w-4xl mx-auto bg-black/30 border ${c.border} p-4 rounded-2xl flex justify-between items-center mb-10`}>
        <h1 className="text-xl font-bold px-4">Suraj Kumar Mohanty</h1>
        <div className="space-x-2">
          {['home', 'about', 'contact'].map((item) => (
            <button key={item} onClick={() => setPage(item)} className={`px-4 py-2 rounded-lg capitalize ${page === item ? c.accent : 'hover:bg-white/10'}`}>
              {item}
            </button>
          ))}
        </div>
      </nav>

      <main className={`max-w-4xl mx-auto bg-black/40 border ${c.border} p-8 md:p-12 rounded-3xl min-h-[500px]`}>
        {page === 'home' && (
          <div className="flex flex-col md:flex-row items-center gap-10">
            <img src="/profile.jpg" className="w-64 h-64 rounded-full border-4 border-white object-cover shadow-2xl"/>
            <div>
              <h2 className="text-4xl font-extrabold mb-2">Hello, I'm Suraj Kumar Mohanty</h2>
              <p className={`text-2xl font-semibold ${c.text}`}>Full Stack Python Developer</p>
            </div>
          </div>
        )}

        {page === 'about' && (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold border-b border-slate-700 pb-4">Professional Arsenal</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800 p-6 rounded-2xl">
                <h3 className="font-bold text-cyan-400">Education</h3>
                <p>Diploma in CSE | GIET, Bhubaneswar (Pursuing)</p>
                <p className="mt-2 text-sm text-slate-400">10th: Saraswati Shishu Vidya Mandir, Khatiguda</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-2xl">
                <h3 className="font-bold text-orange-400">Professional Experience</h3>
                <p>Python Full Stack Intern | Qlith Innovation (Ongoing)</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-2xl">
                <h3 className="font-bold text-purple-400">Tech Stack</h3>
                <p>Python, React, HTML, CSS, Git, VS Code</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-2xl">
                <h3 className="font-bold text-red-400">Cybersecurity</h3>
                <p>Ethical Hacking, Vulnerability Assessment, Penetration Testing</p>
              </div>
            </div>
          </div>
        )}

        {page === 'contact' && (
          <div className="text-center py-10">
            <h2 className="text-3xl font-bold mb-8">Feedback & Contact</h2>
            <div className="flex justify-center gap-2 mb-8 text-4xl">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} onClick={() => setRating(s)} className={s <= rating ? "text-yellow-400" : "text-gray-600"}>★</button>
              ))}
            </div>
            <div className="flex flex-col gap-4 max-w-sm mx-auto">
              <a href="mailto:mohantysuraj925@gmail.com" className={`p-4 rounded-xl ${c.accent} font-bold`}>Email: mohantysuraj925@gmail.com</a>
              <a href="https://github.com/mohantysuraj925-star" target="_blank" className="p-4 rounded-xl bg-slate-800 border border-slate-700">GitHub Profile</a>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
