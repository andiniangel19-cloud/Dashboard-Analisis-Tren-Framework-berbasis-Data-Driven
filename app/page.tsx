import { ChartTren } from '../components/ChartTren';

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-1">Analisis Tren Framework 2026</h1>
        <p className="text-gray-500 mb-8">Data real-time yang ditarik langsung dari GitHub API.</p>
        
        <ChartTren />

        <section className="mt-12 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <h2 className="font-bold text-lg mb-2">Kesimpulan Analisis</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Berdasarkan data 10 framework teratas di GitHub, terlihat adanya dominasi yang kuat pada ekosistem JavaScript untuk kebutuhan 
            Frontend, sementara Backend menunjukkan diversifikasi yang lebih tinggi antara ekosistem Node.js, Python, dan PHP. 
            Analisis ini didasarkan pada metrik *stargazers* sebagai indikator popularitas komunitas dan *forks* sebagai indikator 
            adopsi teknis di lapangan.
          </p>
        </section>
      </div>
    </main>
  );
}