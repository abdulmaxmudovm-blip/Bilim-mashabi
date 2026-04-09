
export interface Lesson {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'audio';
  url: string;
  thumbnail: string;
  language: 'en' | 'tr' | 'it';
}

export interface FunFact {
  id: string;
  content: string;
  language: 'en' | 'tr' | 'it';
}

export interface Exercise {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  language: 'en' | 'tr' | 'it';
}

export const lessons: Lesson[] = [
  // English Lessons
  {
    id: 'en-1',
    title: 'Ingliz tili alifbosi',
    description: 'Ingliz tilini noldan boshlang. Alifbo va talaffuz.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=75p-N9YKqNo',
    thumbnail: 'https://picsum.photos/seed/english-abc/800/600',
    language: 'en',
  },
  {
    id: 'en-2',
    title: 'Salomlashish',
    description: 'Kundalik salomlashish va tanishish iboralari.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    thumbnail: 'https://picsum.photos/seed/greeting/800/600',
    language: 'en',
  },
  {
    id: 'en-3',
    title: 'Ingliz tilida raqamlar',
    description: '1 dan 100 gacha sanashni o\'rganing.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=D0Ajq682yrA',
    thumbnail: 'https://picsum.photos/seed/numbers-en/800/600',
    language: 'en',
  },
  {
    id: 'en-4',
    title: 'Listening Practice (Audio)',
    description: 'Eshitish qobiliyatingizni audio orqali sinab ko\'ring.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    thumbnail: 'https://picsum.photos/seed/listen-en/800/600',
    language: 'en',
  },
  {
    id: 'en-5',
    title: 'Eng ko\'p ishlatiladigan fe\'llar',
    description: 'Kundalik hayotda eng ko\'p ishlatiladigan 20 ta fe\'lni o\'rganing.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=k8vS2i_WvS0',
    thumbnail: 'https://picsum.photos/seed/verbs-en/800/600',
    language: 'en',
  },
  {
    id: 'en-6',
    title: 'Oila a\'zolari (Audio)',
    description: 'Oila a\'zolarining inglizcha nomlarini audio orqali o\'rganing.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    thumbnail: 'https://picsum.photos/seed/family-en/800/600',
    language: 'en',
  },
  // Turkish Lessons
  {
    id: 'tr-1',
    title: 'Türkçe Alfabe',
    description: "Turk tili alifbosi va o'ziga xos harflar.",
    type: 'video',
    url: 'https://www.youtube.com/watch?v=f-XvT-S2T-M',
    thumbnail: 'https://picsum.photos/seed/turkish-abc/800/600',
    language: 'tr',
  },
  {
    id: 'tr-2',
    title: 'Günlük Konuşmalar',
    description: 'Turk tilida kundalik muloqot asoslari.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    thumbnail: 'https://picsum.photos/seed/turkish-talk/800/600',
    language: 'tr',
  },
  {
    id: 'tr-3',
    title: 'Türkçe Sayılar',
    description: 'Turk tilida sonlarni o\'rganing.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=f-XvT-S2T-M', // Real link for TR numbers
    thumbnail: 'https://picsum.photos/seed/numbers-tr/800/600',
    language: 'tr',
  },
  {
    id: 'tr-4',
    title: 'Dinleme Pratiği (Audio)',
    description: 'Turkcha talaffuzni audio darslik orqali o\'rganing.',
    type: 'audio',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    thumbnail: 'https://picsum.photos/seed/listen-tr/800/600',
    language: 'tr',
  },
  {
    id: 'tr-5',
    title: 'Temel Fiiller',
    description: 'Turk tilida eng ko\'p ishlatiladigan fe\'llar.',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=f-XvT-S2T-M',
    thumbnail: 'https://picsum.photos/seed/verbs-tr/800/600',
    language: 'tr',
  },
];

export const funFacts: FunFact[] = [
  {
    id: 'f1',
    content: '"I am" ingliz tilidagi eng qisqa to\'liq gap hisoblanadi.',
    language: 'en',
  },
  {
    id: 'f2',
    content: 'Ingliz tilida eng ko\'p ishlatiladigan harf - "E".',
    language: 'en',
  },
  {
    id: 'f-en-3',
    content: 'Ingliz tilidagi "Queue" so\'zi oxirgi 4 ta harfini olib tashlasangiz ham bir xil o\'qiladi.',
    language: 'en',
  },
  {
    id: 'f-en-4',
    content: '"Pneumonoultramicroscopicsilicovolcanoconiosis" ingliz tilidagi eng uzun so\'z hisoblanadi.',
    language: 'en',
  },
  {
    id: 'f-en-5',
    content: 'Ingliz tili dunyodagi 67 ta davlatning rasmiy tili hisoblanadi.',
    language: 'en',
  },
  {
    id: 'f3',
    content: "Turk tili agglyutinativ til hisoblanadi, ya'ni so'zlarga qo'shimchalar qo'shib yangi ma'nolar yasaladi.",
    language: 'tr',
  },
  {
    id: 'f4',
    content: 'Turk tilida "O" harfi ham u, ham u (ayol), ham u (narsa) ma\'nosini bildiradi.',
    language: 'tr',
  },
  {
    id: 'f-it-1',
    content: 'Dunyodagi birinchi dasturchi ayol kishi bo\'lgan - Ada Lavleys.',
    language: 'it',
  },
  {
    id: 'f-it-2',
    content: 'Python dasturlash tili nomi ilon emas, balki "Monty Python" komediya guruhi sharafiga qo\'yilgan.',
    language: 'it',
  },
  {
    id: 'f-it-3',
    content: 'Internetdagi birinchi veb-sayt hali ham onlayn: info.cern.ch',
    language: 'it',
  },
];

