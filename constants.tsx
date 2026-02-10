
import { PetType, AdoptionStatus, Pet, SuccessStory, UrgentCase, Program, Testimonial, BlogPost } from './types';

export const INITIAL_PROGRAMS: Program[] = [
  { id: '1', title: 'Street Rescue', description: '24/7 emergency response for injured and distressed street animals.', icon: '🚑' },
  { id: '2', title: 'Medical Rehab', description: 'Advanced veterinary care and post-operative recovery for trauma cases.', icon: '🏥' },
  { id: '3', title: 'Adoption Center', description: 'Finding forever homes for our healthy, socialized rescues.', icon: '🏠' },
  { id: '4', title: 'Anti-Cruelty Legal Aid', description: 'Working with law enforcement to prosecute animal abusers and create awareness.', icon: '⚖️' },
];

export const INITIAL_SUCCESS_STORIES: SuccessStory[] = [
  {
    id: '1',
    title: "Maggi's Paralysis Recovery",
    beforeImg: 'https://picsum.photos/seed/maggi_before/600/400',
    afterImg: 'https://picsum.photos/seed/maggi_after/600/400',
    description: "Found on a highway with a broken spine, Maggi spent 6 months in intensive hydrotherapy. Today, she runs at the beach with her new family.",
    metrics: "180 days of rehab"
  },
  {
    id: '2',
    title: "Street Puppy Litter Saved",
    beforeImg: 'https://picsum.photos/seed/litter_before/600/400',
    afterImg: 'https://picsum.photos/seed/litter_after/600/400',
    description: "Seven puppies rescued from a monsoon drain. All survived parvovirus and have been adopted into loving homes.",
    metrics: "7 lives saved"
  },
  {
    id: '3',
    title: "Abused Dog Rehab",
    beforeImg: 'https://picsum.photos/seed/duke_before/600/400',
    afterImg: 'https://picsum.photos/seed/duke_after/600/400',
    description: "Duke was found chained with no food for weeks. Through patient socialization, he regained his trust in humans.",
    metrics: "95% trust recovery"
  }
];

export const INITIAL_PETS: Pet[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `${i}`,
  name: ['Bella', 'Charlie', 'Luna', 'Max', 'Daisy', 'Buddy', 'Molly', 'Simba', 'Lucy', 'Leo', 'Nala', 'Rocky'][i],
  type: i % 3 === 0 ? PetType.Cat : PetType.Dog,
  age: i < 4 ? 'Puppy' : i < 8 ? 'Adult' : 'Senior',
  breed: i % 2 === 0 ? 'Indie' : 'Mixed Breed',
  image: `https://picsum.photos/seed/pet_${i}/400/500`,
  status: AdoptionStatus.Available,
  description: 'Friendly, vaccinated, and looking for a loving home.'
}));

export const INITIAL_URGENT_CASES: UrgentCase[] = [
  {
    id: '1',
    title: 'Surgeries for "Shero"',
    image: 'https://picsum.photos/seed/case1/800/600',
    target: 50000,
    raised: 32000,
    description: 'Shero was hit by a truck and needs urgent orthopedic surgery to save her hind legs.'
  },
  {
    id: '2',
    title: 'Vaccination Drive for 200 Pups',
    image: 'https://picsum.photos/seed/case2/800/600',
    target: 20000,
    raised: 12500,
    description: 'Preventing the spread of Distemper and Parvo in the city outskirts.'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Anjali Sharma',
    role: 'Donor',
    text: "My monthly contribution of ₹1000 helped save 3 puppies last month. The transparency is incredible.",
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=anjali'
  },
  {
    id: '2',
    name: 'David Wilson',
    role: 'Adopter',
    text: "Adopting Cooper from PawSafe was the best decision. The team supported us throughout the transition.",
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=david'
  }
];

export const DONATION_TIERS = [
  { amount: 199, label: 'Vaccination', desc: 'Provides life-saving shots for 1 stray puppy.' },
  { amount: 999, label: 'Full Treatment', desc: 'Covers medicine and care for a week of recovery.' },
  { amount: 4999, label: 'Sponsor a Rescue', desc: 'Full medical, food, and rehab for one rescued animal.' },
];
