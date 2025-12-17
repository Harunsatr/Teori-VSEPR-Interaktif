import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, BookOpen, Atom, Info } from 'lucide-react'; import * as THREE from 'three';

const moleculeData = { metana: {
name: 'Metana', formula: 'CH₄', geometry: 'Tetrahedral', bondAngle: '109.5°',
description: 'Molekul metana memiliki satu atom karbon pusat yang berikatan dengan empat atom hidrogen.',
atoms: [
{ type: 'C', position: [0, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'H', position: [1.2, 1.2, 1.2], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-1.2, -1.2, 1.2], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-1.2, 1.2, -1.2], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [1.2, -1.2, -1.2], color: 0xffffff, size: 0.3 }
]
},
butana: {
name: 'Butana', formula: 'C₄H₁₀',
geometry: 'Tetrahedral (pada setiap C)', bondAngle: '109.5°',
description: 'Butana adalah hidrokarbon rantai lurus dengan 4 atom karbon.', atoms: [
{ type: 'C', position: [-2.5, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [-0.8, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [0.8, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [2.5, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'H', position: [-3.2, 0.7, 0.7], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-3.2, -0.7, 0.7], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-3.2, 0, -0.9], color: 0xffffff, size: 0.3 },
 
{ type: 'H', position: [-0.8, 0.9, 0.6], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-0.8, -0.9, 0.6], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [0.8, 0.9, -0.6], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [0.8, -0.9, -0.6], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [3.2, 0.7, 0.7], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [3.2, -0.7, 0.7], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [3.2, 0, -0.9], color: 0xffffff, size: 0.3 }
]
},
oktana: {
name: 'Oktana', formula: 'C₈H₁₈',
geometry: 'Tetrahedral (pada setiap C)', bondAngle: '109.5°',
description: 'Oktana adalah komponen utama bensin dengan 8 atom karbon.', atoms: [
{ type: 'C', position: [-5.5, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [-4, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [-2.5, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [-1, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [1, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [2.5, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [4, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'C', position: [5.5, 0, 0], color: 0x404040, size: 0.5 },
{ type: 'H', position: [-6.2, 0.6, 0.6], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-6.2, -0.6, 0.6], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-6.2, 0, -0.8], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [6.2, 0.6, 0.6], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [6.2, -0.6, 0.6], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [6.2, 0, -0.8], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-4, 0.8, 0.5], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-4, -0.8, 0.5], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-1, 0.8, -0.5], color: 0xffffff, size: 0.3 },
{ type: 'H', position: [-1, -0.8, -0.5], color: 0xffffff, size: 0.3 }
 
]
}
};

const geometryData = { linear: {
name: 'Linear', angle: '180°',
pairs: 2,
example: 'CO₂, BeCl₂',
description: 'Dua atom tersusun dalam garis lurus melalui atom pusat.', positions: [[2, 0, 0], [-2, 0, 0]],
lonePairs: []
},
trigonalPlanar: {
name: 'Trigonal Planar', angle: '120°',
pairs: 3,
example: 'BF₃, SO₃',
description: 'Tiga atom tersusun membentuk segitiga datar.', positions: [[2, 0, 0], [-1, 1.73, 0], [-1, -1.73, 0]],
lonePairs: []
},
bentFromTrigonal: {
name: 'Bentuk Bengkok (dari Trigonal)', angle: '117°',
pairs: 3, example: 'SO₂',
description: 'Bentuk bengkok dengan 1 pasangan elektron bebas.', positions: [[1.8, 0.5, 0], [1.8, -0.5, 0]],
lonePairs: [[-1.5, 0, 0]]
},
tetrahedral: {
name: 'Tetrahedral',
 
angle: '109.5°',
pairs: 4,
example: 'CH₄, CCl₄',
description: 'Empat atom tersusun membentuk piramida segitiga.', positions: [[1.2, 1.2, 1.2], [-1.2, -1.2, 1.2], [-1.2, 1.2, -1.2], [1.2, -1.2, -1.2]],
lonePairs: []
},
trigonalPyramidal: {
name: 'Trigonal Piramida', angle: '107°',
pairs: 4, example: 'NH₃',
description: 'Tiga atom membentuk piramida dengan 1 PEB di puncak.', positions: [[1.5, -0.5, 0], [-0.75, -0.5, 1.3], [-0.75, -0.5, -1.3]],
lonePairs: [[0, 1.5, 0]]
},
bentFromTetrahedral: { name: 'Bentuk V', angle: '104.5°',
pairs: 4, example: 'H₂O',
description: 'Dua atom dengan 2 pasangan elektron bebas.', positions: [[1.3, -0.8, 0], [-1.3, -0.8, 0]],
lonePairs: [[0, 1.2, 0.8], [0, 1.2, -0.8]]
},
trigonalBipyramidal: {
name: 'Trigonal Bipiramida', angle: '90°, 120°',
pairs: 5, example: 'PCl₅',
description: 'Lima atom: 3 ekuatorial (120°) dan 2 aksial (90°).',
positions: [[0, 2.2, 0], [0, -2.2, 0], [2, 0, 0], [-1, 1.73, 0], [-1, -1.73, 0]],
lonePairs: []
},
 
seesaw: {
name: 'Seesaw (Jungkat-jungkit)', angle: '~120°, ~90°',
pairs: 5, example: 'SF₄',
description: 'Empat atom dengan 1 PEB di posisi ekuatorial.', positions: [[0, 1.8, 0], [0, -1.8, 0], [1.6, 0, 0.5], [-1.6, 0, 0.5]],
lonePairs: [[0, 0, -1.8]]
},
tShaped: {
name: 'Bentuk T', angle: '90°',
pairs: 5, example: 'ClF₃',
description: 'Tiga atom membentuk huruf T dengan 2 PEB ekuatorial.', positions: [[0, 1.8, 0], [0, -1.8, 0], [1.8, 0, 0]],
lonePairs: [[-1.2, 0, 1.2], [-1.2, 0, -1.2]]
},
octahedral: {
name: 'Oktahedral', angle: '90°',
pairs: 6, example: 'SF₆',
description: 'Enam atom tersusun membentuk oktahedron.', positions: [[2, 0, 0], [-2, 0, 0], [0, 2, 0], [0, -2, 0], [0, 0, 2], [0, 0, -2]],
lonePairs: []
},
squarePyramidal: {
name: 'Piramida Segiempat', angle: '~90°',
pairs: 6, example: 'BrF₅',
description: 'Lima atom dengan 1 PEB membentuk piramida alas persegi.', positions: [[0, 1.5, 0], [1.5, 0, 0], [-1.5, 0, 0], [0, 0, 1.5], [0, 0, -1.5]],
 
lonePairs: [[0, -1.8, 0]]
},
squarePlanar: {
name: 'Segiempat Planar', angle: '90°',
pairs: 6, example: 'XeF₄',
description: 'Empat atom membentuk persegi dengan 2 PEB berlawanan.', positions: [[1.8, 0, 0], [-1.8, 0, 0], [0, 0, 1.8], [0, 0, -1.8]],
lonePairs: [[0, 2, 0], [0, -2, 0]]
}
};


const DidYouKnow = ({ facts }) => {
const [current, setCurrent] = useState(0);


useEffect(() => {
const timer = setInterval(() => { setCurrent((prev) => (prev + 1) % facts.length);
}, 8000);
return () => clearInterval(timer);
}, [facts.length]);


return (
<div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 p-4 rounded-lg shadow-sm">
<div className="flex items-start gap-3">
<Info className="text-blue-600 mt-1 flex-shrink-0" size={20} />
<div>
<h4 className="font-bold text-blue-900 mb-2">💡 Tahukah Kamu?</h4>
<p className="text-sm text-gray-700">{facts[current]}</p>
</div>
</div>
</div>
 
);
};

const MoleculeViewer = ({ moleculeKey }) => { const mountRef = useRef(null);

useEffect(() => {
if (!mountRef.current) return;

const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf8fafc);

const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
camera.position.set(4, 3, 6);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true }); renderer.setSize(400, 400); mountRef.current.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.7)); const light = new THREE.DirectionalLight(0xffffff, 0.6); light.position.set(5, 5, 5);
scene.add(light);


