export interface Crew {
  id: number;
  name: string;
  description: string | null;
  status: string | null;
  number?: string | null;
  roman_name?: string | null;
  total_prime?: string | null;
  is_yonko: boolean;
}

export interface Fruit {
  id: number;
  name: string;
  description: string | null;
  type: FruitType;
  filename?: string | null;
  roman_name?: string | null;
}

export interface Haki {
  id: number;
  name: string;
  awaken: boolean;
}

export interface CharacterHaki {
  haki: Haki;
  character: {
    id: number;
    name: string;
  };
}

export interface Character {
  id: number;
  name: string;
  job: string | null;
  size?: string | null;
  birthday?: string | null;
  age?: string | null;
  bounty?: string | null;
  status: string | null;
  crew?: Crew | null;
  fruit?: Fruit | null;
}

export interface Boat {
  id: number;
  name: string;
  description: string | null;
  type: string | null;
  roman_name: string | null;
  crew?: Crew | null;
}

export const STRAW_HAT_CREW_ID = 1;

export const FRUIT_TYPES = [
  "Paramecia",
  "Logia",
  "Zoan",
  "Zoan Mythique",
  "Zoan Antique",
  "Smile",
  "Clone",
] as const;

export type FruitType = (typeof FRUIT_TYPES)[number];
