import { useState } from 'react';
import { ChevronRight, Info } from 'lucide-react';
import { DidYouKnow } from '../components/DidYouKnow';
import { MoleculeViewer } from '../components/MoleculeViewer';
import { geometryData } from '../data/geometryData';

interface GeometryPageProps {
  onNavigate: (page: number) => void;
}

const page2Facts = [
  'Metana adalah gas rumah kaca yang 25 kali lebih kuat dari CO2.',
  'Oktana digunakan sebagai standar untuk mengukur kualitas bensin.',
  'Bentuk tetrahedral adalah bentuk paling umum dalam kimia organik.'
];

export const GeometryPage = ({ onNavigate }: GeometryPageProps) => {
  const [selectedGeometry, setSelectedGeometry] = useState('tetrahedral');
  const geometry = geometryData[selectedGeometry];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        <button onClick={() => onNavigate(1)} className="text-blue-600 hover:text-blue-800 font-medium mb-6">
          ← Kembali
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Bentuk-Bentuk Geometri Molekul dan Visualisasi 3D</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="font-bold text-lg mb-4 text-gray-800">Pilih Bentuk Geometri Molekul</h3>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
              {Object.keys(geometryData).map(key => (
                <button
                  key={key}
                  onClick={() => setSelectedGeometry(key)}
                  className={`w-full p-3 rounded-lg text-left transition-all ${
                    selectedGeometry === key
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <div className="font-semibold">{geometryData[key].name}</div>
                  <div className="text-sm opacity-90">Sudut: {geometryData[key].angle}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-xl mb-4 text-gray-800">Visualisasi 3D: {geometry.name}</h3>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4">
                <MoleculeViewer moleculeKey={selectedGeometry} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 bg-red-400 rounded-full"></span>
                  <span>Atom Pusat</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 bg-teal-400 rounded-full"></span>
                  <span>Atom Ikatan</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 bg-yellow-400 rounded-full opacity-70"></span>
                  <span>PEB</span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-3 text-center">💡 Rotasi otomatis untuk melihat bentuk dari berbagai sudut</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="font-bold text-xl mb-4 text-gray-800">Informasi Geometri</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="font-semibold text-gray-700">Nama Bentuk:</span>
                  <span className="text-gray-800">{geometry.name}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                  <span className="font-semibold text-gray-700">Sudut Ikatan:</span>
                  <span className="text-gray-800">{geometry.angle}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                  <span className="font-semibold text-gray-700">Total Pasangan Elektron:</span>
                  <span className="text-gray-800">{geometry.pairs}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-pink-50 rounded-lg">
                  <span className="font-semibold text-gray-700">Contoh Molekul:</span>
                  <span className="text-gray-800">{geometry.example}</span>
                </div>
              </div>
              <p className="text-gray-700 mt-4 p-4 bg-gray-50 rounded-lg leading-relaxed">
                {geometry.description}
              </p>
            </div>

            {geometry.lonePairs && geometry.lonePairs.length > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <Info className="text-yellow-600 mt-1" size={20} />
                  <div>
                    <h4 className="font-bold text-yellow-900 mb-1">Pasangan Elektron Bebas</h4>
                    <p className="text-sm text-yellow-800">
                      Bentuk ini memiliki {geometry.lonePairs.length} pasangan elektron bebas (ditampilkan sebagai bola kuning transparan).
                      PEB menyebabkan penyimpangan dari bentuk geometri ideal.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <DidYouKnow facts={page2Facts} />

        <div className="text-center mt-8">
          <button
            onClick={() => onNavigate(3)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl
            font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2 mx-auto"
          >
            Lanjut ke Teori VSEPR
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};
