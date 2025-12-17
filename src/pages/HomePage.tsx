import { ChevronRight, BookOpen, Atom } from 'lucide-react';
import { DidYouKnow } from '../components/DidYouKnow';

interface HomePageProps {
  onNavigate: (page: number) => void;
}

const page1Facts = [
  'Geometri molekul menentukan sifat fisik dan kimia suatu zat.',
  'VSEPR adalah singkatan dari Valence Shell Electron Pair Repulsion.',
  'Bentuk molekul air adalah bengkok karena adanya 2 pasangan elektron bebas.'
];

export const HomePage = ({ onNavigate }: HomePageProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-blue-100 rounded-full mb-4">
            <Atom size={48} className="text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-3">
            Geometri Molekul dan Teori VSEPR
          </h1>
          <p className="text-lg text-gray-600">Memahami Bentuk Tiga Dimensi Molekul</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <BookOpen className="text-indigo-600" size={28} />
            <h2 className="text-2xl font-bold text-gray-800">Tujuan Modul</h2>
          </div>
          <div className="space-y-4">
            {[
              'Memahami konsep bentuk-bentuk molekul',
              'Menjelaskan prinsip dasar Teori VSEPR',
              'Menjelaskan hubungan pasangan elektron ikatan dan pasangan elektron bebas',
              'Memahami pengaruh tolakan elektron terhadap sudut ikatan dan bentuk molekul'
            ].map((goal, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                <p className="text-gray-700 pt-1">{goal}</p>
              </div>
            ))}
          </div>
        </div>

        <DidYouKnow facts={page1Facts} />

        <div className="text-center mt-8">
          <button
            onClick={() => onNavigate(2)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl
            font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-2 mx-auto"
          >
            Mulai Belajar
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};
