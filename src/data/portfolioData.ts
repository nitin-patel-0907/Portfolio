import { Project, SkillItem, Certificate, Milestone } from '../types';

export const PERSONAL_INFO = {
  name: 'Nitin Patel',
  initials: 'NP',
  role: 'AI & Machine Learning Student / Software Developer',
  tagline: 'Building intelligent systems with data, machine learning, and software.',
  bio: 'I am an Artificial Intelligence and Machine Learning student dedicated to designing efficient predictive models, scalable data pipelines, and intelligent web applications. My work bridges statistical modeling, software engineering best practices, and practical business impact.',
  email: 'nitinpatel7337@gmail.com',
  github: 'https://github.com/nitin-patel-0907',
  linkedin: 'https://www.linkedin.com/in/nitin-patel-0b484738a',
  location: 'Available for Internships & Full-time Roles (2026)',
  status: 'Open to AI/ML & Software Engineering Roles',
  metrics: {
    projectsCompleted: '12+',
    modelAccuracyAvg: '93.5%',
    coreLanguages: 'Python, SQL, JS',
    specialization: 'Supervised ML, Data Engineering, REST APIs'
  }
};

export const PILLARS = [
  {
    watermark: 'ML',
    title: 'MACHINE LEARNING',
    description: 'Building, tuning, and evaluating statistical predictive models using Python, Scikit-learn, and reproducible validation pipelines for high inference accuracy.',
    details: ['Supervised Learning & Classification', 'Feature Engineering & PCA', 'Cross-Validation & Hyperparameter Tuning', 'Model Evaluation & Metric Analysis']
  },
  {
    watermark: 'DA',
    title: 'DATA & ANALYTICS',
    description: 'Working with SQL, Pandas, and NumPy for structured data analysis. Extracting actionable signals through exploratory analysis, anomaly detection, and visualization.',
    details: ['Complex SQL Queries & Indexing', 'Pandas & NumPy Pipelines', 'Data Cleansing & Transformation', 'Interactive Dashboards & EDA']
  },
  {
    watermark: 'DEV',
    title: 'SOFTWARE DEV',
    description: 'Building clean web applications, RESTful APIs, and integrating intelligent ML features directly into responsive, production-ready full-stack software.',
    details: ['Modern Frontend (React & TS)', 'API Integration & FastAPI/Express', 'Git & Agile Workflows', 'Clean Architecture & Testing']
  }
];

