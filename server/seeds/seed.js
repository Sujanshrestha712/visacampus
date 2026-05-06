const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const User = require('../models/User');
const University = require('../models/University');
const Testimonial = require('../models/Testimonial');
const Carousel = require('../models/Carousel');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for seeding...');

        // Clear existing data
        await Promise.all([
            User.deleteMany(),
            University.deleteMany(),
            Testimonial.deleteMany(),
            Carousel.deleteMany()
        ]);
        console.log('Cleared existing data');

        // Create admin user
        await User.create({
            name: 'Admin',
            email: 'admin@visacampus.com',
            password: 'admin123',
            role: 'admin'
        });
        console.log('Admin user created: admin@visacampus.com / admin123');

        // Seed universities
        const universities = [
            {
                name: 'University of Oxford',
                country: 'United Kingdom',
                city: 'Oxford',
                description: 'The University of Oxford is a collegiate research university in Oxford, England. It is the oldest university in the English-speaking world and has a rich academic heritage spanning over 900 years.',
                courses: ['Computer Science', 'Medicine', 'Law', 'Business', 'Engineering', 'Mathematics'],
                fees: { min: 25000, max: 45000, currency: 'GBP' },
                ranking: 1,
                scholarships: { available: true, details: 'Rhodes Scholarship, Clarendon Fund, and various college-specific scholarships' },
                website: 'https://www.ox.ac.uk',
                intake: ['September', 'January'],
                requirements: 'IELTS 7.0+, Strong academic record, Statement of Purpose',
                featured: true
            },
            {
                name: 'University of Toronto',
                country: 'Canada',
                city: 'Toronto',
                description: 'The University of Toronto is a globally top-ranked public research university in Toronto, Ontario, Canada. Established in 1827, it is one of the most prestigious universities in North America.',
                courses: ['Engineering', 'Business', 'Computer Science', 'Arts', 'Medicine', 'Data Science'],
                fees: { min: 20000, max: 55000, currency: 'CAD' },
                ranking: 18,
                scholarships: { available: true, details: 'Lester B. Pearson International Scholarship, University of Toronto Scholars Program' },
                website: 'https://www.utoronto.ca',
                intake: ['September', 'January', 'May'],
                requirements: 'IELTS 6.5+, Transcripts, Letters of Recommendation',
                featured: true
            },
            {
                name: 'University of Melbourne',
                country: 'Australia',
                city: 'Melbourne',
                description: 'The University of Melbourne is a public research university located in Melbourne, Australia. Founded in 1853, it is Australia\'s second-oldest university and consistently ranks among the top universities globally.',
                courses: ['Business', 'Engineering', 'Arts', 'Science', 'Law', 'Architecture'],
                fees: { min: 30000, max: 50000, currency: 'AUD' },
                ranking: 14,
                scholarships: { available: true, details: 'Melbourne International Undergraduate Scholarship, Graduate Research Scholarships' },
                website: 'https://www.unimelb.edu.au',
                intake: ['February', 'July'],
                requirements: 'IELTS 6.5+, Academic transcripts, CV',
                featured: true
            },
            {
                name: 'Technical University of Munich',
                country: 'Germany',
                city: 'Munich',
                description: 'The Technical University of Munich (TUM) is a research university with campuses in Munich, Germany. It is one of the largest universities in Germany and consistently ranked among Europe\'s top universities.',
                courses: ['Engineering', 'Computer Science', 'Natural Sciences', 'Medicine', 'Architecture'],
                fees: { min: 250, max: 3000, currency: 'EUR' },
                ranking: 30,
                scholarships: { available: true, details: 'DAAD Scholarships, Deutschlandstipendium, TUM Foundation Fellowships' },
                website: 'https://www.tum.de',
                intake: ['October', 'April'],
                requirements: 'IELTS 6.5+ or TestDaF, Academic transcripts',
                featured: true
            },
            {
                name: 'National University of Singapore',
                country: 'Singapore',
                city: 'Singapore',
                description: 'The National University of Singapore is a national research university in Singapore. It is the oldest and most prestigious university in Singapore.',
                courses: ['Business', 'Computing', 'Engineering', 'Law', 'Medicine', 'Design'],
                fees: { min: 15000, max: 40000, currency: 'SGD' },
                ranking: 8,
                scholarships: { available: true, details: 'NUS Global Merit Scholarship, ASEAN Undergraduate Scholarship' },
                website: 'https://www.nus.edu.sg',
                intake: ['August', 'January'],
                requirements: 'IELTS 6.5+, SAT/ACT scores, Portfolio for specific programs',
                featured: true
            },
            {
                name: 'Harvard University',
                country: 'United States',
                city: 'Cambridge, MA',
                description: 'Harvard University is a private Ivy League research university in Cambridge, Massachusetts. Established in 1636, it is the oldest institution of higher education in the United States.',
                courses: ['Business', 'Law', 'Medicine', 'Engineering', 'Arts & Sciences', 'Public Health'],
                fees: { min: 50000, max: 75000, currency: 'USD' },
                ranking: 3,
                scholarships: { available: true, details: 'Harvard Financial Aid Program — need-based aid covering up to 100% of costs' },
                website: 'https://www.harvard.edu',
                intake: ['September'],
                requirements: 'SAT/ACT, TOEFL 100+, Essays, Recommendations, Extracurriculars',
                featured: true
            },
            {
                name: 'University of Auckland',
                country: 'New Zealand',
                city: 'Auckland',
                description: 'The University of Auckland is the largest university in New Zealand and is ranked as the top university in the country. Located in Auckland, it offers a wide range of programs.',
                courses: ['Engineering', 'Business', 'Health Sciences', 'Arts', 'Science', 'Education'],
                fees: { min: 28000, max: 45000, currency: 'NZD' },
                ranking: 68,
                scholarships: { available: true, details: 'University of Auckland International Student Excellence Scholarship' },
                website: 'https://www.auckland.ac.nz',
                intake: ['February', 'July'],
                requirements: 'IELTS 6.0+, Academic transcripts',
                featured: false
            },
            {
                name: 'ETH Zurich',
                country: 'Switzerland',
                city: 'Zurich',
                description: 'ETH Zurich is a public research university in Zurich, Switzerland. It is consistently ranked among the top universities in the world, particularly for science and technology.',
                courses: ['Engineering', 'Computer Science', 'Physics', 'Chemistry', 'Mathematics', 'Architecture'],
                fees: { min: 1200, max: 1500, currency: 'CHF' },
                ranking: 7,
                scholarships: { available: true, details: 'ETH Zurich Excellence Scholarship & Opportunity Programme (ESOP)' },
                website: 'https://ethz.ch',
                intake: ['September', 'February'],
                requirements: 'Strong academic record, GRE for some programs, English/German proficiency',
                featured: false
            },
            {
                name: 'University of British Columbia',
                country: 'Canada',
                city: 'Vancouver',
                description: 'The University of British Columbia is a public research university with campuses in Vancouver and Kelowna, British Columbia. It is consistently ranked among the top 40 universities in the world.',
                courses: ['Engineering', 'Sciences', 'Business', 'Arts', 'Forestry', 'Kinesiology'],
                fees: { min: 25000, max: 50000, currency: 'CAD' },
                ranking: 34,
                scholarships: { available: true, details: 'International Major Entrance Scholarships, Outstanding International Student Award' },
                website: 'https://www.ubc.ca',
                intake: ['September', 'January'],
                requirements: 'IELTS 6.5+, Academic transcripts, Personal Profile',
                featured: false
            },
            {
                name: 'Nanyang Technological University',
                country: 'Singapore',
                city: 'Singapore',
                description: 'Nanyang Technological University is a public research university in Singapore. Consistently ranked among the top universities globally, NTU excels in engineering and technology.',
                courses: ['Engineering', 'Business', 'Sciences', 'Humanities', 'Medicine', 'Art & Design'],
                fees: { min: 15000, max: 38000, currency: 'SGD' },
                ranking: 12,
                scholarships: { available: true, details: 'Nanyang Scholarship, CN Yang Scholars Programme' },
                website: 'https://www.ntu.edu.sg',
                intake: ['August', 'January'],
                requirements: 'IELTS 6.0+, SAT/ACT, Academic transcripts',
                featured: false
            },
            {
                name: 'Kyoto University',
                country: 'Japan',
                city: 'Kyoto',
                description: 'Kyoto University is a national university and one of Japan\'s oldest and most prestigious universities. It has produced numerous Nobel laureates and is known for its free academic culture.',
                courses: ['Science', 'Engineering', 'Medicine', 'Agriculture', 'Economics', 'Informatics'],
                fees: { min: 4800, max: 8000, currency: 'USD' },
                ranking: 33,
                scholarships: { available: true, details: 'MEXT Scholarship, Kyoto University International Education Program scholarships' },
                website: 'https://www.kyoto-u.ac.jp/en',
                intake: ['April', 'October'],
                requirements: 'Japanese proficiency (JLPT N1/N2) or English proficiency, Research proposal for graduate programs',
                featured: false
            },
            {
                name: 'University of Sydney',
                country: 'Australia',
                city: 'Sydney',
                description: 'The University of Sydney is an Australian public research university in Sydney, Australia. Founded in 1850, it is the oldest university in Australia and is ranked among the top 20 in the world.',
                courses: ['Business', 'Engineering', 'Health Sciences', 'Arts', 'Education', 'Architecture'],
                fees: { min: 35000, max: 55000, currency: 'AUD' },
                ranking: 19,
                scholarships: { available: true, details: 'Sydney Scholars Award, Vice-Chancellor\'s International Scholarships' },
                website: 'https://www.sydney.edu.au',
                intake: ['February', 'August'],
                requirements: 'IELTS 6.5+, Academic transcripts, Personal statement',
                featured: false
            }
        ];

        await University.insertMany(universities);
        console.log(`${universities.length} universities seeded`);

        // Seed testimonials
        const testimonials = [
            {
                name: 'Priya Sharma',
                university: 'University of Oxford',
                country: 'United Kingdom',
                message: 'Visa Campus made my dream of studying at Oxford a reality. Their guidance through the entire application and visa process was exceptional. I couldn\'t have done it without them!',
                rating: 5,
                isActive: true
            },
            {
                name: 'Rajan Thapa',
                university: 'University of Toronto',
                country: 'Canada',
                message: 'The team at Visa Campus provided incredible support from university selection to visa approval. Their knowledge of Canadian universities is unmatched. Highly recommended!',
                rating: 5,
                isActive: true
            },
            {
                name: 'Anita Gurung',
                university: 'University of Melbourne',
                country: 'Australia',
                message: 'I was confused about which university to choose in Australia. Visa Campus helped me find the perfect program that matched my career goals. Now I\'m living my dream in Melbourne!',
                rating: 5,
                isActive: true
            },
            {
                name: 'Sunil Maharjan',
                university: 'Technical University of Munich',
                country: 'Germany',
                message: 'Studying in Germany was always my dream because of the low tuition fees. Visa Campus guided me through the complex German application process seamlessly.',
                rating: 4,
                isActive: true
            },
            {
                name: 'Kavita Poudel',
                university: 'Harvard University',
                country: 'United States',
                message: 'From SAT preparation guidance to scholarship applications, Visa Campus was with me every step of the way. Their dedication to student success is truly remarkable.',
                rating: 5,
                isActive: true
            }
        ];

        await Testimonial.insertMany(testimonials);
        console.log(`${testimonials.length} testimonials seeded`);

        // Seed carousel items
        const carousels = [
            {
                title: 'Your Gateway to World-Class Education',
                subtitle: 'Study abroad with expert guidance from Visa Campus. We help you choose the right university and navigate the visa process.',
                ctaText: 'Get Started',
                ctaLink: '/contact',
                order: 1,
                isActive: true
            },
            {
                title: 'Explore 500+ Universities Worldwide',
                subtitle: 'Find the perfect university that matches your academic goals and budget across 25+ countries.',
                ctaText: 'Search Universities',
                ctaLink: '/universities',
                order: 2,
                isActive: true
            },
            {
                title: 'Scholarship Opportunities Available',
                subtitle: 'Let us help you find and apply for scholarships that can fund up to 100% of your education abroad.',
                ctaText: 'Learn More',
                ctaLink: '/services',
                order: 3,
                isActive: true
            }
        ];

        await Carousel.insertMany(carousels);
        console.log(`${carousels.length} carousel items seeded`);

        console.log('\n✅ Database seeded successfully!');
        console.log('Admin Login: admin@visacampus.com / admin123\n');

        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seedData();
