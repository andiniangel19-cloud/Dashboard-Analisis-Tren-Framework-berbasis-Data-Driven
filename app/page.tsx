import { ChartTren } from '../components/ChartTren';

export default function Home() {
  return (
    <main className="min-h-screen p-10 bg-gray-50">
      <h1 className="text-3xl font-bold mb-2">Laporan Tren Framework 2026</h1>
      <p className="mb-8 text-gray-600 italic">Data Real-time: GitHub API Stargazers Count</p>
      
      <div className="max-w-4xl">
        <ChartTren />
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
          <h2 className="font-bold text-blue-800">Analisis Frontend</h2>
          <p>Dinamika pasar didorong oleh adopsi Next.js yang masif. Efisiensi ekosistem React tetap menjadi pilar utama.</p>
        </div>
        <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
          <h2 className="font-bold text-green-800">Analisis Backend</h2>
          <p>Framework yang stabil seperti Express dan Laravel masih memegang kendali untuk kebutuhan aplikasi enterprise.</p>
        </div>
      </div>
    </main>
  );
}