export const SKILLS_DATA: SkillItem[] = [
  // USING NOW
  {
    name: 'PYTHON',
    category: 'now',
    iconType: 'python',
    proficiencyLevel: 'Advanced',
    description: 'Core language for ML modeling, data structures, automation scripts, and backend services.',
    color: '#387EB8'
  },
  {
    name: 'SQL',
    category: 'now',
    iconType: 'sql',
    proficiencyLevel: 'Advanced',
    description: 'Relational database schema design, multi-table joins, aggregations, window functions, and indexing.',
    color: '#00758F'
  },
  {
    name: 'PANDAS',
    category: 'now',
    iconType: 'pandas',
    proficiencyLevel: 'Advanced',
    description: 'High-performance tabular data manipulation, cleaning, time-series analysis, and transformations.',
    color: '#150458'
  },
  {
    name: 'NUMPY',
    category: 'now',
    iconType: 'numpy',
    proficiencyLevel: 'Advanced',
    description: 'Vectorized mathematical computing, matrix operations, and multi-dimensional tensor processing.',
    color: '#4DABCF'
  },
  {
    name: 'SCIKIT-LEARN',
    category: 'now',
    iconType: 'scikit',
    proficiencyLevel: 'Proficient',
    description: 'Classification, regression, clustering, model selection, metrics computation, and preprocessing pipelines.',
    color: '#F7931E'
  },
  {
    name: 'GIT & GITHUB',
    category: 'now',
    iconType: 'git',
    proficiencyLevel: 'Proficient',
    description: 'Version control, branching strategies, collaborative pull requests, and CI/CD basics.',
    color: '#F05032'
  },
  {
    name: 'JAVASCRIPT',
    category: 'now',
    iconType: 'javascript',
    proficiencyLevel: 'Proficient',
    description: 'Modern ES6+, DOM manipulation, asynchronous promises, and interactive client-side logic.',
    color: '#F7DF1E'
  },
  {
    name: 'HTML5 & CSS3',
    category: 'now',
    iconType: 'html',
    proficiencyLevel: 'Advanced',
    description: 'Semantic markup, modern CSS grid/flexbox layouts, responsive design, and accessible styling.',
    color: '#E34F26'
  },

  // LEARNING / SPECIALIZING
  {
    name: 'PYTORCH',
    category: 'learning',
    iconType: 'pytorch',
    proficiencyLevel: 'Intermediate',
    description: 'Deep neural networks, autograd computation graph, CNNs, and sequence modeling.',
    color: '#EE4C2C'
  },
  {
    name: 'DEEP LEARNING',
    category: 'learning',
    iconType: 'deeplearning',
    proficiencyLevel: 'Intermediate',
    description: 'Feedforward networks, backpropagation, activation functions, regularization, and optimization.',
    color: '#10B981'
  },
  {
    name: 'MLOPS BASICS',
    category: 'learning',
    iconType: 'mlops',
    proficiencyLevel: 'Exploring',
    description: 'Model versioning, containerization, tracking experiments with MLflow, and CI/CD pipelines.',
    color: '#6366F1'
  },
  {
    name: 'FASTAPI',
    category: 'learning',
    iconType: 'fastapi',
    proficiencyLevel: 'Intermediate',
    description: 'High-performance asynchronous Python API framework for serving real-time model inference.',
    color: '#059669'
  },
  {
    name: 'AZURE CLOUD',
    category: 'now',
    iconType: 'azure',
    proficiencyLevel: 'Certified (AZ-900)',
    description: 'Microsoft Certified: Azure Fundamentals (AZ-900). Cloud computing principles, core Azure services, security, privacy, compliance, and pricing.',
    color: '#0089D6'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'customer-churn',
    number: '01',
    category: 'Machine Learning',
    subCategory: 'Predictive Analytics Pipeline',
    title: 'Customer Churn Prediction Engine',
    description: 'Engineered an end-to-end machine learning pipeline to anticipate customer subscription churn. Handled class imbalances with SMOTE, conducted rigorous feature importance analysis, and benchmarked Logistic Regression against Random Forests and Gradient Boosted Trees.',
    problemStatement: 'Telecom and SaaS companies experience significant annual revenue attrition due to unaddressed customer churn. Proactive retention requires identifying at-risk customers weeks before cancellation.',
    solution: 'Constructed an automated data preprocessing and classification framework that extracts behavioural indicators, evaluates model confidence thresholds, and exports risk probabilities for retention teams.',
    architecture: [
      'Raw telecommunication dataset ingestion & outlier pruning',
      'One-hot encoding and MinMax feature normalization',
      'Synthetic Minority Over-sampling Technique (SMOTE) balancing',
      'Stratified 5-Fold Cross Validation benchmark across 4 classifiers',
      'Inference service returning probability scores and top driving features'
    ],
    metrics: [
      { label: 'F1-Score / Accuracy', value: '0.91 / 94.2%' },
      { label: 'Dataset Volume', value: '50,000+ Rows' },
      { label: 'ROC-AUC Score', value: '0.96' },
      { label: 'Inference Latency', value: '18ms' }
    ],
    techStack: ['Python', 'Pandas', 'Scikit-learn', 'NumPy', 'Matplotlib', 'Seaborn'],
    githubUrl: 'https://github.com/nitinpatel/customer-churn-ml',
    liveUrl: '#',
    demoType: 'notebook',
    featured: true
  },
  {
    id: 'housing-valuation',
    number: '02',
    category: 'Data & Analytics',
    subCategory: 'Regression & Market Forecasting',
    title: 'Real Estate Valuation & Housing Trends',
    description: 'Constructed a multi-variable regression architecture predicting residential market property values based on demographic features, school ratings, transit distances, and economic trend curves with automated outlier filtering.',
    problemStatement: 'Traditional appraisal estimates suffer from manual bias and inconsistent comparative sales analysis across fluctuating economic quarters.',
    solution: 'Implemented an ensemble regression framework integrating Ridge, Lasso, and Random Forest regressors with automated polynomial feature expansion to capture non-linear real estate market dynamics.',
    architecture: [
      'Geographic coordinate distance mapping to commercial hubs',
      'Logarithmic transformations for price-skew normalization',
      'Automated multi-collinearity reduction using Variance Inflation Factor (VIF)',
      'GridSearchCV hyperparameter tuning with L1/L2 regularization',
      'Interactive Streamlit valuation calculator with feature attribution graphs'
    ],
    metrics: [
      { label: 'R² Variance Score', value: '0.885' },
      { label: 'Validation RMSE', value: '3.8%' },
      { label: 'Features Evaluated', value: '32 Indicators' },
      { label: 'Training Samples', value: '25,000+' }
    ],
    techStack: ['Python', 'SQL', 'NumPy', 'Pandas', 'Scikit-Learn', 'Seaborn'],
    githubUrl: 'https://github.com/nitinpatel/real-estate-valuation-ml',
    liveUrl: '#',
    demoType: 'web',
    featured: true
  },
  {
    id: 'document-intelligence',
    number: '03',
    category: 'Software + AI',
    subCategory: 'OCR & NLP Entity Extraction',
    title: 'Document Intelligence & Classification',
    description: 'An integrated document processing service capable of ingesting semi-structured invoices and receipts, extracting critical key-value entity tokens, and classifying document taxonomy in real-time.',
    problemStatement: 'Manual invoice entry and administrative auditing create costly data entry bottlenecks and high transcription error rates.',
    solution: 'Combined OCR parsing with regular expression heuristics and NLP token classifiers into a lightweight FastAPI service with an intuitive web dashboard.',
    architecture: [
      'Document image thresholding and noise de-skewing filters',
      'Bounding box text detection via Tesseract OCR engine',
      'Custom regex and token entity parsing for invoice dates, IDs, and totals',
      'Asynchronous REST API endpoints for batch document ingestion',
      'Responsive client interface for side-by-side verification and CSV export'
    ],
    metrics: [
      { label: 'Extraction Precision', value: '96.4%' },
      { label: 'Latency / Request', value: '< 180ms' },
      { label: 'Formats Supported', value: 'PDF, PNG, JPG' },
      { label: 'Throughput', value: '200 docs/min' }
    ],
    techStack: ['Python', 'FastAPI', 'Tesseract OCR', 'JavaScript', 'HTML5/CSS3', 'Tailwind'],
    githubUrl: 'https://github.com/nitinpatel/document-intelligence-api',
    liveUrl: '#',
    demoType: 'api',
    featured: true
  }
];

