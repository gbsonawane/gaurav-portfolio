// All site content lives here. Edit this file and the site updates.

export const site = {
  // Set this to your live address once deployed, e.g. 'https://example.com'.
  // Social previews need it, because og:image must be a full URL.
  url: '',
  title: 'Gaurav Sonawane | AI Engineer & Data Engineer',
  description:
    'Gaurav Baban Sonawane is an AI-focused Data Engineer in Pune building GenAI applications, RAG workflows and backend data services with Python, FastAPI, AWS Bedrock and Claude.',
}

export const profile = {
  name: 'Gaurav Baban Sonawane',
  shortName: 'Gaurav Sonawane',
  displayName: 'Gaurav Sonawane',
  greeting: "Hello, I'm",
  title: 'AI-Focused Data Engineer',
  focus: 'GenAI, RAG, Python, AWS',
  experience: '1.7 Years',
  experienceLabel: 'Professional Experience',
  expertise: 'Python · SQL · AI',
  photo: '/gaurav-profile.png',
  photoAlt: 'Gaurav Sonawane – Professional Profile Photo',
  // Rotates in the hero. Keep it short - these are roles the work below supports.
  roles: ['AI Engineer', 'GenAI Developer', 'Data Engineer'],
  location: 'Pune, Maharashtra',
  pitch:
    'I build the data pipelines, APIs and RAG workflows behind practical GenAI applications.',
  about:
    'AI-focused Data Engineer building practical GenAI applications, RAG workflows and backend data services using Python, FastAPI, AWS Bedrock, Claude, embeddings, Amazon OpenSearch, PostgreSQL and Redis.',
  resume: '/resume.pdf', // file goes in the public folder
  resumeFileName: 'Gaurav_Sonawane_Resume.pdf', // suggested filename for the downloaded copy
}

export const links = {
  email: 'gauravsonawane361@gmail.com',
  github: 'https://github.com/gbsonawane',
  linkedin: 'https://www.linkedin.com/in/gauravsonawane25',
  credly: 'https://www.credly.com/users/gaurav-sonawane.b4ba6729',
}

// Short tech highlights shown as chips in the About section.
export const aboutHighlights = ['Python', 'SQL', 'GenAI', 'RAG', 'FastAPI', 'AWS']

// Each id matches a section on the page.
export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

// `icon` keys map to lucide-react components in Skills.jsx.
export const skills = [
  { category: 'Programming', icon: 'Code2', items: ['Python', 'SQL'] },
  {
    category: 'Data Engineering',
    icon: 'Workflow',
    items: ['ETL', 'Data Pipelines', 'Cleaning', 'Transformation', 'Validation', 'Quality'],
  },
  { category: 'GenAI', icon: 'Sparkles', items: ['LLMs', 'RAG', 'LangChain', 'Agentic AI', 'n8n'] },
  {
    category: 'AWS',
    icon: 'Cloud',
    items: ['S3', 'Lambda', 'Glue', 'RDS', 'Step Functions', 'EventBridge', 'SNS', 'Athena'],
  },
  { category: 'Big Data', icon: 'Layers', items: ['Apache Spark', 'PySpark'] },
  { category: 'Backend', icon: 'Server', items: ['FastAPI', 'Django'] },
  {
    category: 'Databases',
    icon: 'Database',
    items: ['PostgreSQL', 'MongoDB', 'Supabase', 'Vector Database', 'Snowflake'],
  },
  { category: 'BI', icon: 'BarChart3', items: ['Power BI', 'Looker Studio'] },
  { category: 'Tools', icon: 'Wrench', items: ['Docker', 'GitHub', 'Linux', 'Airflow', 'Kafka'] },
  { category: 'Data and Automation', icon: 'Bot', items: ['Apify', 'Apollo', 'Web Scraping'] },
  { category: 'Frontend (basic)', icon: 'LayoutDashboard', items: ['React'] },
]

// Grouped by company: both Salt Technologies roles sit under one company card.
export const experience = [
  {
    company: 'Salt Technologies',
    url: 'https://www.salttechno.com/',
    location: 'Pune',
    roles: [
      {
        role: 'Associate Data Engineer',
        period: 'Sep 2025 - Present',
        current: true,
        points: [
          'Build pipelines that ingest API data, clean it, store it in AWS RDS, run analytics and deliver JSON to the AI team for report generation',
          'Develop Dockerized FastAPI + PostgreSQL APIs and utilization dashboards',
          'Work with clients and teams to turn requirements into data models and pipelines',
        ],
      },
      {
        role: 'Data Analyst Intern',
        period: 'May 2025 - Sep 2025',
        current: false,
        points: ['SQL analysis, Python data cleaning and Django backend support'],
      },
    ],
  },
]

