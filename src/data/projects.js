export const personalInfo = {
  name: 'Akash Jadhav',
  roleLine: 'Data Science & Software Engineering Student',
  handle: 'akash.jadhav',
  location: 'India',
  email: 'akashjadhav6025@gmail.com',
  github: 'https://github.com/akash6025',
  linkedin: 'https://in.linkedin.com/in/akash-jadhav-9326662b0',
  resumeUrl: '/Akash__Jadhav_Master.pdf',
  headlineLine:
    'I build data pipelines, ML models, LLM apps, and full-stack products.',
  contactLine:
    'Open to internships and full-time roles. Reach out about data, ML, or software projects.',
  aboutText:
    "I'm a final-year B.Tech student in Computer Science & Engineering (Data Science) at KIT's College of Engineering, Kolhapur (2027). I work across data analytics, machine learning, and full-stack development, and I like turning raw data and ideas into working products. My projects include a RAG-based insurance policy verifier, an NLP complaint classifier, and a real-time canteen platform with AI demand forecasting. I'm looking for data, ML/AI, and software engineering roles where I can keep building and learning.",
};

// Role-specific resume dropdown options.
// Place matching PDFs inside /public (or keep /Akash_Jadhav_Resume.pdf as default).
export const resumeVersions = [
  { label: 'Software Engineer', file: '/Akash__Jadhav_Master.pdf' },
  { label: 'Data Analyst', file: '/Akash__Jadhav_Master.pdf' },
  { label: 'Data Scientist', file: '/Akash__Jadhav_Master.pdf' },
  { label: 'ML Engineer', file: '/Akash__Jadhav_Master.pdf' },
  { label: 'AI Engineer', file: '/Akash__Jadhav_Master.pdf' },
];

export const projectCategories = [
  { id: 'all', label: 'All' },
  { id: 'swe', label: 'Full-Stack' },
  { id: 'ai', label: 'ML & LLM' },
  { id: 'analytics', label: 'Data Analytics' },
];

export const projects = [
  {
    id: 'smart-canteen',
    title: 'Smart Canteen Management System',
    subtitle: 'Full-Stack · Socket.io · Gemini Demand Forecasting',
    category: 'swe',
    categoryLabel: 'Full-Stack',
    metricBadge: '~24.8% ↓ spoilage',
    summary:
      'Real-time, role-based canteen platform with online payments and AI demand forecasting.',
    bullets: [
      'Four portals: Customer, Cashier POS, Kitchen Display System, and Admin',
      'Sub-second live order tracking with Socket.io',
      'Razorpay UPI/QR payments with GST calculation and PDF invoices',
      'Forecasting and inventory engine with Google Gemini, reducing ingredient spoilage by ~24.8%',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'Razorpay', 'Gemini API'],
    github: 'https://github.com/akash6025/canteen-management-system',
    demo: 'https://smart-canteen-jade.vercel.app',
  },
  {
    id: 'insureverify-rag',
    title: 'InsureVerify RAG – Insurance Policy Verifier',
    subtitle: 'LLM App · Hybrid BM25 + Pinecone · Guardrails',
    category: 'ai',
    categoryLabel: 'ML & LLM',
    metricBadge: '17 pytest tests',
    summary:
      'Chat app that checks insurance policy PDFs and returns a verdict with citations.',
    bullets: [
      'Verdicts: Covered, Excluded, Conditional, or Insufficient Evidence',
      'Hybrid search combining BM25 and embeddings in Pinecone, preserving clause codes like 4.2(b)',
      'Two guardrails: a score gate before the LLM and a citation check after it',
      '17 pytest tests and LangSmith tracing',
    ],
    tech: ['Python', 'LangChain', 'Pinecone', 'Groq', 'Hugging Face', 'Streamlit'],
    github: 'https://github.com/akash6025/Insurance-Policy-Claim-Coverage-Verifier',
    demo: 'https://insurance-policy-claim-coverage-verifier.streamlit.app/', // Paste your live Streamlit URL here when ready
  },
  {
    id: 'fintech-triage',
    title: 'Fintech Customer Complaint Triage',
    subtitle: '6-Class NLP Classifier · FastAPI · Docker',
    category: 'ai',
    categoryLabel: 'ML & LLM',
    metricBadge: '0.8448 acc · 0.95 ms',
    summary:
      'NLP classifier that routes customer complaints into 6 categories.',
    bullets: [
      'Built on CFPB data: 619K+ records scanned, 13.5K+ narratives used',
      'Compared three models: TF-IDF + Logistic Regression (0.8448 accuracy, 0.95 ms latency), BiLSTM, and DistilBERT (0.8350 accuracy)',
      'Deployed as a Dockerized FastAPI service with a Streamlit dashboard, including batch CSV routing',
    ],
    tech: ['Python', 'TensorFlow/Keras', 'DistilBERT', 'FastAPI', 'Streamlit', 'Docker'],
    github: 'https://github.com/akash6025/fintech-complaint-triage',
    demo: 'https://fintech-complaint-triage-11111.streamlit.app/', // Paste your live demo URL here when ready
  },
  {
    id: 'mandi-analytics',
    title: 'Mandi Price Seasonality & Supply-Shock Analytics',
    subtitle: 'Data Analytics · 737K+ Rows ETL · Power BI',
    category: 'analytics',
    categoryLabel: 'Data Analytics',
    metricBadge: '2.52× swing',
    summary:
      'Shows when farm commodity prices peak and spike, so sellers can pick better windows.',
    bullets: [
      'ETL pipeline turning 737K+ raw Agmarknet rows into a 28.7K-row Maharashtra star schema (108 markets, 22 districts)',
      'SQL window functions for seasonality, 30-day volatility, and supply-shock detection',
      'Power BI dashboard: Onion prices swing 1.98× (Nov peak vs. Apr trough), Tomato 2.52× (Apr vs. Oct)',
    ],
    tech: ['Python', 'PostgreSQL', 'SQL', 'Power BI', 'DAX', 'pytest'],
    github: 'https://github.com/akash6025/Mandi-price-Analytics',
    demo: null,
  },
  {
    id: 'cnc-mlops',
    title: 'CNC Predictive Maintenance (MLOps)',
    subtitle: 'MLOps Pipeline · MLflow · Docker · AWS S3',
    category: 'ai',
    categoryLabel: 'ML & LLM',
    metricBadge: '0.756 F1',
    summary:
      'End-to-end pipeline that predicts machine failures from sensor data.',
    bullets: [
      '10,000 sensor records with ~3.4% failures; data leakage removed and drift checks added',
      'Tuned 5 models, tracked in MLflow; Gradient Boosting reached 0.756 F1',
      'Flask app in Docker with GitHub Actions CI/CD and AWS S3 model sync',
    ],
    tech: ['Python', 'Scikit-learn', 'MLflow', 'Flask', 'Docker', 'MongoDB', 'AWS'],
    github: 'https://github.com/akash6025/predictive_maintenance_system',
    demo: null,
  },
  {
    id: 'nyc-taxi',
    title: 'NYC Taxi KPI Anomaly Detection',
    subtitle: 'ML & Analytics · 12.86M Trips · LightGBM',
    category: 'analytics',
    categoryLabel: 'Data Analytics',
    metricBadge: '5.54% MAPE',
    summary:
      'Finds unusual drops in taxi demand and explains where they came from.',
    bullets: [
      '12.86M trips in PostgreSQL; LightGBM forecaster at 5.54% MAPE vs. a 10.51% baseline',
      'Three-detector anomaly ensemble; flagged the Feb 13, 2024 storm (33.66% fewer trips), with 90.1% of it traced to Manhattan',
      'FastAPI, Docker Compose, 61 tests, and GitHub Actions CI',
    ],
    tech: ['Python', 'PostgreSQL', 'LightGBM', 'FastAPI', 'Docker'],
    github: 'https://github.com/akash6025/nyc-taxi-kpi-anomaly-rca',
    demo: null,
  },
];

