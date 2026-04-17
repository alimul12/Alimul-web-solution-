import { Service, Template, Stat, Testimonial, PricingPlan, Experience } from './types';

export const STATS: Stat[] = [
  { label: 'Cloud Infrastructure Deployments', value: '450+' },
  { label: 'Enterprise Security Audits', value: '100%' },
  { label: 'Avg Conversion Lift', value: '+62%' },
  { label: 'Global Data Centers', value: '12' },
];

export const PARTNER_LOGOS = [
  { name: 'Amazon Web Services', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg' },
  { name: 'Google Cloud', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg' },
  { name: 'Stripe', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg' },
  { name: 'OpenAI', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4d/OpenAI_Logo.svg' },
];

export const METHODOLOGY = [
  {
    step: '01',
    title: 'Discovery & Audit',
    description: 'We deep-dive into your business metrics, user behavior, and market positioning to identify high-leverage growth opportunities.',
  },
  {
    step: '02',
    title: 'Strategic Architecture',
    description: 'Our architects design a bespoke digital ecosystem focused on seamless user journeys and automated revenue capture.',
  },
  {
    step: '03',
    title: 'High-Fidelity Engineering',
    description: 'We build with industrial-grade tools, ensuring your platform is fast, secure, and horizontally scalable.',
  },
  {
    step: '04',
    title: 'Optimization & Scaling',
    description: 'Continuous A/B testing and data-driven iterations to squeeze every drop of ROI from your digital assets.',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'landing-page',
    title: 'Landing Page Design',
    description: 'High-converting landing pages tailored for your specific business goals.',
    icon: 'Layout',
  },
  {
    id: 'sales-funnel',
    title: 'Sales Funnel System',
    description: 'Automated systems that guide your prospects from awareness to purchase.',
    icon: 'Filter',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Websites',
    description: 'Scalable online stores built for performance and seamless shopping experiences.',
    icon: 'ShoppingBag',
  },
  {
    id: 'agency-web',
    title: 'Agency Websites',
    description: 'Professional portfolios and service pages for creative and technical agencies.',
    icon: 'Briefcase',
  },
  {
    id: 'saas-landing',
    title: 'SaaS Landing Pages',
    description: 'Optimized conversion paths for software-as-a-service products.',
    icon: 'Cpu',
  },
  {
    id: 'facebook-ads',
    title: 'Facebook Ads Specialist',
    description: 'Scaling brands with targeted Meta ad campaigns and precision conversion tracking.',
    icon: 'Target',
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing Systems',
    description: 'Automated email flows that nurture leads and drive repeat sales.',
    icon: 'Mail',
  },
  {
    id: 'whatsapp-lead',
    title: 'WhatsApp Lead Systems',
    description: 'Direct-to-chat integration to capture and convert leads instantly.',
    icon: 'MessageCircle',
  },
];

export const CATEGORIES = [
  'All',
  'Doctor',
  'Restaurant',
  'Real Estate',
  'Gym',
  'Salon',
  'Lawyer',
  'Travel',
  'Auto',
  'Electronics',
  'Education'
];

export const TEMPLATES: Template[] = [
  {
    id: 'medical-pro',
    title: 'Precision Care Clinic',
    description: 'Clean, professional medical interface with telemedicine capability and zero-latency scheduling.',
    category: 'Doctor',
    image: 'https://images.pexels.com/photos/3844581/pexels-photo-3844581.jpeg',
    demoUrl: 'https://medical-clinic-demo.vercel.app/',
  },
  {
    id: 'chef-special',
    title: 'Savor & Soul Cafe',
    description: 'Atmospheric, photo-driven culinary experience with integrated inventory management.',
    category: 'Restaurant',
    image: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg',
    demoUrl: 'https://swish-restaurant.vercel.app/',
  },
  {
    id: 'luxury-realestate',
    title: 'Skyline Estates',
    description: 'Ultra-modern real estate engine with high-dynamic range gallery and agent automation.',
    category: 'Real Estate',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
    demoUrl: 'https://real-estate-listings-pro.vercel.app/',
  },
  {
    id: 'fitness-elite',
    title: 'Apex Performance Gym',
    description: 'Bold, high-contrast fitness portal with dark-mode UI and immersive training videos.',
    category: 'Gym',
    image: 'https://images.pexels.com/photos/4164765/pexels-photo-4164765.jpeg',
    demoUrl: 'https://fitness-gym-landing.vercel.app/',
  },
  {
    id: 'spa-retreat',
    title: 'Lumina Wellness Spa',
    description: 'Ethereal, content-heavy wellness architecture with seamless booking flows.',
    category: 'Salon',
    image: 'https://images.pexels.com/photos/3993444/pexels-photo-3993444.jpeg',
    demoUrl: 'https://wellness-spa-template.vercel.app/',
  },
  {
    id: 'legal-authority',
    title: 'Juris Associates',
    description: 'Sophisticated legal firm architecture with case vaults & client portals.',
    category: 'Lawyer',
    image: 'https://images.pexels.com/photos/4427613/pexels-photo-4427613.jpeg',
    demoUrl: 'https://legal-agency.vercel.app/',
  },
  {
    id: 'wanderlust-travel',
    title: 'Nomad Voyages',
    description: 'Breathtaking travel itineraries with dynamic booking & AI assistance.',
    category: 'Travel',
    image: 'https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg',
    demoUrl: 'https://globe-travel-agency.vercel.app/',
  },
  {
    id: 'auto-garage-pro',
    title: 'Torque Automotive',
    description: 'Professional garage management with appointment slots & history tracking.',
    category: 'Auto',
    image: 'https://images.pexels.com/photos/190574/pexels-photo-190574.jpeg',
    demoUrl: 'https://car-repair-template.vercel.app/',
  },
  {
    id: 'tech-store',
    title: 'Volt Electronics',
    description: 'Advanced e-commerce engine with real-time inventory & bulk checkout.',
    category: 'Electronics',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg',
    demoUrl: 'https://nextjs-commerce.vercel.app/',
  },
  {
    id: 'edu-platform',
    title: 'Zenith Academy',
    description: 'Complete LMS for schools and centers with grade & curriculum tracking.',
    category: 'Education',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
    demoUrl: 'https://education-template.vercel.app/',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'CEO, Flux Digital',
    content: 'Website redesign increased leads by 2x within the first month. Excellent work!',
    rating: 5,
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
  },
  {
    id: '2',
    name: 'David Chen',
    role: 'Founder, EcomFlow',
    content: 'High-quality design and fast delivery. The funnel they built for us is converting at 15%.',
    rating: 5,
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
  },
  {
    id: '3',
    name: 'Emma Williams',
    role: 'Marketing Manager, GrowthScale',
    content: 'Best ROI investment for our business this year. The team understands conversion psychology.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
  },
  {
    id: '4',
    name: 'Robert Wilson',
    role: 'Director, TechCore',
    content: 'The enterprise architecture they built for us is rock solid. Uptime and performance are incredible.',
    rating: 5,
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
  },
  {
    id: '5',
    name: 'Sophia Martinez',
    role: 'Owner, Bloom Boutique',
    content: 'Our conversion rates tripled after migrating to their E-commerce system. Highly recommended!',
    rating: 5,
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
  },
  {
    id: '6',
    name: 'Michael Brown',
    role: 'Founder, AutoLink',
    content: 'The custom automation and WhatsApp lead system is a game changer for our sales team.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    price: '$297',
    features: ['1 Landing Page', 'Mobile Responsive', 'WhatsApp Integration', 'Lead Form', '5 Days Support'],
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    price: '$797',
    features: ['Full Conversion Website', 'Sales Funnel Integration', 'SEO Optimization', 'Analytics Setup', '30 Days Support'],
    cta: 'Select Growth',
    highlighted: true,
  },
  {
    name: 'Authority',
    price: '$1497+',
    features: ['Complete Funnel System', 'Custom Automation', 'A/B Testing Setup', 'Priority Support', 'Growth Strategy Call'],
    cta: 'Contact for Authority',
  },
];

export const EXPERIENCE_TIMELINE: Experience[] = [
  {
    role: 'Lead Project Architect',
    company: 'Alimul Web Solution',
    period: '2022 - Present',
    description: 'Directing the digital transformation of 100+ businesses through high-fidelity web systems and automated funnel architectures.',
  },
  {
    role: 'Senior Executive',
    company: 'hypedynamo.shop',
    period: '2024 - Present',
    description: 'Leading marketing strategy and operational excellence for a dynamic e-commerce platform.',
  },
  {
    role: 'Digital Marketing Associate',
    company: 'International Marketing Projects',
    period: '2024 - Present',
    description: 'Managing lead growth campaigns for global clients across multiple niches.',
  },
  {
    role: 'Facebook Ads Specialist',
    company: 'Freelance / Projects',
    period: '2023 - Present',
    description: 'Scaling ROI through advanced audience targeting and ad creative optimization.',
  },
  {
    role: 'Google Ads Specialist',
    company: 'Freelance / Agency Clients',
    period: '2023 - 2024',
    description: 'Focused on PPC, SEO, and CPC optimization to maximize ROI for business owners.',
  },
  {
    role: 'Website Design & Development',
    company: 'Alimul Web Solution',
    period: '2022 - Present',
    description: 'Crafting premium, high-converting web architectures and user experiences.',
  },
  {
    role: 'Email Marketing Specialist',
    company: 'Direct Clients',
    period: '2022 - Present',
    description: 'Building automated nurturing systems that convert cold leads into loyal customers.',
  },
  {
    role: 'Support Officer',
    company: 'Genex Infosys',
    period: '2022 - 2023',
    description: 'Provided technical support and customer success guidance in a fast-paced environment.',
  },
];

export const GROWTH_FEATURES = [
  'A/B Testing Ready',
  'SEO Optimized Structure',
  'WhatsApp Conversion System',
  'Lead Funnel Integration',
  'Trust & Review Blocks',
  'Mobile-first UX',
];