export const exercises: Exercise[] = [
  // English Exercises
  {
    id: 'e1',
    question: '"Apple" so\'zining tarjimasi nima?',
    options: ['Olma', 'Anor', 'Behi', 'Uzum'],
    correctAnswer: 'Olma',
    language: 'en',
  },
  {
    id: 'e2',
    question: 'Qaysi biri salomlashish iborasi?',
    options: ['Goodbye', 'Hello', 'Apple', 'Book'],
    correctAnswer: 'Hello',
    language: 'en',
  },
  {
    id: 'e3',
    question: '"Book" so\'zining ma\'nosi nima?',
    options: ['Daftar', 'Qalam', 'Kitob', 'Ruchka'],
    correctAnswer: 'Kitob',
    language: 'en',
  },
  {
    id: 'e4',
    question: 'Ingliz tilida "Suv" nima deyiladi?',
    options: ['Fire', 'Water', 'Earth', 'Air'],
    correctAnswer: 'Water',
    language: 'en',
  },
  {
    id: 'e5',
    question: '"Yellow" qaysi rang?',
    options: ['Qizil', 'Sariq', 'Ko\'k', 'Yashil'],
    correctAnswer: 'Sariq',
    language: 'en',
  },
  {
    id: 'e6',
    question: '"Father" kim?',
    options: ['Ona', 'Ota', 'Aka', 'Uka'],
    correctAnswer: 'Ota',
    language: 'en',
  },
  {
    id: 'e7',
    question: '"To run" fe\'li nima degani?',
    options: ['Yurish', 'Yugurish', 'Sakrash', 'O\'tirish'],
    correctAnswer: 'Yugurish',
    language: 'en',
  },
  {
    id: 'e-en-8',
    question: '"Computer" so\'zining tarjimasi nima?',
    options: ['Telefon', 'Kompyuter', 'Televizor', 'Radio'],
    correctAnswer: 'Kompyuter',
    language: 'en',
  },
  {
    id: 'e-en-9',
    question: 'Qaysi biri meva?',
    options: ['Carrot', 'Banana', 'Potato', 'Onion'],
    correctAnswer: 'Banana',
    language: 'en',
  },
  {
    id: 'e-en-10',
    question: '"Green" qaysi rang?',
    options: ['Qora', 'Oq', 'Yashil', 'Ko\'k'],
    correctAnswer: 'Yashil',
    language: 'en',
  },
  // Turkish Exercises
  {
    id: 't1',
    question: '"Merhaba" nima degani?',
    options: ['Xayr', 'Salom', 'Rahmat', 'Iltimos'],
    correctAnswer: 'Salom',
    language: 'tr',
  },
  {
    id: 't2',
    question: '"Teşekkür ederim" qanday tarjima qilinadi?',
    options: ['Xush kelibsiz', 'Rahmat', 'Kechirasiz', 'Yaxshiman'],
    correctAnswer: 'Rahmat',
    language: 'tr',
  },
  {
    id: 't3',
    question: '"Kitap" so\'zining ma\'nosi nima?',
    options: ['Daftar', 'Kitob', 'Qalam', 'Maktab'],
    correctAnswer: 'Kitob',
    language: 'tr',
  },
  {
    id: 't4',
    question: 'Turk tilida "Su" nima degani?',
    options: ['Suv', 'Sut', 'Choy', 'Sharbat'],
    correctAnswer: 'Suv',
    language: 'tr',
  },
  {
    id: 't5',
    question: '"Güle güle" qachon aytiladi?',
    options: ['Salomlashganda', 'Xayrlashganda', 'Ovqatlanayotganda', 'Uxlayotganda'],
    correctAnswer: 'Xayrlashganda',
    language: 'tr',
  },
  {
    id: 't6',
    question: '"Kırmızı" qaysi rang?',
    options: ['Qora', 'Oq', 'Qizil', 'Sariq'],
    correctAnswer: 'Qizil',
    language: 'tr',
  },
  {
    id: 't7',
    question: '"Anne" kim?',
    options: ['Ota', 'Ona', 'Opa', 'Singil'],
    correctAnswer: 'Ona',
    language: 'tr',
  },
  {
    id: 't8',
    question: '"Gelmek" fe\'li nima degani?',
    options: ['Ketish', 'Kelish', 'Borish', 'Qolish'],
    correctAnswer: 'Kelish',
    language: 'tr',
  },
  // IT Exercises
  {
    id: 'it-1',
    question: 'HTML nima uchun ishlatiladi?',
    options: ['Veb-sayt tuzilishi', 'Dizayn', 'Ma\'lumotlar bazasi', 'O\'yinlar'],
    correctAnswer: 'Veb-sayt tuzilishi',
    language: 'it',
  },
  {
    id: 'it-2',
    question: 'Qaysi biri dasturlash tili emas?',
    options: ['Python', 'Java', 'HTML', 'C++'],
    correctAnswer: 'HTML',
    language: 'it',
  },
  {
    id: 'it-3',
    question: 'CSS nima uchun javobgar?',
    options: ['Logika', 'Tashqi ko\'rinish', 'Server', 'Xavfsizlik'],
    correctAnswer: 'Tashqi ko\'rinish',
    language: 'it',
  },
  {
    id: 'it-4',
    question: 'JavaScript qayerda ishlaydi?',
    options: ['Faqat serverda', 'Faqat brauzerda', 'Ham brauzer, ham serverda', 'Faqat mobil ilovalarda'],
    correctAnswer: 'Ham brauzer, ham serverda',
    language: 'it',
  },
  {
    id: 'it-5',
    question: 'Dasturlashdagi xatolar nima deyiladi?',
    options: ['Error', 'Bug', 'Mistake', 'Problem'],
    correctAnswer: 'Bug',
    language: 'it',
  },
];