export const moreProjects = [
  {
    title: 'BarPOS',
    desc: 'Spring Boot POS app with 54 REST APIs, WebSockets, and a React Native app',
    github: 'https://github.com/akash6025/barpos-app',
  },
  {
    title: 'Agentic AI Assistant',
    desc: 'local voice assistant with a LangGraph agent and a custom MCP server',
    github: 'https://github.com/akash6025/Ai-assistant-',
  },
  {
    title: 'E-Commerce Sales Analytics',
    desc: '4-page Power BI dashboard on 118K+ records',
    github: 'https://github.com/akash6025/ecommerce-sales-analytics-dashboard',
  },
  {
    title: 'CampusHire',
    desc: 'placement portal with a multi-round eligibility engine and an AI resume matcher',
    github: 'https://github.com/akash6025',
  },
  {
    title: 'Blood Bank Management System',
    desc: 'Spring Boot and PostgreSQL',
    github: 'https://github.com/akash6025/blood-bank-system',
  },
  {
    title: 'ApnaGhar',
    desc: 'real estate app for web and Android',
    github: 'https://github.com/akash6025/ApnaGhar',
  },
];

export const skillGroups = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['Python', 'SQL', 'Java', 'JavaScript', 'C'],
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    items: ['Pandas', 'Matplotlib', 'EDA', 'Power BI', 'DAX', 'ETL', 'Star Schema', 'SQL Window Functions'],
  },
  {
    id: 'ml-ai',
    title: 'ML & AI',
    items: ['Scikit-learn', 'TensorFlow/Keras', 'DistilBERT', 'LightGBM', 'Time-Series Forecasting', 'LangChain', 'RAG', 'Pinecone'],
  },
  {
    id: 'mlops-backend',
    title: 'MLOps & Backend',
    items: ['FastAPI', 'Flask', 'Node.js', 'Express', 'Spring Boot', 'REST APIs', 'Docker', 'MLflow', 'GitHub Actions'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React', 'HTML', 'CSS'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: ['Git', 'GitHub', 'Jupyter', 'pytest'],
  },
];

export const education = [
  {
    degree: 'B.Tech, CSE (Data Science)',
    school: "KIT's College of Engineering, Kolhapur",
    period: '2023 – 2027',
    score: 'CGPA 8.1',
  },
  {
    degree: 'HSC (12th)',
    school: 'Chate Jr. College, Kolhapur',
    period: '2021 – 2023',
    score: '71.67%',
  },
  {
    degree: 'SSC (10th)',
    school: 'Shri V. J. Deshmukh Highschool, Kolhapur',
    period: '2020 – 2021',
    score: '85.80%',
  },
];

export const certifications = [
  { title: 'Full Stack Web Development', issuer: 'Udemy', url: null },
  { title: 'Data Science Bootcamp', issuer: 'Udemy', url: null },
  { title: 'Machine Learning using Python', issuer: 'Simplilearn', url: null },
  { title: 'Google Cloud Career Launchpad: Data Analytics', issuer: 'Google Cloud', url: null },
  { title: 'Python for Data Science', issuer: 'Cognitive Class', url: null },
];
