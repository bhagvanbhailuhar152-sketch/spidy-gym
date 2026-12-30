export const ROOM_IMAGES = {
  strength: './images/room-strength.jpg',
  conditioning: './images/room-conditioning.jpg',
  boxing: './images/room-boxing.jpg',
  recovery: './images/room-recovery.jpg',
};

export const COACH_IMAGES = {
  sofiane: './images/coach-1.jpg',
  amine: './images/coach-2.jpg',
  lina: './images/coach-3.jpg',
  rayan: './images/coach-4.jpg',
};

export const GYM_CONFIG = {
  brand: 'SPIDY',
  locationShort: 'SPIDY GYM · 23.02° N · 72.57° E',
  address: '42 Titanium Arcade, Sindhu Bhavan Rd',
  hours: 'Every day · 05:30–23:00',
  phoneDisplay: '+91 98XXX XX890',
  whatsappNumber: '919800000890',
  liveTrainingBase: 27,
};

export const ROOMS_DATA = [
  {
    id: 'strength',
    num: '01',
    image: './images/room-strength.jpg',
    specs: '8 RACKS · 6 PLATFORMS · 1,200 KG OF PLATES',
    title: 'STRENGTH',
    desc: 'Racks, platforms and a coach who checks your depth before you add weight.',
  },
  {
    id: 'conditioning',
    num: '02',
    image: './images/room-conditioning.jpg',
    specs: '20 M TURF LANE · 8 ROWERS · 6 ASSAULT BIKES',
    title: 'CONDITIONING',
    desc: 'Sleds, rowers and bikes. You train by heart-rate zone, not by guesswork.',
  },
  {
    id: 'boxing',
    num: '03',
    image: './images/room-boxing.jpg',
    specs: '12 HEAVY BAGS · PAD WORK · 2 CLASSES A DAY',
    title: 'BOXING',
    desc: 'Bags, pads and a ring corner. Technique first, then the conditioning that hides in it.',
  },
  {
    id: 'recovery',
    num: '04',
    image: './images/room-recovery.jpg',
    specs: 'COLD PLUNGE 6°C · SAUNA · MOBILITY',
    title: 'RECOVERY',
    desc: 'Cold plunge, mobility corner and quiet. The part most gyms forget.',
  },
];

export const COACHES_DATA = [
  {
    id: 'sofiane',
    name: 'SOFIANE',
    image: './images/coach-1.jpg',
    role: 'STRENGTH',
    bio: 'Checks your depth before you add weight.',
    meta: '12 YRS · POWERLIFTING · KNEE REHAB',
  },
  {
    id: 'amine',
    name: 'AMINE',
    image: './images/coach-2.jpg',
    role: 'CONDITIONING',
    bio: 'Trains you by heart-rate zone, not by how loud the music is.',
    meta: '9 YRS · ENDURANCE · FAT LOSS',
  },
  {
    id: 'lina',
    name: 'LINA',
    image: './images/coach-3.jpg',
    role: 'MOBILITY & STRENGTH',
    bio: 'Gets stiff backs and first-timers moving well again.',
    meta: '8 YRS · MOBILITY · WOMEN’S STRENGTH',
  },
  {
    id: 'rayan',
    name: 'RAYAN',
    image: './images/coach-4.jpg',
    role: 'BOXING',
    bio: 'Technique first. Then the conditioning that hides in it.',
    meta: '10 YRS · AMATEUR BOXER · PAD WORK',
  },
];

export const SCHEDULE_DAYS = [
  { id: 'd1', dayLabel: 'Today', num: '14' },
  { id: 'd2', dayLabel: 'Thu', num: '15' },
  { id: 'd3', dayLabel: 'Fri', num: '16' },
  { id: 'd4', dayLabel: 'Sat', num: '17' },
  { id: 'd5', dayLabel: 'Sun', num: '18' },
  { id: 'd6', dayLabel: 'Mon', num: '19' },
  { id: 'd7', dayLabel: 'Tue', num: '20' },
];

