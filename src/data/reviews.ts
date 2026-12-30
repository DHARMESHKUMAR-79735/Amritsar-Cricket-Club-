export interface CustomerReview {
  id: string;
  author: string;
  initial: string;
  relativeTime: string;
  rating: number;
  text: string;
}

export const CUSTOMER_REVIEWS: readonly CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Shamsher Batth',
    initial: 'S',
    relativeTime: '4 months ago',
    rating: 5,
    text: 'End Bat nikleya paji, First Match wich 100',
  },
  {
    id: 'rev-2',
    author: 'Gurjinder Singh',
    initial: 'G',
    relativeTime: '5 months ago',
    rating: 5,
    text: 'Classic bat genuine price. Good nature. Thank you so much Simran paji, God bless you paji.',
  },
  {
    id: 'rev-3',
    author: 'Karan Gill',
    initial: 'K',
    relativeTime: '5 months ago',
    rating: 5,
    text: 'Good quality bat 🌟🌟',
  },
  {
    id: 'rev-4',
    author: 'Daljit Singh',
    initial: 'D',
    relativeTime: '5 months ago',
    rating: 5,
    text: 'Amazing bats at best prices.',
  },
  {
    id: 'rev-5',
    author: 'Maurya Aryan',
    initial: 'M',
    relativeTime: '3 months ago',
    rating: 5,
    text: 'Very nice person and all products are very good.',
  },
  {
    id: 'rev-6',
    author: 'Baldev Singh',
    initial: 'B',
    relativeTime: '5 months ago',
    rating: 5,
    text: 'Great Bats and equipments',
  },
  {
    id: 'rev-7',
    author: 'Arshpreet Kaur',
    initial: 'A',
    relativeTime: '3 months ago',
    rating: 5,
    text: 'Genuine rate all products',
  },
  {
    id: 'rev-8',
    author: 'Harjot Singh',
    initial: 'H',
    relativeTime: '7 months ago',
    rating: 5,
    text: 'Best service and stuff was excellent',
  },
  {
    id: 'rev-9',
    author: 'Daman Deep',
    initial: 'D',
    relativeTime: '3 weeks ago',
    rating: 5,
    text: 'Amazing products',
  },
  {
    id: 'rev-10',
    author: 'Ansh Rajput',
    initial: 'A',
    relativeTime: '3 months ago',
    rating: 5,
    text: 'Best services ❤️ Bat price is very good.',
  },
  {
    id: 'rev-11',
    author: 'Sanju Dk',
    initial: 'S',
    relativeTime: '3 months ago',
    rating: 5,
    text: 'Bat price is very good',
  },
  {
    id: 'rev-12',
    author: 'Kirpanidhan Singh',
    initial: 'K',
    relativeTime: '4 months ago',
    rating: 5,
    text: 'Very good shop',
  },
] as const;