const group = new THREE.Group();


const geometry = geometryData[moleculeKey];


const centralAtom = new THREE.Mesh( new THREE.SphereGeometry(0.5, 32, 32),
new THREE.MeshPhongMaterial({ color: 0xff6b6b, shininess: 100 })
);
group.add(centralAtom);
 
geometry.positions.forEach(pos => { const atom = new THREE.Mesh(
new THREE.SphereGeometry(0.35, 32, 32),
new THREE.MeshPhongMaterial({ color: 0x4ecdc4, shininess: 100 })
);
atom.position.set(pos[0], pos[1], pos[2]); group.add(atom);

const dir = new THREE.Vector3(pos[0], pos[1], pos[2]); const len = dir.length();
const bond = new THREE.Mesh(
new THREE.CylinderGeometry(0.1, 0.1, len, 8),
new THREE.MeshPhongMaterial({ color: 0x888888 })
);
bond.position.copy(dir.multiplyScalar(0.5)); bond.lookAt(new THREE.Vector3(pos[0], pos[1], pos[2])); bond.rotateX(Math.PI / 2);
group.add(bond);
});


if (geometry.lonePairs && geometry.lonePairs.length > 0) { geometry.lonePairs.forEach(pos => {
const lonePair = new THREE.Mesh(
new THREE.SphereGeometry(0.4, 32, 32), new THREE.MeshPhongMaterial({
color: 0xffd93d, transparent: true, opacity: 0.7
})
);
lonePair.position.set(pos[0], pos[1], pos[2]); group.add(lonePair);
});
 
}

