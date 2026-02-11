// ============================================
// RESUME DATA - Edit this file to update your info
// ============================================

export const personalInfo = {
  name: "Aravind Kumar Reddy",
  fullName: "Aravind Kumar Reddy Karnati",
  email: "aravindkumarreddykarnati@gmail.com",
  phone: "+91 9392683294",
  location: "India",
  tagline: "Turning Data Into Decisions",
  roles: ["Data Analyst", "Power BI Specialist", "Python Developer"],
  resumeUrl: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_69292480f0cffb01a01418a8/7881d33ea_AravindKumarReddyResume.pdf",
  social: {
    linkedin: "https://www.linkedin.com/in/aravind-kumar-reddy-karnati-169799269/",
    github: "https://github.com/ARAVIND123Reddy",
  }
};

export const stats = [
  { value: '3+', label: 'Publications' },
  { value: '3', label: 'Major Awards' },
  { value: '2', label: 'InternShip' },
  { value: '4+', label: 'Projects' },
  { value: '8.03', label: 'CGPA' },
  
];

export const skillCategories = [
  {
    title: 'Programming',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    skills: ['Python', 'Java', 'SQL']
  },
  {
    title: 'Data & Analytics',
    color: 'from-indigo-500 to-purple-500',
    bgColor: 'bg-indigo-50',
    skills: ['Power BI', 'Tableau', 'Excel', 'Data Visualization']
  },
  {
    title: 'Machine Learning',
    color: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
    skills: ['Supervised Learning', 'Deep Learning', 'GANs', 'Predictive Modeling']
  },
  {
    title: 'Technologies',
    color: 'from-amber-500 to-orange-500',
    bgColor: 'bg-amber-50',
    skills: ['IoT', 'Cloud (OCI)', 'Data Science']
  },
  {
    title: 'Soft Skills',
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
    skills: ['Quick Learning', 'Time Management', 'Project Management', 'Communication']
  },
  {
    title: 'Analytical',
    color: 'from-rose-500 to-red-500',
    bgColor: 'bg-rose-50',
    skills: ['Analytical Mindset', 'Problem Solving', 'Data Interpretation', 'Client Reporting']
  }
];

export const certifications = [
  { name: 'Oracle Cloud Infrastructure Architect', abbr: 'OCI', color: 'yellow' },
  { name: 'Cisco Data Analytics', abbr: 'C', color: 'blue' },
  { name: 'Naukri Campus Aptitude 2025', abbr: 'N', color: 'green' },
  { name: 'AI Variant Internship Certificate',abbr:'AV', color:  'purple'},
];

export const projects = [
  {
    title: 'Big Mart Sales Prediction',
    category: 'Data Analytics',
    date: '2024',
    color: 'from-blue-500 to-indigo-600',
    description: 'Developed a machine learning regression model to forecast sales for different store outlets and improve inventory decisions.',
    impact: [
      'Built ML regression model to predict store sales with high accuracy',
      'Performed EDA using Pandas & Matplotlib to handle missing values and find key sales factors',
      'Provided insights on top-performing products and store types for better inventory management'
    ],
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'Matplotlib', 'Machine Learning']
  },

  {
    title: 'Smart Agriculture Yield Prediction',
    category: 'Machine Learning + IoT',
    date: '2024',
    color: 'from-green-500 to-emerald-600',
    description: 'Designed an intelligent agriculture prediction system using IoT sensor data and machine learning algorithms.',
    impact: [
      'Integrated IoT sensor data like soil moisture and temperature for prediction',
      'Applied Random Forest and Decision Tree algorithms for yield forecasting',
      'Enabled data-driven farming decisions to improve productivity and sustainability'
    ],
    tech: ['Python', 'IoT', 'Machine Learning', 'Data Analytics', 'Random Forest']
  },

  {
    title: 'Automated Disease Detection & Medication Tracking',
    category: 'AI / Healthcare',
    date: '2025',
    color: 'from-purple-500 to-pink-600',
    description: 'Developed an AI-powered healthcare system using BioGPT to predict diseases and validate prescriptions based on patient symptoms.',
    impact: [
      'Built symptom-based disease prediction model achieving 87% accuracy using BioGPT',
      'Performed data preprocessing, NLP-based symptom analysis, and feature engineering on healthcare datasets',
      'Designed prescription validation and medication tracing system to improve treatment safety and monitoring'
    ],
    tech: ['Python', 'BioGPT', 'NLP', 'Deep Learning', 'Healthcare AI']
  },

  {
    title: 'Zomato Data Analysis',
    category: 'Data Analytics',
    date: '2025',
    color: 'from-orange-500 to-red-600',
    description: 'Analyzed 10,000+ restaurant records using Python, Excel, and Power BI to extract meaningful business insights.',
    impact: [
      'Created interactive dashboards with KPIs like restaurants, cities, cuisines, ratings and cost',
      'Performed data cleaning, preprocessing and EDA to handle missing and duplicate data',
      'Generated insights on top cuisines, high-rated restaurants and city-wise performance for decision making'
    ],
    tech: ['Python', 'Excel', 'Power BI', 'Data Analytics', 'EDA']
  }
];


