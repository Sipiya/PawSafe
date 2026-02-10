
export enum PetType {
  Dog = 'Dog',
  Cat = 'Cat',
  Other = 'Other'
}

export enum AdoptionStatus {
  Available = 'Available',
  Fostered = 'Fostered',
  Adopted = 'Adopted'
}

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  age: string;
  breed: string;
  image: string;
  status: AdoptionStatus;
  description: string;
}

export interface ImpactStats {
  dogsRescued: number;
  catsFostered: number;
  spayNeuter: number;
  mealsServed: number;
  surgeries: number;
}

export interface SuccessStory {
  id: string;
  title: string;
  beforeImg: string;
  afterImg: string;
  description: string;
  metrics?: string;
}

export interface UrgentCase {
  id: string;
  title: string;
  image: string;
  target: number;
  raised: number;
  description: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'Donor' | 'Adopter';
  text: string;
  rating: number;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}