scene.add(group);

let time = 0;
const animate = () => { requestAnimationFrame(animate); time += 0.005;
group.rotation.y = time;
group.rotation.x = Math.sin(time * 0.5) * 0.2; renderer.render(scene, camera);
};
animate();

return () => {
if (mountRef.current && renderer.domElement) { mountRef.current.removeChild(renderer.domElement);
}
renderer.dispose();
};
}, [moleculeKey]);


return <div ref={mountRef} className="flex items-center justify-center" />;
};


const VSEPRViewer = ({ showLonePairs, showRepulsion }) => { const mountRef = useRef(null);

useEffect(() => {
if (!mountRef.current) return;


const scene = new THREE.Scene(); scene.background = new THREE.Color(0xf8fafc);
 
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({ antialias: true }); renderer.setSize(400, 400); mountRef.current.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.6)); const light = new THREE.DirectionalLight(0xffffff, 0.8); light.position.set(5, 5, 5);
scene.add(light);

const central = new THREE.Mesh(
new THREE.SphereGeometry(0.4, 32, 32),
new THREE.MeshPhongMaterial({ color: 0xff6b6b })
);
scene.add(central);

const positions = [[2, 0, 0], [-1, 1.7, 0], [-1, -1.7, 0]];


positions.forEach(pos => {
const electron = new THREE.Mesh(
new THREE.SphereGeometry(0.25, 32, 32),
new THREE.MeshPhongMaterial({ color: 0x4ecdc4 })
);
electron.position.set(pos[0], pos[1], pos[2]); scene.add(electron);
});


if (showLonePairs) {
const lone = new THREE.Mesh(
new THREE.SphereGeometry(0.3, 32, 32),
new THREE.MeshPhongMaterial({ color: 0xffd93d, transparent: true, opacity: 0.8 })
);
 
lone.position.set(0, -2, 0); scene.add(lone);
}

if (showRepulsion) { positions.forEach((p1, i) => { positions.slice(i + 1).forEach(p2 => {
const arrow = new THREE.ArrowHelper( new THREE.Vector3(1, 0, 0),
new THREE.Vector3((p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2, (p1[2] + p2[2]) / 2), 0.5, 0xff4757, 0.2, 0.2
);
scene.add(arrow);
});
});
}

const animate = () => { requestAnimationFrame(animate); central.rotation.y += 0.01; renderer.render(scene, camera);
};
animate();

return () => {
if (mountRef.current && renderer.domElement) { mountRef.current.removeChild(renderer.domElement);
}
renderer.dispose();
};
}, [showLonePairs, showRepulsion]);


