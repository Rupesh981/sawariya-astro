// Navigation
export const navigationLinks = [
  { label: 'Tests', href: '/tests' },
  { label: 'Packages', href: '/packages' },
  { label: 'About', href: '/about' },
  { label: 'Home Collection', href: '/home-collection' },
  { label: 'Team', href: '/team' },
  { label: 'Contact', href: '/contact' },
];

// Trust indicators
export const trustIndicators = [
  { icon: 'clock', title: '6-24h Reports', description: 'Fast turnaround for routine tests' },
  { icon: 'shield', title: 'NABL Accredited', description: 'ISO 15189 certified quality' },
  { icon: 'users', title: 'Expert Team', description: '20+ years combined experience' },
  { icon: 'map-pin', title: '7 Locations', description: 'Across Charkhi Dadri & Haryana' },
];

// About
export const aboutStats = [
  { value: '7', label: 'Facilities' },
  { value: '86+', label: 'Tests Available' },
  { value: '4', label: 'Expert Doctors' },
  { value: '6', label: 'Health Packages' },
];

export const aboutJourney = [
  { year: '2019', title: 'Founded', description: 'Started with a vision for accessible diagnostics in Charkhi Dadri' },
  { year: '2021', title: 'NABL Accreditation', description: 'Achieved ISO 15189 certification for quality standards' },
  { year: '2023', title: 'Medanta Rotation', description: 'Clinical rotation across 7 departments at Medanta Hospital' },
  { year: '2024', title: '7 Facilities', description: 'Expanded to 7 locations across Haryana serving 50k+ patients' },
];

// Services
export const services = [
  { title: 'Pathology', description: 'Complete blood count, biochemistry, hematology, and clinical pathology', icon: 'microscope', testsCount: 42 },
  { title: 'Biochemistry', description: 'Liver function, kidney function, lipid profile, cardiac markers', icon: 'flask-conical', testsCount: 28 },
  { title: 'Immunology', description: 'Hormone panels, tumor markers, infectious disease serology', icon: 'shield', testsCount: 16 },
];

