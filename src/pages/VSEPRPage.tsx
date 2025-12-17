import { useState } from 'react';
import { DidYouKnow } from '../components/DidYouKnow';
import { VSEPRViewer } from '../components/VSEPRViewer';

interface VSEPRPageProps {
  onNavigate: (page: number) => void;
}

const page3Facts = [
  'Pasangan elektron bebas memiliki tolakan lebih kuat dari pasangan elektron ikatan.',
  'Urutan tolakan: PEB-PEB lebih besar dari PEB-PEI lebih besar dari PEI-PEI.',
  'Sudut ikatan pada air lebih kecil dari tetrahedral ideal karena PEB.'
];

export const VSEPRPage = ({ onNavigate }: VSEPRPageProps) => {
  const [showLonePairs, setShowLonePairs] = useState(false);
  const [showRepulsion, setShowRepulsion] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => onNavigate(2)} className="text-blue-600 hover:text-blue-800 font-medium mb-6">
          ← Kembali
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Teori VSEPR Interaktif</h1>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold mb-4">Pengertian Teori VSEPR</h2>
          <p className="text-gray-700 mb-4">
            VSEPR adalah teori yang menjelaskan bahwa pasangan elektron di sekitar atom pusat akan saling tolak-menolak untuk meminimalkan gaya tolakan.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-bold mb-2">Pasangan Elektron Ikatan (PEI)</h3>
              <p className="text-sm">Pasangan elektron yang digunakan untuk membentuk ikatan kimia.</p>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <h3 className="font-bold mb-2">Pasangan Elektron Bebas (PEB)</h3>
              <p className="text-sm">Pasangan elektron yang tidak digunakan untuk berikatan.</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
            <h3 className="font-bold mb-2">Urutan Kekuatan Tolakan</h3>
            <p className="text-center text-lg font-mono">PEB-PEB &gt; PEB-PEI &gt; PEI-PEI</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-bold text-xl mb-6">Kontrol Interaktif</h3>
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <label className="font-semibold">Pasangan Elektron Bebas</label>
                  <button
                    onClick={() => setShowLonePairs(!showLonePairs)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      showLonePairs ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {showLonePairs ? 'ON' : 'OFF'}
                  </button>
                </div>
                <p className="text-sm text-gray-600">Tampilkan pasangan elektron bebas (warna kuning)</p>
              </div>

              <div className="p-4 bg-red-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <label className="font-semibold">Animasi Tolakan</label>
                  <button
                    onClick={() => setShowRepulsion(!showRepulsion)}
                    className={`px-4 py-2 rounded-lg font-semibold transition ${
                      showRepulsion ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {showRepulsion ? 'ON' : 'OFF'}
                  </button>
                </div>
                <p className="text-sm text-gray-600">Tampilkan gaya tolakan antar elektron</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-bold text-xl mb-4">Visualisasi VSEPR</h3>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4">
              <VSEPRViewer showLonePairs={showLonePairs} showRepulsion={showRepulsion} />
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <p><span className="inline-block w-4 h-4 bg-red-400 rounded-full mr-2"></span>Atom pusat</p>
              <p><span className="inline-block w-4 h-4 bg-teal-400 rounded-full mr-2"></span>Pasangan elektron ikatan</p>
              <p><span className="inline-block w-4 h-4 bg-yellow-400 rounded-full mr-2"></span>Pasangan elektron bebas</p>
            </div>
          </div>
        </div>

        <DidYouKnow facts={page3Facts} />

        <div className="text-center mt-8">
          <button
            onClick={() => onNavigate(1)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );
};