export const CLASSES_DATA = [
  { id: 'c1', day: 'd1', time: '06:00', category: 'Strength', name: 'Barbell basics', coach: 'Sofiane', duration: '60 min', spotsLeft: 10, maxSpots: 12 },
  { id: 'c2', day: 'd1', time: '07:15', category: 'Recovery', name: 'Mobility flow', coach: 'Lina', duration: '45 min', spotsLeft: 6, maxSpots: 12 },
  { id: 'c3', day: 'd1', time: '12:30', category: 'Conditioning', name: 'Engine 45', coach: 'Amine', duration: '45 min', spotsLeft: 8, maxSpots: 12 },
  { id: 'c4', day: 'd1', time: '18:00', category: 'Boxing', name: 'Boxing fundamentals', coach: 'Rayan', duration: '60 min', spotsLeft: 4, maxSpots: 12 },
  { id: 'c5', day: 'd1', time: '19:30', category: 'Strength', name: 'Strength 5×5', coach: 'Sofiane', duration: '60 min', spotsLeft: 11, maxSpots: 12 },

  { id: 'c6', day: 'd2', time: '06:00', category: 'Conditioning', name: 'Zone 4 Intervals', coach: 'Amine', duration: '50 min', spotsLeft: 7, maxSpots: 12 },
  { id: 'c7', day: 'd2', time: '08:00', category: 'Strength', name: 'Squat & Pull', coach: 'Sofiane', duration: '60 min', spotsLeft: 9, maxSpots: 12 },
  { id: 'c8', day: 'd2', time: '18:00', category: 'Boxing', name: 'Heavy Bag Rounds', coach: 'Rayan', duration: '55 min', spotsLeft: 5, maxSpots: 12 },
  { id: 'c9', day: 'd2', time: '20:00', category: 'Recovery', name: 'Cold Plunge & Breath', coach: 'Lina', duration: '45 min', spotsLeft: 8, maxSpots: 12 },

  { id: 'c10', day: 'd3', time: '06:00', category: 'Strength', name: 'Strength 5×5', coach: 'Sofiane', duration: '60 min', spotsLeft: 5, maxSpots: 12 },
  { id: 'c11', day: 'd3', time: '07:15', category: 'Recovery', name: 'Mobility flow', coach: 'Lina', duration: '45 min', spotsLeft: 6, maxSpots: 12 },
  { id: 'c12', day: 'd3', time: '12:30', category: 'Conditioning', name: 'Engine 45', coach: 'Amine', duration: '45 min', spotsLeft: 8, maxSpots: 12 },
  { id: 'c13', day: 'd3', time: '18:00', category: 'Boxing', name: 'Boxing fundamentals', coach: 'Rayan', duration: '60 min', spotsLeft: 4, maxSpots: 12 },
  { id: 'c14', day: 'd3', time: '19:30', category: 'Strength', name: 'Barbell basics', coach: 'Sofiane', duration: '60 min', spotsLeft: 3, maxSpots: 12 },

  { id: 'c15', day: 'd4', time: '07:30', category: 'Conditioning', name: 'Saturday Turf Team', coach: 'Amine', duration: '60 min', spotsLeft: 2, maxSpots: 12 },
  { id: 'c16', day: 'd4', time: '10:00', category: 'Boxing', name: 'Sparring Mechanics', coach: 'Rayan', duration: '60 min', spotsLeft: 6, maxSpots: 12 },
  { id: 'c17', day: 'd4', time: '17:00', category: 'Recovery', name: 'Spine & Hip Reset', coach: 'Lina', duration: '50 min', spotsLeft: 9, maxSpots: 12 },

  { id: 'c18', day: 'd5', time: '08:00', category: 'Recovery', name: 'Sunday Sauna + Mobility', coach: 'Lina', duration: '60 min', spotsLeft: 7, maxSpots: 12 },
  { id: 'c19', day: 'd5', time: '10:30', category: 'Strength', name: 'Olympic Lift Clinic', coach: 'Sofiane', duration: '60 min', spotsLeft: 8, maxSpots: 12 },

  { id: 'c20', day: 'd6', time: '06:00', category: 'Strength', name: 'Barbell basics', coach: 'Sofiane', duration: '60 min', spotsLeft: 9, maxSpots: 12 },
  { id: 'c21', day: 'd6', time: '18:30', category: 'Conditioning', name: 'Sled & Rower Blitz', coach: 'Amine', duration: '50 min', spotsLeft: 5, maxSpots: 12 },

  { id: 'c22', day: 'd7', time: '07:00', category: 'Boxing', name: 'Pad Work Express', coach: 'Rayan', duration: '50 min', spotsLeft: 7, maxSpots: 12 },
  { id: 'c23', day: 'd7', time: '19:00', category: 'Strength', name: 'Deadlift & Core', coach: 'Sofiane', duration: '60 min', spotsLeft: 6, maxSpots: 12 },
];