export const experiences = [
  {
    title: 'Data Analyst Intern',
    organization: 'AI Variant',
    location: 'Remote',
    date: 'Nov 2025 – Feb 2026 (3 Months)',
    description: 'Worked as a Data Analyst Intern on real-time hospitality and Zomato datasets to generate business insights and dashboards.',
    points: [
      'Analyzed hospitality and Zomato datasets (9500+ records) to extract meaningful business insights',
      'Improved reporting efficiency by 20% through data-driven analysis and visualization',
      'Performed data cleaning, preprocessing and validation using Python, SQL and Excel',
      'Built interactive Power BI dashboards with KPIs like Revenue, Occupancy Rate, Bookings and Cancellation Rate',
      'Conducted debugging, verification and quality checks to ensure 100% reporting accuracy before presentation'
    ]
  }
];


export const education = [
  {
    title: 'B.Tech in Computer Science',
    organization: 'Kalasalingam Academy of Research and Education',
    location: 'Virudhnagar, Tamil Nadu',
    date: '2021 – 2025',
    score: 'CGPA: 8.03/10.00'
  },
  {
    title: 'Intermediate',
    organization: 'Chaitanya Junior College',
    location: 'Nandigama, Andhra Pradesh',
    date: '2019 – 2021',
    score: '85.5%'
  },
  {
    title: '10th Standard',
    organization: 'ZPH High School',
    location: 'Kambhampadu, Andhra Pradesh',
    date: '2018 – 2019',
    score: 'CGPA: 9.2/10.00'
  }
];

export const publications = [
  {
    title: 'Customer Sales Analysis and Classification Using Machine Learning Algorithms',
    description: 'Research focused on applying machine learning algorithms for customer segmentation and sales pattern analysis to improve business decision-making.'
  },
  {
    title: 'Agriculture Yield Prediction Using Machine Learning Algorithms and IoT Sensors',
    description: 'Proposed an intelligent agriculture system integrating IoT sensor data and machine learning models for accurate crop yield prediction.'
  },
  {
    title: 'Automated Disease Detection and Medication Tracking System Using BioGPT',
    description: 'Developed an AI-powered healthcare framework leveraging BioGPT and NLP for symptom-based disease detection and prescription validation.'
  }
];


export const achievements = [
  {
    title: '1st Place - Project Competition',
    description: 'Winner of cash prize in project competition for innovative solution',
    place: 1
  },
  {
    title: '2nd Place - IEEE Paper Presentation',
    description: 'Chennai Institute of Technology, 2023',
    place: 2
  },
  {
    title: '3rd Place - IBM Hackathon',
    description: 'Recognized for creating an innovative technical solution',
    place: 3
  }
];