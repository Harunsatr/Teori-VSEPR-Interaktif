import { GeometryInfo } from '../types';

export const geometryData: Record<string, GeometryInfo> = {
  linear: {
    name: 'Linear',
    angle: '180°',
    pairs: 2,
    example: 'CO₂, BeCl₂',
    description: 'Dua atom tersusun dalam garis lurus melalui atom pusat.',
    positions: [[2, 0, 0], [-2, 0, 0]],
    lonePairs: []
  },
  trigonalPlanar: {
    name: 'Trigonal Planar',
    angle: '120°',
    pairs: 3,
    example: 'BF₃, SO₃',
    description: 'Tiga atom tersusun membentuk segitiga datar.',
    positions: [[2, 0, 0], [-1, 1.73, 0], [-1, -1.73, 0]],
    lonePairs: []
  },
  bentFromTrigonal: {
    name: 'Bentuk Bengkok (dari Trigonal)',
    angle: '117°',
    pairs: 3,
    example: 'SO₂',
    description: 'Bentuk bengkok dengan 1 pasangan elektron bebas.',
    positions: [[1.8, 0.5, 0], [1.8, -0.5, 0]],
    lonePairs: [[-1.5, 0, 0]]
  },
  tetrahedral: {
    name: 'Tetrahedral',
    angle: '109.5°',
    pairs: 4,
    example: 'CH₄, CCl₄',
    description: 'Empat atom tersusun membentuk piramida segitiga.',
    positions: [[1.2, 1.2, 1.2], [-1.2, -1.2, 1.2], [-1.2, 1.2, -1.2], [1.2, -1.2, -1.2]],
    lonePairs: []
  },
  trigonalPyramidal: {
    name: 'Trigonal Piramida',
    angle: '107°',
    pairs: 4,
    example: 'NH₃',
    description: 'Tiga atom membentuk piramida dengan 1 PEB di puncak.',
    positions: [[1.5, -0.5, 0], [-0.75, -0.5, 1.3], [-0.75, -0.5, -1.3]],
    lonePairs: [[0, 1.5, 0]]
  },
  bentFromTetrahedral: {
    name: 'Bentuk V',
    angle: '104.5°',
    pairs: 4,
    example: 'H₂O',
    description: 'Dua atom dengan 2 pasangan elektron bebas.',
    positions: [[1.3, -0.8, 0], [-1.3, -0.8, 0]],
    lonePairs: [[0, 1.2, 0.8], [0, 1.2, -0.8]]
  },
  trigonalBipyramidal: {
    name: 'Trigonal Bipiramida',
    angle: '90°, 120°',
    pairs: 5,
    example: 'PCl₅',
    description: 'Lima atom: 3 ekuatorial (120°) dan 2 aksial (90°).',
    positions: [[0, 2.2, 0], [0, -2.2, 0], [2, 0, 0], [-1, 1.73, 0], [-1, -1.73, 0]],
    lonePairs: []
  },
  seesaw: {
    name: 'Seesaw (Jungkat-jungkit)',
    angle: '~120°, ~90°',
    pairs: 5,
    example: 'SF₄',
    description: 'Empat atom dengan 1 PEB di posisi ekuatorial.',
    positions: [[0, 1.8, 0], [0, -1.8, 0], [1.6, 0, 0.5], [-1.6, 0, 0.5]],
    lonePairs: [[0, 0, -1.8]]
  },
  tShaped: {
    name: 'Bentuk T',
    angle: '90°',
    pairs: 5,
    example: 'ClF₃',
    description: 'Tiga atom membentuk huruf T dengan 2 PEB ekuatorial.',
    positions: [[0, 1.8, 0], [0, -1.8, 0], [1.8, 0, 0]],
    lonePairs: [[-1.2, 0, 1.2], [-1.2, 0, -1.2]]
  },
  octahedral: {
    name: 'Oktahedral',
    angle: '90°',
    pairs: 6,
    example: 'SF₆',
    description: 'Enam atom tersusun membentuk oktahedron.',
    positions: [[2, 0, 0], [-2, 0, 0], [0, 2, 0], [0, -2, 0], [0, 0, 2], [0, 0, -2]],
    lonePairs: []
  },
  squarePyramidal: {
    name: 'Piramida Segiempat',
    angle: '~90°',
    pairs: 6,
    example: 'BrF₅',
    description: 'Lima atom dengan 1 PEB membentuk piramida alas persegi.',
    positions: [[0, 1.5, 0], [1.5, 0, 0], [-1.5, 0, 0], [0, 0, 1.5], [0, 0, -1.5]],
    lonePairs: [[0, -1.8, 0]]
  },
  squarePlanar: {
    name: 'Segiempat Planar',
    angle: '90°',
    pairs: 6,
    example: 'XeF₄',
    description: 'Empat atom membentuk persegi dengan 2 PEB berlawanan.',
    positions: [[1.8, 0, 0], [-1.8, 0, 0], [0, 0, 1.8], [0, 0, -1.8]],
    lonePairs: [[0, 2, 0], [0, -2, 0]]
  }
};