export const CERTIFICATIONS_DATA: Certificate[] = [
  {
    id: 'cert-azure-fundamentals',
    title: 'Microsoft Certified: Azure Fundamentals',
    issuer: 'Microsoft',
    date: 'Issued May 2026',
    skills: ['Cloud Computing', 'Azure Architecture', 'Azure Services & Management', 'Cloud Security & Governance', 'SaaS / PaaS / IaaS'],
    credentialId: 'f3335edc-4231-4ce1-a4c1-a1231606d3ce',
    verificationUrl: 'https://www.credly.com/badges/f3335edc-4231-4ce1-a4c1-a1231606d3ce/public_url',
    badgeCode: 'AZ-900',
    badgeType: 'azure',
    description: 'Demonstrates foundational level knowledge of cloud services and how those services are provided with Microsoft Azure.',
    completionDetails: {
      signatory: 'Satya Nadella',
      signatoryRole: 'Chairman & CEO, Microsoft'
    },
    practicalTasks: [
      'Describe cloud computing concepts and architectural components',
      'Describe Azure core services and compute, network, and storage management',
      'Describe Azure security, privacy, compliance, and trust principles',
      'Describe Azure pricing, service level agreements (SLAs), and lifecycle'
    ]
  },
  {
    id: 'cert-gemini-student',
    title: 'Gemini Certified Student (University)',
    issuer: 'Google for Education',
    date: 'Issued 23 Dec 2025',
    skills: ['Generative AI', 'Gemini Models', 'AI Prompt Engineering', 'Google AI Ecosystem', 'AI Ethics & Competencies'],
    credentialId: '170010882',
    verificationUrl: 'https://edu.google.accredible.com/529a0a88-8196-4f3c-b5df-ee756a291103',
    badgeCode: 'GOOGLE-GEMINI',
    badgeType: 'gemini',
    description: 'Awarded for having demonstrated the knowledge, skills, and basic competencies needed to use Google AI.',
    completionDetails: {
      startDate: '23/12/2025',
      validThrough: '23/12/2028',
      signatory: 'Google for Education Team',
      signatoryRole: 'Google LLC'
    },
    practicalTasks: [
      'Demonstrated core competencies in Google AI & Gemini models',
      'Effective prompt construction and workflow augmentation',
      'Application of ethical AI standards and academic integrity'
    ]
  },
  {
    id: 'cert-tata-genai-analytics',
    title: 'Tata - GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata / Forage',
    date: 'Issued 25 Dec 2025',
    skills: ['Exploratory Data Analysis', 'Risk Profiling', 'Delinquency Prediction', 'AI Collections Strategy', 'Data Storytelling'],
    credentialId: '8H84qCFXBCRetNjje',
    verificationUrl: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_694d34b3beda68c473925a85_1766670756456_completion_certificate.pdf',
    badgeCode: 'TATA-GENAI',
    badgeType: 'tata-forage',
    description: 'Completed practical enterprise tasks simulating real-world GenAI and predictive data analytics projects at Tata.',
    completionDetails: {
      signatory: 'Tom Brunskill',
      signatoryRole: 'CEO & Co-Founder, Forage',
      userVerificationCode: '694d34b3beda68c473925a85'
    },
    practicalTasks: [
      'Exploratory data analysis and risk profiling',
      'Predicting delinquency with AI',
      'Business report and data storytelling for collections strategy',
      'Implementing an AI-driven collections strategy'
    ]
  },
  {
    id: 'cert-aws-solutions-arch',
    title: 'AWS - Solutions Architecture Job Simulation',
    issuer: 'Amazon Web Services / Forage',
    date: 'Issued 25 Dec 2025',
    skills: ['Solutions Architecture', 'Scalable Hosting Systems', 'AWS Infrastructure', 'High Availability', 'Cloud Reliability'],
    credentialId: 'GMpcnDcF4nxWRH9EN',
    verificationUrl: 'https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_694d34b3beda68c473925a85_1766669077770_completion_certificate.pdf',
    badgeCode: 'AWS-ARCH',
    badgeType: 'aws-forage',
    description: 'Completed practical enterprise simulation in architecting highly available, scalable cloud hosting environments on AWS.',
    completionDetails: {
      signatory: 'Tom Brunskill',
      signatoryRole: 'CEO & Co-Founder, Forage',
      userVerificationCode: '694d34b3beda68c473925a85'
    },
    practicalTasks: [
      'Designing a simple, scalable, hosting architecture on AWS',
      'Selecting optimal cloud compute, storage, and networking layers',
      'Evaluating cost efficiency and architectural resilience'
    ]
  },
  {
    id: 'cert-hackerrank-python',
    title: 'Introduction to Programming Using Python (Python Basic)',
    issuer: 'HackerRank',
    date: 'Earned 25 Dec 2025',
    skills: ['Python 3', 'Data Structures', 'Algorithmic Problem Solving', 'Control Flow', 'Object-Oriented Logic'],
    credentialId: 'F6C84DC743F9',
    verificationUrl: 'https://www.hackerrank.com/certificates/iframe/f6c84dc743f9',
    badgeCode: 'HR-PY-BASIC',
    badgeType: 'hackerrank',
    description: 'The bearer of this certificate has passed the HackerRank skill certification test for Python (Basic).',
    completionDetails: {
      signatory: 'Harishankaran K',
      signatoryRole: 'CTO, HackerRank'
    },
    practicalTasks: [
      'Passed timed algorithmic assessment across Python core syntax',
      'Data structure manipulation (lists, dicts, tuples, sets)',
      'Algorithmic complexity analysis and functional programming'
    ]
  },
  {
    id: 'cert-tcsion-career-edge',
    title: 'TCS iON Career Edge - Young Professional (IT Primer)',
    issuer: 'Tata Consultancy Services (TCS iON)',
    date: 'Completed 10 Jan 2026',
    skills: ['IT Foundational Skills', 'Artificial Intelligence Overview', 'Business Etiquette', 'Communication & Soft Skills', 'Accounting Fundamentals'],
    credentialId: '240640-29679426-1016',
    verificationUrl: 'https://learning.tcsionhub.in',
    badgeCode: 'TCS-iON',
    badgeType: 'tcsion',
    description: 'Comprehensive industry preparedness course covering foundational IT skills, overview of Artificial Intelligence, business etiquette, and professional communication.',
    completionDetails: {
      startDate: '25 Dec 2025',
      endDate: '10 Jan 2026',
      signatory: 'Mehul Mehta',
      signatoryRole: 'Global Delivery Head – TCS iON, Tata Consultancy Services',
      userVerificationCode: '8739296794261016'
    },
    practicalTasks: [
      'IT Foundational Skills & Overview of Artificial Intelligence',
      'Communication Skills, Presentation Skills & Soft Skills',
      'Business Etiquette, Telephone Etiquette & Effective Email Writing',
      'Resume Writing, Group Discussion & Interview Skills',
      'Accounting Fundamentals & Career Guidance Framework'
    ]
  }
];