// Team
export const team = [
  { name: 'Dr. Radhika Vashisth', role: 'Chief Pathologist', qualification: 'MBBS, MD (Pathology)', bio: 'Over 20 years of experience in clinical pathology and laboratory medicine.', image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&auto=format' },
  { name: 'Dr. Ankit Sangwan', role: 'Microbiologist', qualification: 'MSc, PhD (Microbiology)', bio: 'Expert in infectious disease diagnostics and antimicrobial testing.', image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&auto=format' },
  { name: 'Ms. Manisha Saini', role: 'Senior Medical Biochemist', qualification: 'MSc (Medical Biotechnology)', bio: 'Specialist in hormone analysis and metabolic disorders testing.', image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&auto=format' },
  { name: 'Mr. Vikas Sharma', role: 'Lab Technician', qualification: 'DMLT', bio: 'Skilled in sample processing and advanced laboratory techniques.', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=400&fit=crop&auto=format' },
];

// Contact info
export const contactInfo = {
  address: 'Opposite Bus Stand, Charkhi Dadri, Haryana - 127306',
  phone: '+91 83076 33852',
  whatsapp: '918307633852',
  email: 'sawariyadiagnostic@gmail.com',
  mapsLink: 'https://maps.app.goo.gl/xyz123',
  businessHours: {
    mondayToSaturday: '7:00 AM - 8:00 PM',
    sunday: '8:00 AM - 2:00 PM',
  },
};

// Home collection
export const homeCollection = {
  features: ['Flexible Timing', 'Hygienic Collection', 'On-time Arrival', 'Digital Reports', 'Free Consultation'],
  benefits: [
    { icon: 'shield', title: 'NABL Accredited Labs', description: 'Quality assurance you can trust' },
    { icon: 'check-circle', title: 'Vaccinated Phlebotomists', description: 'Safe and trained professionals' },
    { icon: 'clock', title: 'On-Time Guarantee', description: 'We respect your schedule' },
  ],
  faq: [
    { question: 'How does home collection work?', answer: 'Once you book a slot, our certified phlebotomist will arrive at your scheduled time, collect samples following strict hygiene protocols, and transport them to our lab for analysis.' },
    { question: 'Is home collection safe?', answer: 'Yes, we follow all WHO and ICMR guidelines for sample collection. Our staff uses PPE, sterile equipment, and maintains proper temperature control during transport.' },
    { question: 'What are the charges for home collection?', answer: 'Home collection service is free within Charkhi Dadri city limits. For areas outside the city, a nominal charge may apply based on distance.' },
    { question: 'How long does it take to get reports?', answer: 'Most routine tests are available within 6-24 hours. Specialized tests may take longer, and you will be informed at the time of sample collection.' },
    { question: 'Can I book for someone else?', answer: 'Yes, you can book a home collection for a family member or friend. Just provide their details during booking.' },
    { question: 'What tests are available for home collection?', answer: 'Most of our tests including blood tests, hormone panels, and health packages are available for home collection. Check individual test details for availability.' },
  ],
};

// Tests data
export const tests = [
  { id: 'cbc', name: 'Complete Blood Count (CBC)', category: 'blood', price: 300, originalPrice: 400, description: 'Comprehensive blood cell analysis including RBC, WBC, platelets, and hemoglobin levels.', parameters: ['Hemoglobin', 'RBC Count', 'WBC Count', 'Platelet Count', 'MCV', 'MCH', 'MCHC', 'RDW'], turnaroundTime: '6 hours', homeCollection: true, popular: true },
  { id: 'blood-group', name: 'Blood Group & Rh Factor', category: 'blood', price: 100, description: 'Determine ABO blood group and Rh factor for transfusion and pregnancy management.', parameters: ['ABO Group', 'Rh Factor'], turnaroundTime: '4 hours', homeCollection: true },
  { id: 'esr', name: 'ESR (Erythrocyte Sedimentation Rate)', category: 'blood', price: 100, originalPrice: 150, description: 'Measures inflammation in the body.', parameters: ['ESR'], turnaroundTime: '4 hours', homeCollection: true },
  { id: 'hba1c', name: 'HbA1c (Glycated Hemoglobin)', category: 'blood', price: 400, originalPrice: 500, description: 'Average blood glucose levels over 3 months for diabetes monitoring.', parameters: ['HbA1c'], turnaroundTime: '6 hours', homeCollection: true, popular: true },
  { id: 'glucose-fasting', name: 'Blood Glucose - Fasting', category: 'blood', price: 80, description: 'Fasting blood sugar level for diabetes screening.', parameters: ['Fasting Glucose'], turnaroundTime: '4 hours', homeCollection: true },
  { id: 'glucose-pp', name: 'Blood Glucose - Post Prandial', category: 'blood', price: 80, description: 'Blood sugar level 2 hours after meal.', parameters: ['Post Prandial Glucose'], turnaroundTime: '4 hours', homeCollection: true },
  { id: 'lipid-profile', name: 'Lipid Profile', category: 'blood', price: 500, originalPrice: 650, description: 'Complete cholesterol panel for cardiovascular risk assessment.', parameters: ['Total Cholesterol', 'HDL', 'LDL', 'VLDL', 'Triglycerides', 'Chol/HDL Ratio'], turnaroundTime: '6 hours', homeCollection: true, popular: true },
  { id: 'lft', name: 'Liver Function Test (LFT)', category: 'blood', price: 500, originalPrice: 650, description: 'Assesses liver health and function.', parameters: ['SGOT/AST', 'SGPT/ALT', 'Alkaline Phosphatase', 'Total Bilirubin', 'Direct Bilirubin', 'Total Protein', 'Albumin', 'A/G Ratio'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'kft', name: 'Kidney Function Test (KFT)', category: 'blood', price: 500, originalPrice: 650, description: 'Evaluates kidney function and electrolyte balance.', parameters: ['Blood Urea', 'Serum Creatinine', 'Uric Acid', 'Sodium', 'Potassium', 'Chloride', 'Calcium', 'Phosphorus'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'thyroid', name: 'Thyroid Profile (T3, T4, TSH)', category: 'hormone', price: 400, originalPrice: 500, description: 'Complete thyroid function assessment.', parameters: ['T3', 'T4', 'TSH'], turnaroundTime: '6 hours', homeCollection: true, popular: true },
  { id: 'tsh', name: 'TSH Ultra Sensitive', category: 'hormone', price: 250, description: 'Thyroid stimulating hormone for thyroid screening.', parameters: ['TSH'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'vitamin-d', name: 'Vitamin D (25-OH)', category: 'hormone', price: 1200, originalPrice: 1500, description: 'Vitamin D deficiency screening.', parameters: ['25-OH Vitamin D'], turnaroundTime: '24 hours', homeCollection: true, popular: true },
  { id: 'vitamin-b12', name: 'Vitamin B12', category: 'hormone', price: 800, originalPrice: 1000, description: 'Vitamin B12 deficiency screening.', parameters: ['Vitamin B12'], turnaroundTime: '24 hours', homeCollection: true },
  { id: 'hiv', name: 'HIV 1 & 2 Antibody', category: 'specialized', price: 300, description: 'HIV screening test.', parameters: ['HIV 1 & 2 Antibody'], turnaroundTime: '24 hours', homeCollection: true },
  { id: 'hbsag', name: 'HBsAg (Hepatitis B Surface Antigen)', category: 'specialized', price: 200, description: 'Hepatitis B screening.', parameters: ['HBsAg'], turnaroundTime: '24 hours', homeCollection: true },
  { id: 'hcv', name: 'Anti-HCV (Hepatitis C Antibody)', category: 'specialized', price: 400, description: 'Hepatitis C screening.', parameters: ['Anti-HCV'], turnaroundTime: '24 hours', homeCollection: true },
  { id: 'vdrl', name: 'VDRL (Syphilis)', category: 'specialized', price: 150, description: 'Syphilis screening test.', parameters: ['VDRL'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'dengue-ns1', name: 'Dengue NS1 Antigen', category: 'specialized', price: 600, description: 'Early dengue detection.', parameters: ['Dengue NS1 Antigen'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'dengue-igg-igm', name: 'Dengue IgG/IgM Antibody', category: 'specialized', price: 600, description: 'Dengue antibody detection.', parameters: ['Dengue IgG', 'Dengue IgM'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'typhoid', name: 'Widal Test (Typhoid)', category: 'specialized', price: 200, description: 'Typhoid fever diagnosis.', parameters: ['TO Antigen', 'TH Antigen', 'AO Antigen', 'AH Antigen'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'crp', name: 'CRP (C-Reactive Protein)', category: 'specialized', price: 300, description: 'Inflammation marker.', parameters: ['CRP'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'ra-factor', name: 'RA Factor (Rheumatoid Arthritis)', category: 'specialized', price: 300, description: 'Rheumatoid arthritis screening.', parameters: ['RA Factor'], turnaroundTime: '6 hours', homeCollection: true },
  { id: 'aslo', name: 'ASLO (Anti-Streptolysin O)', category: 'specialized', price: 300, description: 'Recent streptococcal infection marker.', parameters: ['ASLO'], turnaroundTime: '6 hours', homeCollection: true },
];

// Packages
export const packages = [
  { id: 'basic-health', name: 'Basic Health Checkup', price: 999, originalPrice: 1500, description: 'Essential health screening for adults', tests: ['CBC', 'Blood Glucose (F)', 'Lipid Profile', 'LFT', 'KFT', 'Uric Acid', 'TSH'], recommended: false, popular: false },
  { id: 'full-body', name: 'Full Body Checkup', price: 2499, originalPrice: 3500, description: 'Comprehensive health assessment', tests: ['CBC', 'Blood Glucose (F/PP)', 'HbA1c', 'Lipid Profile', 'LFT', 'KFT', 'Thyroid Profile', 'Vitamin D', 'Vitamin B12', 'Uric Acid', 'CRP', 'Urine Routine'], recommended: true, popular: true },
  { id: 'diabetes', name: 'Diabetes Care Package', price: 1299, originalPrice: 1800, description: 'Complete diabetes monitoring', tests: ['Blood Glucose (F/PP)', 'HbA1c', 'Lipid Profile', 'KFT', 'LFT', 'Urine Microalbumin', 'Vitamin D', 'Vitamin B12'], recommended: false, popular: false },
  { id: 'women-wellness', name: 'Women Wellness Package', price: 1999, originalPrice: 2800, description: 'Tailored health checkup for women', tests: ['CBC', 'Blood Glucose (F)', 'Lipid Profile', 'Thyroid Profile', 'Vitamin D', 'Vitamin B12', 'Calcium', 'TSH', 'FSH', 'LH', 'Prolactin', 'Urine Routine'], recommended: false, popular: true },
  { id: 'senior-citizen', name: 'Senior Citizen Package', price: 2199, originalPrice: 3000, description: 'Comprehensive screening for 60+', tests: ['CBC', 'Blood Glucose (F/PP)', 'HbA1c', 'Lipid Profile', 'LFT', 'KFT', 'Thyroid Profile', 'Vitamin D', 'Vitamin B12', 'Calcium', 'PSA (Male)', 'CRP', 'ECG', 'Chest X-Ray'], recommended: true, popular: false },
  { id: 'pre-employment', name: 'Pre-Employment Package', price: 799, originalPrice: 1200, description: 'Standard pre-employment screening', tests: ['CBC', 'Blood Glucose (F)', 'LFT', 'KFT', 'Lipid Profile', 'HIV', 'HBsAg', 'HCV', 'Urine Routine', 'Chest X-Ray'], recommended: false, popular: false },
];

// Testimonials
export const testimonials = [
  { name: 'Priya Sharma', location: 'Charkhi Dadri', rating: 5, text: 'Excellent service! Home collection was on time, phlebotomist was professional and gentle. Reports received within 8 hours. Highly recommended!' },
  { name: 'Rajesh Kumar', location: 'Bhiwani', rating: 5, text: 'Best diagnostic lab in the area. NABL accredited quality at affordable prices. Staff is courteous and knowledgeable.' },
  { name: 'Sunita Devi', location: 'Jhajjar', rating: 5, text: 'Booked full body checkup for my parents. Home collection team was amazing with elderly patients. Digital reports are easy to understand.' },
];