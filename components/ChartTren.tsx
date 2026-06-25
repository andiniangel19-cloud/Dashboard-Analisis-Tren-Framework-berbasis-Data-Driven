'use client';
import { useState, useEffect } from 'react';
import { frameworkRepos } from '@/data/tren';

export function ChartTren() {
  const [data, setData] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState('popularitas');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const results = await Promise.all(frameworkRepos.map(async (f) => {
          const res = await fetch(`https://api.github.com/repos/${f.repo}`);
          const repo = await res.json();
          const sentiment = repo.open_issues_count > 100 ? '⚠️ Dikit Buggy' : '✨ Super Stabil';
          return { name: f.name, repoPath: f.repo, stars: repo.stargazers_count || 0, sentiment: sentiment };
        }));
        setData(results);
      } catch (e) { console.error(e); } finally { setLoading(false); }
    }
    fetchData();
  }, []);

  if (loading) return <div className="p-8 text-center text-purple-400 font-bold animate-pulse">Loading data manis... 🍬</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 font-sans">
      {/* Sidebar Lucu */}
      <div className="space-y-4">
        <h2 className="text-[10px] font-black text-purple-300 uppercase tracking-widest px-2">Menu Gemes</h2>
        {['popularitas', 'sentimen', 'rekomendasi'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)} 
            className={`w-full text-left p-4 rounded-3xl font-black transition-all duration-300 border-2 ${activeTab === tab ? 'bg-gradient-to-r from-purple-300 to-pink-300 text-white border-white shadow-lg -rotate-1' : 'bg-white text-purple-400 border-purple-100 hover:bg-purple-50'}`}
          >
            {tab === 'popularitas' ? '📊 Bintangnya!' : tab === 'sentimen' ? '🌸 Kabar Repo' : '💡 Juara Umum'}
          </button>
        ))}
      </div>

      {/* Konten Utama */}
      <div className="lg:col-span-3 bg-white p-8 rounded-[3rem] border-4 border-dashed border-pink-200 shadow-2xl shadow-pink-100 min-h-[400px]">
        {activeTab === 'popularitas' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.map(item => (
              <div key={item.name} className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-[2rem] border-2 border-orange-100 transform hover:scale-105 transition">
                <h3 className="font-black text-orange-600 text-lg">{item.name}</h3>
                <p className="text-sm text-orange-400 font-bold mb-4">{item.stars.toLocaleString()} Stars ⭐</p>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'sentimen' && (
          <div className="space-y-4">
            {data.map(item => (
              <div key={item.name} className="flex justify-between items-center p-5 bg-purple-50 rounded-full border-2 border-purple-100">
                <span className="font-black text-purple-700 pl-4">{item.name}</span>
                <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase ${item.sentiment === '✨ Super Stabil' ? 'bg-white text-green-500' : 'bg-white text-pink-500'}`}>
                  {item.sentiment}
                </span>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'rekomendasi' && (
          <div className="p-10 border-4 border-dashed border-purple-200 rounded-[3rem] bg-pink-50 text-center">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="font-black text-purple-900 text-2xl mb-3">Juara Kita Hari Ini!</h3>
            <p className="text-lg text-purple-700 font-medium">
              Si paling bersinar adalah <strong>{data.sort((a,b) => b.stars - a.stars)[0]?.name}</strong>! <br/>
              Semangat ngodingnya ya! ✨
            </p>
          </div>
        )}
      </div>
    </div>
  );
}