export const MILESTONES_DATA: Milestone[] = [
  {
    step: '01',
    title: 'Python Foundations',
    period: 'Early 2025',
    description: 'Mastered core algorithmic thinking, object-oriented principles, computational complexity, and clean modular code standards.',
    highlights: ['Built algorithmic solvers and data structures', 'Developed CLI utilities and automation scripts', 'Adopted PEP 8 code formatting and unit tests']
  },
  {
    step: '02',
    title: 'SQL & Relational Databases',
    period: 'Mid 2025',
    description: 'Mastered relational schema modeling, advanced aggregations, multi-table joins, subqueries, and database optimization techniques.',
    highlights: ['Designed normalized relational schemas', 'Authored complex analytical SQL queries', 'Integrated SQLite and PostgreSQL with Python applications']
  },
  {
    step: '03',
    title: 'Data Analysis & EDA',
    period: 'Late 2025',
    description: 'Extensive hands-on practice with Pandas and NumPy for cleaning dirty datasets, feature transformations, and exploratory visualization.',
    highlights: ['Handled missing values, outliers, and feature skewness', 'Built interactive visual dashboards with Seaborn & Matplotlib', 'Automated data transformation pipelines']
  },
  {
    step: '04',
    title: 'Machine Learning Pipelines',
    period: 'Early 2026',
    description: 'Implemented supervised classification and regression pipelines, cross-validation architectures, and model performance auditing.',
    highlights: ['Built end-to-end churn, valuation, and classification models', 'Tuned hyperparameters using Grid and Random Search', 'Benchmarked precision, recall, F1, and ROC-AUC metrics']
  },
  {
    step: '05',
    title: 'Deep Learning & MLOps',
    period: 'Current & Future',
    description: 'Expanding into neural network architectures with PyTorch, containerized model deployment, FastAPI serving, and CI/CD pipelines.',
    highlights: ['Deep neural network architectures & transfer learning', 'Containerizing inference services with Docker & FastAPI', 'Targeting high-impact AI/ML internships & engineering roles'],
    isFuture: true
  }
];
