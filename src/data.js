// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the page. Everything below is content.
//  Lines marked TODO need real values before going live.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  brand: 'FGIIT Fitness Academy',
  whatsapp: '918866842520',
  phone: '', // TODO
  address: 'FGIIT Academy, Adajan, Surat',
  mapsUrl: 'https://maps.google.com/?q=FGIIT+Academy+Adajan+Surat',
  // Bookings and payments go through the FG API (Razorpay: Gomzi Consulting). Orders show in Gomzi admin > FGIIT > All Order.
  api: 'https://api.fggroup.in/public/v1/fgiit-workshop',
  links: { terms: '#', privacy: '#', refund: '#' },
};

export const WORKSHOP = {
  slug: 'strength',
  name: 'Weightlifting & Powerlifting Masterclass',
  short: 'Weightlifting & Powerlifting',
  price: 599,
  earlyBirdOff: 0, // fixed ₹599 fee for every batch date
  earlyBirdDays: 10,
  hours: 8,
  format: 'Full-day masterclass',
  timeLabel: '9:30 AM – 5:30 PM',
  seatsTotal: 25,
  // TODO: real batch dates (YYYY-MM-DD)
  batches: [
    { id: '2027-01-24', date: '2027-01-24', seatsTaken: 0 },
    { id: '2027-02-28', date: '2027-02-28', seatsTaken: 0 },
  ],
};

export const FOUNDER = {
  name: 'Dt. Chirag Pandey',
  role: 'Strength & Conditioning Coach | Powerlifting & Olympic Lifting Faculty | B.Sc. Food & Nutrition, FGIIT Academy',
  photo: './coach-portrait.webp',
  photoAlt: 'Dt. Chirag Pandey wearing a light grey blazer, with arms crossed',
  photoPos: '50% 0%', // keep head uncropped when framed
  quote: '', // TODO: add coach quote on lifting mechanics
  leadTrainer: '', // TODO
  stats: [], // TODO: add verified lifting stats, e.g. [{ value: '8+ yrs', label: 'Strength coaching' }]
};

export const TESTIMONIALS = []; // TODO: add 3 verified attendee reviews: { quote, name, role, photo }

// Competition photos: { src, alt, caption, width, height }.
export const COMPETITION_PHOTOS = [
  {
    src: './competition/squat-platform.webp',
    alt: 'A powerlifter preparing for a squat on the competition platform with a spotter nearby',
    caption: 'Focus on the platform',
    width: 1536,
    height: 1024,
  },
  {
    src: './competition/squat-attempt.webp',
    fit: 'cover',
    alt: 'A powerlifter performing a barbell squat at the championship with a spotter behind her',
    caption: 'Strength in every rep',
    width: 1448,
    height: 1086,
  },
  {
    src: './competition/champions-trophies.webp',
    alt: 'Women powerlifters holding trophies and certificates at the Gujarat State Championship 2026',
    caption: 'Celebrating the champions',
    width: 1536,
    height: 1024,
  },
  {
    src: './competition/championship-group.webp',
    fit: 'cover',
    alt: 'Powerlifting competitors and officials together on stage at the Gujarat State Championship 2026',
    caption: 'Gujarat State Championship 2026',
    width: 1774,
    height: 887,
  },
];

export const PROBLEMS = [
  'Poor bracing and bar path cap strength and cause the injuries that make people stop.',
  "Videos show the lift. They can't see your hips rise early or your knees cave.",
  "One day under a coach's eye fixes habits that years of training reinforced.",
];

export const LIFTS = [
  {
    id: 'squat',
    image: './lifts/squat-custom.webp',
    imageAlt: 'Lifter performing a deep back squat with a barbell loaded with red weight plates',
    imageCutout: true,
    imageWidth: 1254,
    imageHeight: 1254,
    name: 'Squat',
    type: 'Powerlifting',
    cues: ['Brace hard before you descend', 'Knees track in line with your toes', 'Drive the floor away, chest stays proud'],
    fault: 'Hips shooting up first out of the hole',
  },
  {
    id: 'bench',
    image: './lifts/bench-custom.webp',
    imageAlt: 'Lifter performing a barbell bench press with red weight plates on a flat bench',
    imageCutout: true,
    imageWidth: 1254,
    imageHeight: 1254,
    imageMarginTop: '-11%',
    imageMarginBottom: '-3%',
    name: 'Bench',
    type: 'Powerlifting',
    cues: ['Shoulder blades pinned back and down', 'Feet planted, use leg drive', 'Touch low on the chest, press back over the shoulders'],
    fault: 'Flared elbows and a bouncing bar',
  },
  {
    id: 'deadlift',
    image: './lifts/deadlift-custom.webp',
    imageAlt: 'Lifter performing a deadlift with a barbell loaded with red weight plates',
    imageCutout: true,
    imageWidth: 1254,
    imageHeight: 1254,
    imageMarginTop: '-2%',
    imageMarginBottom: '-2%',
    name: 'Deadlift',
    type: 'Powerlifting',
    cues: ['Bar over mid-foot before you pull', 'Lats tight, pull the slack out of the bar', 'Push the floor away, hips and chest rise together'],
    fault: 'A rounded back and a bar drifting forward',
  },
  {
    id: 'snatch',
    image: './lifts/snatch-custom.webp',
    imageAlt: 'Lifter catching a snatch in a deep squat with a wide grip and red weight plates overhead',
    imageCutout: true,
    imageWidth: 1254,
    imageHeight: 1254,
    imageMarginTop: '-1%',
    imageMarginBottom: '0%',
    name: 'Snatch',
    type: 'Olympic',
    cues: ['Keep the bar close all the way up', 'Finish tall before you pull under', 'Catch with locked arms, then stand'],
    fault: 'Bending the arms too early',
  },
  {
    id: 'cj',
    image: './lifts/cj-custom.webp',
    imageAlt: 'Two stages of the clean and jerk: the front-rack catch followed by a split jerk with the barbell overhead',
    imageCutout: true,
    imageWidth: 1254,
    imageHeight: 1254,
    imageMarginTop: '-8%',
    imageMarginBottom: '-6%',
    name: 'Clean & Jerk',
    type: 'Olympic',
    cues: ['Fast elbows in the catch', 'Dip straight down, drive straight up', 'Split with a vertical front shin'],
    fault: 'Jumping the jerk forward',
  },
];

