// Structured résumé data for Naveen XP (the on-screen résumé and the About Me window).
// Source: Resume_25_Nov.pdf. Email, LinkedIn and GitHub are NOT stored here: apps read them from ctx.site settings
// so the admin panel stays the single source for contact details. The phone number is deliberately left out.

export const resume = {
  name: 'Naveen Kumar Mohanarajan',
  nickname: 'Naveen',
  tagline: 'Full-Stack Development | AI/ML | Cloud & DevOps',
  location: 'Chennai, India',

  summary:
    'Final-year B.Tech Computer Science student at SRM Institute of Science and Technology (9.05/10 CGPA), graduating in 2027. ' +
    'Interned in data science at Jio Platforms and machine learning at Reliance Industries. Builds and ships full-stack ' +
    'products with Next.js, TypeScript and Python.',

  // the numbers a reader should leave with (a strip under the summary)
  stats: [
    { n: '9.05', l: 'CGPA out of 10' },
    { n: '2M+', l: 'subscriber records in Jio pipelines' },
    { n: '85%+', l: 'accuracy forecasting equipment lifespan' },
    { n: '339', l: 'automated tests behind CareerForge' },
  ],

  experience: [
    {
      title: 'Data Science Intern',
      org: 'Jio Platforms Ltd.',
      location: 'Remote',
      dates: 'May 2026 - Aug 2026',
      bullets: [
        'Architected a real-time computer vision pipeline using YOLOv8 and OpenCV for people and occupancy analytics on live camera streams, exposing results via FastAPI with sub-100ms latency.',
        'Developed forecasting models in Python (pandas, scikit-learn) for demand and usage, achieving 70% accuracy on held-out data to inform capacity planning.',
        'Engineered data pipelines over 2M+ subscriber records to surface engagement trends and anomalies, directly shaping retention strategy.',
        'Turned model outputs and pipeline insights into interactive dashboards and executive presentations for product and operations teams.',
      ],
    },
    {
      title: 'ML Intern',
      org: 'Reliance Industries Ltd.',
      location: 'Jamnagar, India',
      dates: 'Dec 2024 - Jan 2025',
      bullets: [
        'Planned and built predictive models with 85%+ accuracy to forecast equipment lifespan, enabling a shift from reactive to preventive maintenance.',
        'Engineered end-to-end data pipelines over 5+ years of industrial data (ingestion, cleaning, feature engineering) to surface operational trends and efficiency gaps.',
        'Delivered 3 interactive Power BI dashboards translating plant data into insights for leadership, supporting quarterly resource planning.',
      ],
    },
  ],

  projects: [
    {
      title: 'CareerForge',
      org: 'Next.js, TypeScript, PostgreSQL',
      links: [{ label: 'Live', url: 'https://career-forge-lime.vercel.app/' }, { label: 'Code', url: 'https://github.com/naveenkm21/CareerForge' }],
      bullets: [
        'Architected an explainable career-readiness platform as a 13-package Turborepo monorepo (Next.js 15, Drizzle ORM, PostgreSQL), with every score traced to an append-only evidence log.',
        'Designed a scoring engine using Bayesian (Beta) skill mastery with decay and prerequisite gating, producing a role-weighted readiness score users can drill down to individual events.',
        'Built an algorithm visualizer for 23 algorithms with synced animation and line-by-line code in 4 languages, plus a pluggable code judge across 29 problems.',
        'Shipped with 339 automated tests and CI/CD on GitHub Actions, migrating Neon Postgres before Vercel deploys; also packaged for AWS Elastic Beanstalk.',
      ],
    },
    {
      title: 'FitTrack AI',
      org: 'Next.js, TensorFlow.js, TypeScript',
      links: [{ label: 'Live', url: 'https://fitrack-ai-assistant.vercel.app/' }, { label: 'Code', url: 'https://github.com/naveenkm21/fitness-tracker' }],
      bullets: [
        'Built an AI-powered fitness platform with real-time pose detection achieving 90%+ exercise recognition accuracy, tracking reps, form and workout metrics in the browser via TensorFlow.js.',
        'Designed a gamification engine with XP-based progression, leveling and leaderboards.',
        'Architected a full-stack Next.js 14 app with Clerk authentication, Neon (Postgres), Drizzle ORM and shadcn/ui, deployed on Vercel.',
        'Developed AI-guided tutorial videos and an interactive coach that demonstrate proper exercise form.',
      ],
    },
    {
      title: 'UIUXMockUp',
      org: 'Next.js, WebSockets, TypeScript',
      links: [{ label: 'Live', url: 'https://uiux-mock-up.vercel.app/' }, { label: 'Code', url: 'https://github.com/naveenkm21/UIUXMockUp' }],
      bullets: [
        'Architected a real-time collaborative UI/UX design platform where multiple users edit a shared canvas via WebSockets, reducing design iteration time by 40%.',
        'Built a library of 20+ reusable UI components on a documented design system using shadcn/ui and Tailwind CSS.',
        'Implemented Drizzle ORM with PostgreSQL for type-safe database operations, Clerk for authentication and React Context for application-wide state.',
      ],
    },
    {
      title: 'Damaged Package Detection',
      org: 'YOLOv8, Python, Docker',
      links: [{ label: 'Live', url: 'https://object-detection-damaged-packages-a3x7mnyfvfppumjuk3cnrk.streamlit.app/' }, { label: 'Code', url: 'https://github.com/naveenkm21/Object-Detection-Damaged-Packages' }],
      bullets: [
        'Designed and trained a YOLOv8m detector for automated parcel quality assurance, identifying hole and wet defects in real time.',
        'Architected a rules-based PASS/REVIEW/REJECT engine driven by detection count, class severity and damaged frame area.',
        'Added batch processing for full shipments, producing annotated images and downloadable CSV/ZIP audit reports.',
        'Shipped a multi-page Streamlit dashboard with confusion-matrix metrics and threshold sweeps, containerized with Docker.',
      ],
    },
  ],

  achievements: [
    {
      title: 'Best UI/UX Winner',
      org: 'CodeSprout Hackathon',
      dates: 'Apr 2026',
      bullets: ['Built UIUXMockUp, a real-time collaborative design platform, in a 36-hour build window.'],
    },
    {
      title: 'Top 20 Finalist',
      org: 'Bajaj Finserv "Flex It Out" Hackathon',
      dates: 'Feb 2025',
      bullets: ['Built FitTrackAI, a browser-based pose-detection fitness coach, from a national entry field.'],
    },
  ],

  education: [
    {
      title: 'B.Tech, Computer Science and Engineering',
      org: 'SRM Institute of Science and Technology',
      location: 'Chennai, India',
      dates: '2027 (expected)',
      note: '9.05 / 10 CGPA. Strong subjects: DSA, OODP, DBMS, Software Engineering, ML, Cloud Computing, DevOps.',
    },
    { title: 'Class XII, CBSE', org: 'K.D. Ambani Reliance Foundation School', location: 'Jamnagar, India', dates: '2023', note: '80.20%' },
    { title: 'Class X, CBSE', org: 'K.D. Ambani Reliance Foundation School', location: 'Jamnagar, India', dates: '2021', note: '95.33%' },
  ],

  certifications: [
    { name: 'Oracle APEX Cloud Developer Certified Professional', url: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=836CA43084203521D35009F58BF27E1BA41F7E534FAF1851C2FAB0F3D30199F9' },
    { name: 'Google Cloud Engineering Certificate', url: 'https://www.credly.com/badges/61fcd675-4a6f-45f6-9bf9-41b4ae3d7b63/public_url' },
    { name: 'Oracle Cloud Infrastructure 2025 Generative AI Professional', url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=15943E87B24F0AC989B4D38A78EEE3BC4B3103BA68E8B153A9646F6D2FA1AD9E' },
    { name: 'NPTEL: Introduction to Machine Learning', url: 'https://archive.nptel.ac.in/content/noc/NOC25/SEM2/Ecertificates/106/noc25-cs149/Course/NPTEL25CS149S53850117709184695.pdf' },
  ],

  skills: [
    { label: 'Languages', items: ['Java', 'Python', 'C++', 'SQL', 'JavaScript / TypeScript'] },
    { label: 'Engineering', items: ['System design', 'Full SDLC', 'Agile / Scrum', 'CI/CD', 'Release planning'] },
    { label: 'Backend and APIs', items: ['FastAPI', 'Express.js', 'REST', 'WebSockets', 'Streamlit'] },
    { label: 'Cloud and infra', items: ['AWS (EKS, RDS, Route53, VPC)', 'Kubernetes', 'Terraform', 'Docker', 'Linux', 'OCI'] },
    { label: 'AI / ML', items: ['PyTorch', 'YOLOv8', 'OpenCV', 'TensorFlow.js', 'Predictive modeling', 'LLMs / GenAI'] },
    { label: 'Data', items: ['EDA', 'Statistics', 'Data pipelines', 'Power BI', 'Tableau', 'Prometheus', 'Grafana'] },
    { label: 'Frontend', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Electron'] },
    { label: 'Tools', items: ['Git', 'GitHub Actions'] },
  ],

  // Short, résumé-backed highlight cards (About Me window)
  highlights: [
    { key: 'jio', title: 'Data Science Intern, Jio Platforms', text: 'Real-time YOLOv8 occupancy analytics on live camera streams, served in under 100ms.' },
    { key: 'ril', title: 'ML Intern, Reliance Industries', text: 'Models that forecast equipment lifespan with 85%+ accuracy, for preventive maintenance.' },
    { key: 'award', title: 'Best UI/UX, CodeSprout Hackathon', text: 'Won with UIUXMockUp, a real-time collaborative design tool built in 36 hours.' },
    { key: 'finalist', title: 'Top 20, Bajaj Finserv "Flex It Out"', text: 'National hackathon finalist with FitTrack AI, a pose-detection fitness coach.' },
  ],

  // Chips for the About Me window
  chips: ['Java', 'Python', 'C++', 'SQL', 'TypeScript', 'React', 'Next.js', 'FastAPI', 'Express.js', 'WebSockets', 'PyTorch', 'YOLOv8', 'OpenCV', 'TensorFlow.js', 'AWS', 'Kubernetes', 'Terraform', 'Docker', 'GitHub Actions', 'Power BI'],
};

export default resume;