return <div ref={mountRef} className="flex items-center justify-center" />;
};
 
export default function VSEPRLearningModule() { const [page, setPage] = useState(1);
const [selectedGeometry, setSelectedGeometry] = useState('tetrahedral'); const [showLonePairs, setShowLonePairs] = useState(false);
const [showRepulsion, setShowRepulsion] = useState(false);

const page1Facts = [
'Geometri molekul menentukan sifat fisik dan kimia suatu zat.', 'VSEPR adalah singkatan dari Valence Shell Electron Pair Repulsion.',
'Bentuk molekul air adalah bengkok karena adanya 2 pasangan elektron bebas.'
];

const page2Facts = [
'Metana adalah gas rumah kaca yang 25 kali lebih kuat dari CO2.', 'Oktana digunakan sebagai standar untuk mengukur kualitas bensin.', 'Bentuk tetrahedral adalah bentuk paling umum dalam kimia organik.'
];

const page3Facts = [
'Pasangan elektron bebas memiliki tolakan lebih kuat dari pasangan elektron ikatan.', 'Urutan tolakan: PEB-PEB lebih besar dari PEB-PEI lebih besar dari PEI-PEI.', 'Sudut ikatan pada air lebih kecil dari tetrahedral ideal karena PEB.'
];


if (page === 1) { return (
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
'Memahami konsep bentuk-bentuk molekul', 'Menjelaskan prinsip dasar Teori VSEPR',
'Menjelaskan hubungan pasangan elektron ikatan dan pasangan elektron bebas', 'Memahami pengaruh tolakan elektron terhadap sudut ikatan dan bentuk molekul'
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
onClick={() => setPage(2)}
 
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
}

if (page === 2) {
const geometry = geometryData[selectedGeometry];


return (
<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
<div className="max-w-7xl mx-auto">
<button onClick={() => setPage(1)} className="text-blue-600 hover:text-blue-800 font-medium mb-6">
← Kembali
</button>


<h1 className="text-3xl font-bold text-gray-800 mb-8">Bentuk-Bentuk Geometri Molekul dan Visualisasi 3D</h1>

<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
<div className="bg-white rounded-xl shadow-lg p-6">
<h3 className="font-bold text-lg mb-4 text-gray-800">Pilih Bentuk Geometri Molekul</h3>
<div className="space-y-2 max-h-96 overflow-y-auto pr-2">
{Object.keys(geometryData).map(key => (
<button key={key}
 
onClick={() => setSelectedGeometry(key)}
className={`w-full p-3 rounded-lg text-left transition-all ${ selectedGeometry === key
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
onClick={() => setPage(3)}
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
}


return (
<div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
<div className="max-w-6xl mx-auto">
 
<button onClick={() => setPage(2)} className="text-blue-600 hover:text-blue-800 font-medium mb-6">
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
onClick={() => setShowLonePairs(!showLonePairs)} className={`px-4 py-2 rounded-lg font-semibold transition ${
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
onClick={() => setShowRepulsion(!showRepulsion)} className={`px-4 py-2 rounded-lg font-semibold transition ${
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
onClick={() => setPage(1)}
className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
>
Kembali ke Beranda
</button>
</div>
</div>
</div>
);
}
