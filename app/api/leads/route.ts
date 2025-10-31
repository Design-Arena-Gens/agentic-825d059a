import { NextResponse } from 'next/server';

interface InstagramPage {
  id: number;
  username: string;
  displayName: string;
  followers: string;
  description: string;
  category: string;
  location: string;
  website?: string;
  email?: string;
}

const beautyStartups: InstagramPage[] = [
  {
    id: 1,
    username: 'plumgoodness',
    displayName: 'Plum Goodness',
    followers: '1.2M',
    description: 'Vegan, cruelty-free beauty brand offering skincare and makeup products made with natural ingredients.',
    category: 'Vegan Beauty',
    location: 'Mumbai, India',
    website: 'https://plumgoodness.com',
    email: 'hello@plumgoodness.com'
  },
  {
    id: 2,
    username: 'mcaffeineofficial',
    displayName: 'mCaffeine',
    followers: '890K',
    description: 'India\'s first caffeinated personal care brand. Caffeine-powered skincare, haircare, and body care.',
    category: 'Caffeine Beauty',
    location: 'Delhi, India',
    website: 'https://mcaffeine.com',
    email: 'care@mcaffeine.com'
  },
  {
    id: 3,
    username: 'sugarcosmetics',
    displayName: 'SUGAR Cosmetics',
    followers: '2.1M',
    description: 'Bold, vibrant makeup for the modern Indian woman. Cruelty-free and high-performance cosmetics.',
    category: 'Color Cosmetics',
    location: 'Mumbai, India',
    website: 'https://sugarcosmetics.com',
    email: 'hello@sugarcosmetics.com'
  },
  {
    id: 4,
    username: 'mamaearth',
    displayName: 'Mamaearth',
    followers: '1.8M',
    description: 'Toxin-free beauty and baby care products. Made with natural ingredients for the whole family.',
    category: 'Natural Beauty',
    location: 'Gurugram, India',
    website: 'https://mamaearth.in',
    email: 'care@mamaearth.in'
  },
  {
    id: 5,
    username: 'purplle',
    displayName: 'Purplle',
    followers: '1.5M',
    description: 'Your one-stop beauty destination. Curating the best beauty and wellness products.',
    category: 'Beauty Retail',
    location: 'Mumbai, India',
    website: 'https://purplle.com',
    email: 'support@purplle.com'
  },
  {
    id: 6,
    username: 'nykaabeauty',
    displayName: 'Nykaa Beauty',
    followers: '3.2M',
    description: 'India\'s largest beauty retailer. Shop makeup, skincare, haircare, and wellness products.',
    category: 'Beauty Retail',
    location: 'Mumbai, India',
    website: 'https://nykaa.com',
    email: 'care@nykaa.com'
  },
  {
    id: 7,
    username: 'themancompany',
    displayName: 'The Man Company',
    followers: '650K',
    description: 'Premium men\'s grooming products. Natural, chemical-free personal care for modern men.',
    category: 'Men\'s Grooming',
    location: 'New Delhi, India',
    website: 'https://themancompany.com',
    email: 'hello@themancompany.com'
  },
  {
    id: 8,
    username: 'minimalistskincare',
    displayName: 'Minimalist',
    followers: '780K',
    description: 'Honest skincare with transparent ingredient lists. Science-backed formulations at accessible prices.',
    category: 'Clinical Skincare',
    location: 'Jaipur, India',
    website: 'https://beminimalist.co',
    email: 'support@beminimalist.co'
  },
  {
    id: 9,
    username: 'dotandkey',
    displayName: 'Dot & Key',
    followers: '520K',
    description: 'Korean beauty inspired skincare. Clinically proven ingredients for Indian skin.',
    category: 'K-Beauty',
    location: 'Mumbai, India',
    website: 'https://dotandkey.com',
    email: 'hello@dotandkey.com'
  },
  {
    id: 10,
    username: 'earthrhythm',
    displayName: 'Earth Rhythm',
    followers: '410K',
    description: 'Sustainable, eco-conscious beauty brand. Zero-waste packaging and natural formulations.',
    category: 'Sustainable Beauty',
    location: 'Mumbai, India',
    website: 'https://earthrhythm.com',
    email: 'hello@earthrhythm.com'
  },
  {
    id: 11,
    username: 'juicychemistry',
    displayName: 'Juicy Chemistry',
    followers: '380K',
    description: 'Certified organic skincare and haircare. 100% natural, toxin-free beauty products.',
    category: 'Organic Beauty',
    location: 'Bangalore, India',
    website: 'https://juicychemistry.com',
    email: 'hello@juicychemistry.com'
  },
  {
    id: 12,
    username: 'foxtale',
    displayName: 'Foxtale',
    followers: '340K',
    description: 'Science-backed skincare for real results. Dermatologist-tested formulations.',
    category: 'Derma Skincare',
    location: 'Mumbai, India',
    website: 'https://foxtalebrand.com',
    email: 'hello@foxtalebrand.com'
  },
  {
    id: 13,
    username: 'fixderma',
    displayName: 'Fixderma',
    followers: '290K',
    description: 'Dermatology-driven skincare solutions. Clinical formulations for various skin concerns.',
    category: 'Dermatology',
    location: 'Delhi, India',
    website: 'https://fixderma.com',
    email: 'info@fixderma.com'
  },
  {
    id: 14,
    username: 'deconstruct_skincare',
    displayName: 'Deconstruct',
    followers: '310K',
    description: 'Clean, effective skincare. Simplified formulations with active ingredients.',
    category: 'Clean Beauty',
    location: 'Mumbai, India',
    website: 'https://deconstructskincare.com',
    email: 'hello@deconstructskincare.com'
  },
  {
    id: 15,
    username: 'disguise_cosmetics',
    displayName: 'Disguise Cosmetics',
    followers: '270K',
    description: 'Color cosmetics brand for bold, confident looks. Trendy makeup at affordable prices.',
    category: 'Color Cosmetics',
    location: 'Mumbai, India',
    website: 'https://disguisecosmetics.com',
    email: 'hello@disguisecosmetics.com'
  },
  {
    id: 16,
    username: 'reequil',
    displayName: 'Re\'equil',
    followers: '320K',
    description: 'Dermatologist co-created skincare. Science-backed solutions for sensitive skin.',
    category: 'Derma Skincare',
    location: 'Bangalore, India',
    website: 'https://reequil.com',
    email: 'support@reequil.com'
  },
  {
    id: 17,
    username: 'wowskinscience',
    displayName: 'WOW Skin Science',
    followers: '450K',
    description: 'Science-backed natural beauty products. Paraben and sulfate-free formulations.',
    category: 'Natural Beauty',
    location: 'Mumbai, India',
    website: 'https://wowskinsciense.com',
    email: 'care@buywow.in'
  },
  {
    id: 18,
    username: 'soulflower_india',
    displayName: 'Soulflower',
    followers: '230K',
    description: 'Aromatherapy and natural wellness products. Essential oils and organic skincare.',
    category: 'Aromatherapy',
    location: 'Mumbai, India',
    website: 'https://soulflower.biz',
    email: 'info@soulflower.biz'
  },
  {
    id: 19,
    username: 'purebeautyco',
    displayName: 'Pure Beauty Co',
    followers: '180K',
    description: 'Ayurvedic beauty brand with modern formulations. Heritage meets innovation.',
    category: 'Ayurvedic Beauty',
    location: 'Jaipur, India',
    website: 'https://purebeautyco.in'
  },
  {
    id: 20,
    username: 'thedermacompany',
    displayName: 'The Derma Co',
    followers: '580K',
    description: 'Dermatologist-designed skincare at accessible prices. Clinical actives for real results.',
    category: 'Derma Skincare',
    location: 'Gurugram, India',
    website: 'https://thedermaco.com',
    email: 'support@thedermaco.com'
  },
  {
    id: 21,
    username: 'biotique_india',
    displayName: 'Biotique',
    followers: '620K',
    description: 'Ayurvedic beauty and wellness. Time-tested herbal formulations.',
    category: 'Ayurvedic Beauty',
    location: 'Delhi, India',
    website: 'https://biotique.com',
    email: 'care@biotique.com'
  },
  {
    id: 22,
    username: 'khadinatural',
    displayName: 'Khadi Natural',
    followers: '310K',
    description: 'Herbal and natural beauty products. Traditional Ayurvedic formulations.',
    category: 'Herbal Beauty',
    location: 'Mumbai, India',
    website: 'https://khadinatural.com'
  },
  {
    id: 23,
    username: 'fernsnpetals_beauty',
    displayName: 'Ferns N Petals Beauty',
    followers: '190K',
    description: 'Luxury beauty and skincare products. Premium formulations for discerning customers.',
    category: 'Luxury Beauty',
    location: 'New Delhi, India',
    website: 'https://fnp.com'
  },
  {
    id: 24,
    username: 'bebeautiful_india',
    displayName: 'Be Beautiful',
    followers: '210K',
    description: 'Professional makeup and beauty tools. Quality products for makeup enthusiasts.',
    category: 'Beauty Tools',
    location: 'Mumbai, India',
    website: 'https://bebeautiful.in'
  },
  {
    id: 25,
    username: 'soultree',
    displayName: 'SoulTree',
    followers: '280K',
    description: 'Certified organic Ayurvedic beauty. Pure, natural, and eco-friendly products.',
    category: 'Organic Ayurveda',
    location: 'Mumbai, India',
    website: 'https://soultree.in',
    email: 'care@soultree.in'
  },
  {
    id: 26,
    username: 'organicharvest_official',
    displayName: 'Organic Harvest',
    followers: '250K',
    description: 'India\'s first certified organic beauty brand. Pure, safe, and effective products.',
    category: 'Organic Beauty',
    location: 'Delhi, India',
    website: 'https://organicharvest.in'
  },
  {
    id: 27,
    username: 'skinella_india',
    displayName: 'Skinella',
    followers: '170K',
    description: 'Affordable skincare solutions. Simple, effective products for daily care.',
    category: 'Affordable Skincare',
    location: 'Mumbai, India',
    website: 'https://skinella.com'
  },
  {
    id: 28,
    username: 'myloglam',
    displayName: 'MyGlamm',
    followers: '1.4M',
    description: 'Beauty and personal care brand. Makeup, skincare, and wellness products.',
    category: 'Beauty Brand',
    location: 'Mumbai, India',
    website: 'https://myglamm.com',
    email: 'care@myglamm.com'
  },
  {
    id: 29,
    username: 'pilgrim_india',
    displayName: 'Pilgrim',
    followers: '420K',
    description: 'Korean beauty inspired skincare for Indian skin. Clean, effective formulations.',
    category: 'K-Beauty',
    location: 'Mumbai, India',
    website: 'https://pilgrimproducts.com',
    email: 'hello@pilgrimproducts.com'
  },
  {
    id: 30,
    username: 'manmatters',
    displayName: 'Man Matters',
    followers: '380K',
    description: 'Men\'s wellness and grooming solutions. Backed by science, designed for results.',
    category: 'Men\'s Grooming',
    location: 'Gurugram, India',
    website: 'https://manmatters.com',
    email: 'support@manmatters.com'
  },
  {
    id: 31,
    username: 'beardhood',
    displayName: 'Beardhood',
    followers: '240K',
    description: 'Premium beard care products. Natural oils and grooming essentials for bearded men.',
    category: 'Beard Care',
    location: 'Delhi, India',
    website: 'https://beardhood.in',
    email: 'hello@beardhood.in'
  },
  {
    id: 32,
    username: 'ustraa',
    displayName: 'Ustraa',
    followers: '530K',
    description: 'Men\'s grooming brand. Quality products for the modern Indian man.',
    category: 'Men\'s Grooming',
    location: 'Bangalore, India',
    website: 'https://ustraa.com',
    email: 'support@ustraa.com'
  },
  {
    id: 33,
    username: 'bombayshavingcompany',
    displayName: 'Bombay Shaving Company',
    followers: '710K',
    description: 'Premium men\'s grooming essentials. Shaving and skincare products.',
    category: 'Men\'s Grooming',
    location: 'Mumbai, India',
    website: 'https://bombayshavingcompany.com',
    email: 'hello@bombayshavingcompany.com'
  },
  {
    id: 34,
    username: 'aegte',
    displayName: 'Aegte',
    followers: '160K',
    description: 'Himalayan beauty secrets. Natural skincare and haircare from the mountains.',
    category: 'Natural Beauty',
    location: 'Mumbai, India',
    website: 'https://aegte.com'
  },
  {
    id: 35,
    username: 'rivona_naturals',
    displayName: 'Rivona Naturals',
    followers: '195K',
    description: 'Handmade natural beauty products. Artisanal skincare and wellness.',
    category: 'Handmade Beauty',
    location: 'Pune, India',
    website: 'https://rivonaturals.com'
  },
  {
    id: 36,
    username: 'aaranyaa',
    displayName: 'Aaranyaa',
    followers: '140K',
    description: 'Forest-based natural beauty. Sustainable and eco-friendly products.',
    category: 'Eco Beauty',
    location: 'Bangalore, India',
    website: 'https://aaranyaa.com'
  },
  {
    id: 37,
    username: 'vedix_hair',
    displayName: 'Vedix',
    followers: '360K',
    description: 'Customized Ayurvedic haircare. Personalized solutions based on your dosha.',
    category: 'Ayurvedic Haircare',
    location: 'Bangalore, India',
    website: 'https://vedix.com',
    email: 'support@vedix.com'
  },
  {
    id: 38,
    username: 'traya_health',
    displayName: 'Traya Health',
    followers: '280K',
    description: 'Holistic hair health solutions. Combining Ayurveda, dermatology, and nutrition.',
    category: 'Hair Health',
    location: 'Mumbai, India',
    website: 'https://traya.health',
    email: 'care@traya.health'
  },
  {
    id: 39,
    username: 'skinkraft',
    displayName: 'SkinKraft',
    followers: '310K',
    description: 'Customized skincare powered by AI. Personalized formulations for your skin.',
    category: 'Personalized Skincare',
    location: 'Bangalore, India',
    website: 'https://skinkraft.com',
    email: 'support@skinkraft.com'
  },
  {
    id: 40,
    username: 'luxuralifestyle',
    displayName: 'Luxura Lifestyle',
    followers: '130K',
    description: 'Luxury skincare and beauty products. Premium formulations for radiant skin.',
    category: 'Luxury Skincare',
    location: 'Mumbai, India',
    website: 'https://luxuralifestyle.com'
  },
  {
    id: 41,
    username: 'nathabitat',
    displayName: 'Nat Habit',
    followers: '175K',
    description: 'Organic baby care and beauty. Safe, natural products for the whole family.',
    category: 'Organic Care',
    location: 'Delhi, India',
    website: 'https://nathabit.com'
  },
  {
    id: 42,
    username: 'soulflowerindia',
    displayName: 'Soulflower India',
    followers: '220K',
    description: 'Coldpressed oils and aromatherapy. Natural wellness and beauty.',
    category: 'Natural Oils',
    location: 'Mumbai, India',
    website: 'https://soulflower.biz'
  },
  {
    id: 43,
    username: 'sage_apothecary',
    displayName: 'Sage Apothecary',
    followers: '155K',
    description: 'Botanical skincare blends. Handcrafted with love and natural ingredients.',
    category: 'Botanical Beauty',
    location: 'Bangalore, India',
    website: 'https://sageapothecary.in'
  },
  {
    id: 44,
    username: 'forestessentials',
    displayName: 'Forest Essentials',
    followers: '890K',
    description: 'Luxury Ayurvedic beauty brand. Ancient recipes with rare natural ingredients.',
    category: 'Luxury Ayurveda',
    location: 'New Delhi, India',
    website: 'https://forestessentialsindia.com',
    email: 'care@forestessentialsindia.com'
  },
  {
    id: 45,
    username: 'kayabeauty',
    displayName: 'Kaya Beauty',
    followers: '480K',
    description: 'Dermatologist-backed skincare solutions. Clinical beauty treatments and products.',
    category: 'Clinical Beauty',
    location: 'Mumbai, India',
    website: 'https://kayabeauty.com',
    email: 'care@kayabeauty.com'
  },
  {
    id: 46,
    username: 'blissofearth',
    displayName: 'Bliss of Earth',
    followers: '190K',
    description: 'Natural superfoods and wellness products. Beauty from within.',
    category: 'Wellness Beauty',
    location: 'Delhi, India',
    website: 'https://blissofearth.com'
  },
  {
    id: 47,
    username: 'indulgeo',
    displayName: 'Indulgeo',
    followers: '145K',
    description: 'Handmade natural soaps and beauty products. Artisanal skincare.',
    category: 'Handmade Soaps',
    location: 'Bangalore, India',
    website: 'https://indulgeo.in'
  },
  {
    id: 48,
    username: 'ayouthveda',
    displayName: 'Ayouthveda',
    followers: '210K',
    description: 'Modern Ayurvedic skincare. Ancient wisdom, modern formulations.',
    category: 'Modern Ayurveda',
    location: 'Mumbai, India',
    website: 'https://ayouthveda.com',
    email: 'hello@ayouthveda.com'
  },
  {
    id: 49,
    username: 'bodywise',
    displayName: 'Bodywise',
    followers: '330K',
    description: 'Women\'s health and wellness. Personalized beauty and health solutions.',
    category: 'Women\'s Wellness',
    location: 'Bangalore, India',
    website: 'https://bebodywise.com',
    email: 'hello@bebodywise.com'
  },
  {
    id: 50,
    username: 'purearth_beauty',
    displayName: 'Pure Earth Beauty',
    followers: '165K',
    description: 'Earth-friendly beauty products. Sustainable, cruelty-free, and effective.',
    category: 'Sustainable Beauty',
    location: 'Pune, India',
    website: 'https://pureearthbeauty.in'
  }
];

export async function GET() {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  return NextResponse.json({
    leads: beautyStartups,
    count: beautyStartups.length
  });
}
