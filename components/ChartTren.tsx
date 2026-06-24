'use client';
import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { frameworkRepos } from '@/data/tren';

export function ChartTren() {
  const [data, setData] = useState<any[]>([]);
  const [filter, setFilter] = useState('Semua');

  useEffect(() => {
    async function fetchData() {
      const results = await Promise.all(
        frameworkRepos.map(async (f) => {
          const res = await fetch(`https://api.github.com/repos/${f.repo}`);
          const json = await res.json();
          return { name: f.name, popularity: json.stargazers_count, category: f.category };
        })
      );
      setData(results);
    }
    fetchData();
  }, []);

  const filteredData = filter === 'Semua' ? data : data.filter(item => item.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {['Semua', 'Frontend', 'Backend'].map(cat => (
          <button key={cat} onClick={() => setFilter(cat)} className={`px-4 py-1 rounded-full text-sm font-medium ${filter === cat ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="h-[300px] w-full bg-white p-4 rounded-lg shadow">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={filteredData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="popularity" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <table className="w-full text-left border-collapse bg-white shadow-sm">
        <thead className="bg-gray-100">
          <tr><th className="p-3 border">Framework</th><th className="p-3 border">Stars</th><th className="p-3 border">Status</th></tr>
        </thead>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.name} className="border-b">
              <td className="p-3">{item.name}</td>
              <td className="p-3">{item.popularity.toLocaleString()}</td>
              <td className="p-3">{item.popularity > 100000 ? '🔥 Trending' : 'Stable'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}