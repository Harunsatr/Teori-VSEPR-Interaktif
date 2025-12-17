export interface MoleculeAtom {
  type: string;
  position: number[];
  color: number;
  size: number;
}

export interface MoleculeInfo {
  name: string;
  formula: string;
  geometry: string;
  bondAngle: string;
  description: string;
  atoms: MoleculeAtom[];
}

export interface GeometryInfo {
  name: string;
  angle: string;
  pairs: number;
  example: string;
  description: string;
  positions: number[][];
  lonePairs: number[][];
}