// `flow` is the primary architecture diagram: an ordered, left-to-right (or
// stacked, on small screens) chain of stages. `note` is an optional detail
// shown on hover/tap. `support` lists infrastructure that isn't part of the
// main request path but is worth calling out.
export const projects = [
  {
    name: 'AI-Powered GMAT Tutoring Bot',
    context: 'Company project',
    category: 'GenAI & RAG',
    featured: true,
    problem:
      'Turn raw xAPI learning records into rubric-based Quant coaching, with scores calculated in code before the LLM writes anything.',
    built: [
      'FastAPI service that processes xAPI records and generates rubric-based Quant coaching reports with Claude on AWS Bedrock',
      'RAG retrieval combining OpenSearch kNN semantic search, exact problem lookup and metadata filtering, built on Titan Text Embeddings v2',
      'Claude 3 Haiku as an intent router, with Claude Sonnet generating the coaching report',
      'Deterministic Python scoring computed before any LLM generation',
      'S3-to-OpenSearch indexing, PostgreSQL analytics and Redis conversation history',
    ],
    flow: [
      { label: 'xAPI Learning Records', note: 'Raw learning-activity events from the GMAT practice platform' },
      { label: 'FastAPI', note: 'Ingests each record and orchestrates scoring and retrieval' },
      { label: 'Data Processing', note: 'Cleans and structures the raw event into a scorable form' },
      { label: 'Deterministic Scoring', note: 'Rubric-based Python scoring, computed before any LLM call' },
      { label: 'Titan Text Embeddings v2', note: 'Embeds the question and response for retrieval' },
      { label: 'Amazon OpenSearch', note: 'kNN semantic search, exact problem lookup and metadata filtering' },
      { label: 'Claude on AWS Bedrock', note: 'Claude 3 Haiku routes intent, Claude Sonnet drafts the report' },
      { label: 'Coaching Report', note: 'Rubric-based Quant coaching report returned to the student' },
    ],
    support: ['S3-to-OpenSearch indexing', 'PostgreSQL analytics', 'Redis conversation history'],
    tags: [
      'Python',
      'FastAPI',
      'AWS Bedrock',
      'Claude 3 Haiku',
      'Claude Sonnet',
      'Titan Embeddings v2',
      'OpenSearch',
      'S3',
      'PostgreSQL',
      'Redis',
    ],
  },
  {
    name: 'Management Analytics Dashboard',
    context: 'Salt Technologies',
    category: 'Analytics Dashboard',
    problem:
      'Turn thousands of time entries into validated, duplicate-free utilization and target-vs-actual figures.',
    built: [
      'FastAPI + PostgreSQL APIs in Docker processing 12K+ time entries',
      'Validation, duplicate handling, utilization and target-vs-actual analytics',
      'React dashboard with filters',
    ],
    mockup: true, // render an illustrative CSS dashboard preview, not a real screenshot
    stats: ['12K+ time entries', 'Utilization analytics', 'Target vs. actual hours'],
    tags: ['FastAPI', 'PostgreSQL', 'Docker', 'React'],
  },
  {
    name: 'AWS YouTube Data Pipeline',
    context: 'Personal project',
    category: 'Data Engineering',
    problem:
      'Turn raw CSV and JSON files into checked, catalogued tables that can be queried with SQL.',
    built: [
      'S3 data lake, with Lambda and Glue (PySpark) converting CSV/JSON to Parquet',
      'Bronze/Silver/Gold layers, Glue Data Catalog, Athena and Step Functions',
      'Data-quality checks with failure notifications',
    ],
    flow: [
      { label: 'S3 (raw CSV/JSON)', note: 'Landing zone for incoming YouTube data files' },
      { label: 'Lambda', note: 'Triggers processing as new objects arrive in S3' },
      { label: 'Glue (PySpark)', note: 'PySpark jobs convert CSV/JSON into Parquet' },
      { label: 'Bronze / Silver / Gold', note: 'Layered data lake zones, catalogued in Glue Data Catalog' },
      { label: 'Athena', note: 'SQL queries over the curated Parquet tables' },
    ],
    support: ['Step Functions orchestration', 'Data-quality checks with failure notifications', 'Parquet format'],
    tags: ['S3', 'Lambda', 'Glue', 'PySpark', 'Athena', 'Step Functions', 'Parquet'],
  },
]

// Shown with a direct link to the public Credly wallet. Individual badge
// links are only added here once they're confirmed live on that profile -
// see the `url` field below.
export const certifications = [
  {
    name: 'Certificate of Appreciation',
    issuer: 'Salt Technologies',
    url: '/Certificate%20of%20Appreciation.png',
  },
  {
    name: 'Data Engineer in Python',
    issuer: 'DataCamp',
    url: '/Data_Engineer_in_Python.png',
  },
  {
    name: 'Associate Data Engineer in SQL',
    issuer: 'DataCamp',
    url: '/Data_Engineer_in_SQL.png',
  },
]

export const education = [
  {
    degree: 'B.E. Electronics & Telecommunication',
    school: 'P.E.S. Modern College of Engineering',
    url: 'https://www.moderncoe.edu.in/',
    location: 'Pune, Maharashtra',
    year: '2024',
  },
]