export const LADDER = [
  { step: 'PVC pipe', kg: '0 kg', d: 'Learn the positions with zero load, so the pattern is right before it gets heavy.' },
  { step: 'Empty bar', kg: '15–20 kg', d: 'Same positions, real bar. Speed and timing start to matter.' },
  { step: 'Light weight', kg: '+ plates', d: 'Add load only when the movement holds. That is how you teach clients too.' },
];

export const OUTCOMES = [
  { t: 'Fix the big three', d: 'Squat, bench and deadlift technique, with hands-on correction.' },
  { t: 'Brace and breathe properly', d: 'Bracing, breathing and belt use for heavier, safer lifts.' },
  { t: 'Learn the Olympic lifts', d: 'Snatch and clean & jerk, step by step: PVC, empty bar, light weight.' },
  { t: 'Program strength', d: '1RM testing, percentages and RPE, plus a simple 8–12 week plan.' },
  { t: 'Coach others safely', d: 'Spotting, cueing and teaching variations to regular gym clients.' },
  { t: 'Train injury-smart', d: 'Mobility work and the warning signs to stop and reset.' },
];

export const AUDIENCE = ['Personal trainers', 'DPT students', 'Strength athletes', 'Serious lifters'];

export const SCHEDULE = [
  { time: '9:30', ap: 'AM', title: 'Powerlifting: squat, bench, deadlift', block: 'Morning' },
  { time: '11:30', ap: 'AM', title: 'Bracing, programming & form correction', block: 'Morning' },
  { time: '1:30', ap: 'PM', title: 'Lunch break (1 hr)', block: 'Break' },
  { time: '2:30', ap: 'PM', title: 'Olympic lifts: snatch, clean & jerk', block: 'Afternoon' },
  { time: '4:30', ap: 'PM', title: 'Injury prevention, spotting, competition basics', block: 'Afternoon' },
  { time: '5:15', ap: 'PM', title: 'Q&A and certificates', block: 'Wrap' },
];

export const INCLUDES = [
  'Technique checklist (PDF)',
  'Sample 8–12 week strength programs',
  'FGIIT Certificate of Participation',
  'Access to the batch WhatsApp community',
];

// Every workshop's batches, so a combo can pick a date for each one. Keep in step with each page's WORKSHOP.batches
// and fg-api src/controllers/public/fgiit-workshop/catalog.js. Live seats come from the API when it answers.
export const WORKSHOP_DATES = {
  cupping: { short: 'Cupping & Recovery', batches: ['2027-01-10', '2027-02-14'] },
  peptide: { short: 'Peptide Science', batches: ['2027-01-17', '2027-02-21'] },
  strength: { short: 'Weightlifting & Powerlifting', batches: ['2027-01-24', '2027-02-28'] },
  nutrition: { short: 'Healthy Recipes', batches: ['2027-01-31', '2027-03-07'] },
};

export const COMBOS = [
  { id: 'all-4', workshops: ['cupping', 'peptide', 'strength', 'nutrition'], name: 'All 4 workshops', includes: 'Cupping · Peptide · Strength · Nutrition', price: 2499, was: 4000 },
];

export const FAQS = [
  { q: "I'm not a competitive lifter. Is this for me?", a: "Yes. If you train with a barbell or coach people who do, you'll lift and teach better after this day." },
  { q: 'What should I bring and wear?', a: 'Training clothes, flat shoes, a water bottle and a notebook. Belts and wrist wraps are optional. Equipment is provided.' },
  { q: 'Is lunch included?', a: "There's a 1-hour lunch break. Lunch isn't included in the fee." },
  { q: 'What certificate will I get?', a: 'An FGIIT Certificate of Participation with a unique ID you can verify.' },
  { q: 'Can I pay in parts or as a group?', a: 'No, the ₹599 fee is a single one-time payment at booking. Coming as 3 or more? Choose the number of seats when you book and each seat gets 10% off automatically. One payment covers everyone.' },
  { q: 'Can I get a refund?', a: "Fees are non-refundable, but if you can't attend, you can transfer your seat to a friend or move it to the next batch at no extra cost—just message us on WhatsApp before the workshop day." },
  { q: 'Where is the venue? Is there parking?', a: 'FGIIT Academy, Adajan, Surat (201-Time Square, Gaurav Path Road). The exact map and parking details are sent with your ticket.' },
  { q: 'Who do I contact for questions?', a: 'Tap the WhatsApp button anywhere on this page and our team will reply.' },
];