export const PRICING_DATA = [
  {
    id: 'monthly',
    badge: 'FLEXIBLE',
    name: 'MONTHLY',
    subtitle: 'Full monthly coaching & open floor access.',
    price: 1999,
    unit: '/ month',
    note: 'No lock-in · cancel or pause anytime',
    featured: false,
    features: [
      '3 coached classes / week',
      'Strength, conditioning & boxing zones',
      'Heart-rate strap on loan',
      'Day-1 movement check',
    ],
  },
  {
    id: 'yearly',
    badge: 'MOST CHOSEN',
    name: 'YEARLY',
    subtitle: 'Full-year transformation plan at best value.',
    price: 8999,
    unit: '/ year',
    note: 'Just ₹750 / month · save ₹14,989 a year',
    featured: true,
    features: [
      'Unlimited coached classes / week',
      'Open gym, 05:30–23:00',
      'Your own heart-rate strap',
      '90-day plan + day-3 check-in',
      'Monthly body composition scan',
    ],
  },
  {
    id: 'pro',
    badge: 'ALL IN',
    name: 'PRO',
    subtitle: 'Unlimited, plus recovery & personal coach.',
    price: 12999,
    unit: '/ year',
    note: 'Complete VIP coaching + recovery access',
    featured: false,
    features: [
      'Unlimited classes, all 4 zones',
      'Recovery: cold plunge 6°C & sauna',
      'Weekly 1-on-1 coach check-in',
      'Custom nutrition roadmap',
      'Priority booking + guest passes',
    ],
  },
];

export const FAQ_DATA = [
  {
    q: 'I have never trained. Is SPIDY for me?',
    a: 'Yes. You start with a movement check and your starting heart rate. Your coach builds the first 90 days from there, at your pace.',
  },
  {
    q: 'What is heart-rate training?',
    a: 'Every zone has live wall screens displaying your heart-rate percentage. You never overtrain or coast — every interval hits the exact metabolic zone for fat loss or endurance.',
  },
  {
    q: 'Is there a women-only time?',
    a: 'Yes — Coach Lina runs dedicated women-only small-group sessions daily from 10:00 to 13:00 with full access to Strength and Recovery zones.',
  },
  {
    q: 'Do I need to sign a contract?',
    a: 'No annual lock-in contracts on monthly plans. Monthly memberships pause or cancel anytime, and your very first coached session is completely free.',
  },
  {
    q: 'What should I bring to the first session?',
    a: 'Just clean training shoes, comfortable workout clothes, and a water bottle. We provide towels, lockers, boxing wraps for trial, and your loaner heart-rate strap.',
  },
  {
    q: 'Is there parking?',
    a: 'Yes, free reserved underground and street-level member parking right outside the entrance from 05:30 to 23:00.',
  },
];
