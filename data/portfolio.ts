export interface PersonalInfo {
  name: string;
  shortName: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  resumeFileName: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  imageAlt: string;
  repoUrl: string;
  liveUrl?: string;
  overview: string;
  problem: string;
  solution: string;
  capabilities: string[];
  workflow: string[];
  techStack: string[];
  highlight: string;
  researchNote?: string;
  disclaimer?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  period: string;
  type: string;
  bullets: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  status: string;
  gpa: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface WorkflowStage {
  number: string;
  label: string;
  title: string;
  description: string;
  details: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image?: string;
  credentialUrl: string;
  category: "Specialization" | "Professional Certificate" | "Course";
  details?: string;
}

export const personalInfo: PersonalInfo = {
  name: "Samah Elmenady",
  shortName: "SE.",
  title: "Generative AI Engineer",
  location: "Damietta, Egypt",
  email: "samahelmenady@gmail.com",
  phone: "+20 104 035 9380",
  github: "https://github.com/samahelmenady",
  linkedin: "https://www.linkedin.com/in/samah-elmenady-9937182a2",
  resumeUrl:
    "https://drive.google.com/file/d/1q7Ct68WSRQ8ItUN2bVq4rfNYh-IYeQr4/view?usp=sharing",
  resumeFileName: "Samah_Elmenady_Generative_AI_Engineer_CV.pdf",
};

export const heroContent = {
  name: "Samah Elmenady",
  title: "Generative AI Engineer",
  headline: "Building Intelligent Systems, Beyond the Model.",
  description:
    "I design and develop end-to-end AI solutions combining generative models, intelligent agents, machine learning, and cloud technologies to solve real-world problems.",
  rotatingTitles: [
    "Generative AI Engineer",
    "AI Agent Developer",
    "Machine Learning Engineer",
    "Applied AI Developer",
  ],
};

export const aboutContent = {
  headline: "Engineering Intelligence End-to-End",
  paragraphs: [
    "I am a Generative AI Engineer with a background in Artificial Intelligence, Machine Learning, and Data Science. My work focuses on developing intelligent systems that combine large language models, retrieval-augmented generation, multimodal AI, and agentic workflows.",
    "I approach AI engineering as an end-to-end discipline, from data preparation, model experimentation, and evaluation to API development, system integration, containerization, and cloud deployment.",
    "Through hands-on projects and professional training, I have worked across healthcare AI, intelligent shopping assistants, interior design, customer support analytics, and real estate intelligence.",
    "I am particularly interested in building reliable, explainable, and practical AI applications that bridge the gap between research and real-world software.",
  ],
  corePillars: [
    { label: "Focus", value: "LLMs, RAG & Agents" },
    { label: "Stack", value: "Python, FastAPI & GCP" },
    { label: "Domain", value: "Multimodal & Applied AI" },
    { label: "Base", value: "Damietta, Egypt" },
  ],
};

export const projects: ProjectItem[] = [
  {
    id: "medvision",
    number: "01",
    title: "MedVision",
    subtitle: "Multimodal Medical Image Analysis Platform",
    category: "Multimodal AI / Healthcare AI",
    image: "/images/projects/project1.jpeg",
    imageAlt:
      "MedVision interface showing chest X-ray analysis and structured medical report",
    repoUrl: "https://github.com/samahelmenady/MedVision",
    liveUrl:
      "https://drive.google.com/file/d/1wZ_mN5mTFtqnQhOQed2ctmem3v2IO1fR/view?usp=sharing",
    overview:
      "An AI-powered medical imaging assistant that analyzes chest X-rays, identifies potential abnormalities, and generates structured medical reports using MedGemma.",
    problem:
      "Medical imaging workflows often involve fragmented tools for image inspection, format handling (such as DICOM alongside standard formats), and structured clinical-style documentation.",
    solution:
      "Built a unified Gradio-based multimodal platform powered by MedGemma-4B with automated image validation and preprocessing, six configurable analysis modes, structured report generation, and containerized GCP deployment automation.",
    capabilities: [
      "JPEG, PNG, and DICOM image processing",
      "Automated medical image preprocessing",
      "Multimodal model inference with MedGemma-4B",
      "Six configurable analysis modes",
      "Structured radiology-style report generation",
      "Markdown and PDF report exports",
      "Optional Google Cloud Storage integration",
      "Containerized deployment and GCP deployment automation",
    ],
    workflow: [
      "Medical Image",
      "Image Validation & Preprocessing",
      "MedGemma Inference",
      "Structured Report Generation",
      "Markdown / PDF Export",
    ],
    techStack: [
      "Python",
      "PyTorch",
      "Hugging Face Transformers",
      "MedGemma",
      "Gradio",
      "Docker",
      "Google Cloud Platform",
      "Cloud Run",
      "Compute Engine",
    ],
    highlight:
      "Multimodal model integration, structured outputs, and cloud-oriented AI application development.",
    disclaimer:
      "AI-assisted medical image analysis project for research and engineering demonstration; not a clinically validated diagnostic system.",
  },
  {
    id: "egy-development",
    number: "02",
    title: "EGY Development",
    subtitle: "Egyptian Real Estate Intelligence Platform",
    category: "Machine Learning / Recommendation Systems / Conversational AI",
    image: "/images/projects/project5.jpeg",
    imageAlt:
      "EGY Development Egyptian real estate AI platform landing page",
    repoUrl: "https://github.com/samahelmenady/EGY_DEVELOPMENT",
    liveUrl:
      "https://drive.google.com/file/d/1Q2u1Y-8W0dnlSRLNn4K432mOxU0ts-nw/view?usp=sharing",
    overview:
      "An AI-powered real estate platform combining property valuation, personalized recommendations, and conversational property discovery in a unified application.",
    problem:
      "Egyptian real estate buyers and analysts face fragmented property listings, opaque pricing across regions, and lack unified tools for valuation, discovery, and natural-language search.",
    solution:
      "Engineered a modular FastAPI platform integrating three complementary AI systems: a stacking regression ensemble trained on 62,977 listings (reported R² ≈ 0.93), a K-Means + cosine similarity hybrid recommender, and a bilingual Gemini assistant with six domain-specific function-calling tools.",
    capabilities: [
      "Real estate dataset containing 62,977 property listings",
      "Feature engineering and preprocessing pipeline",
      "Stacking ensemble for property price prediction (reported R² ≈ 0.93)",
      "Hybrid recommendation system combining K-Means and cosine similarity",
      "Bilingual Gemini-powered real estate assistant with six function-calling tools",
      "Conversation-state management and grounded responses",
      "Modular FastAPI architecture with structured validation and error handling",
    ],
    workflow: [
      "Property Price Prediction (Stacking Ensemble)",
      "Hybrid Recommendation Engine (K-Means + Cosine)",
      "Conversational AI Assistant (Gemini + 6 Tools)",
      "Unified FastAPI Service",
    ],
    techStack: [
      "Python",
      "Scikit-learn",
      "XGBoost",
      "Pandas",
      "NumPy",
      "FastAPI",
      "Gemini",
      "Pydantic",
      "Machine Learning",
    ],
    highlight:
      "Classical machine learning, ensemble modeling, hybrid recommendation systems, and integration of multiple AI services into a unified platform.",
  },
  {
    id: "roeya",
    number: "03",
    title: "Roeya",
    subtitle: "AI-Powered Interior Design Assistant",
    category: "Computer Vision / Generative AI / Deep Learning",
    image: "/images/projects/project3.jpeg",
    imageAlt:
      "Roeya bilingual AI-powered interior design assistant web interface",
    repoUrl: "https://github.com/samahelmenady/roeya_ai_interior_design",
    liveUrl:
      "https://drive.google.com/file/d/1e_mLoG5H0slC1XSabJhiAUdX3QH5SLE-/view?usp=sharing",
    overview:
      "A bilingual AI-powered interior design assistant that transforms spatial requirements, visual references, and client preferences into structured design concepts and photorealistic interior visualizations.",
    problem:
      "Interior designers and clients spend significant time translating scattered spatial requirements and ambiguous style references into cohesive design briefs and initial visual concepts.",
    solution:
      "Developed a bilingual (Arabic/English) Flask and SPA application combining Gemini 2.5 Flash vision analysis, structured design brief generation with deterministic fallback, and FLUX.2 photorealistic rendering via Cloudflare Workers AI.",
    capabilities: [
      "Multimodal analysis of room photographs and style references",
      "AI-generated design briefs",
      "Color palette, material, furniture, lighting, and layout recommendations",
      "Photorealistic interior design generation via FLUX.2",
      "Residential, commercial, administrative, and hospitality workflows",
      "Arabic (RTL) and English (LTR) interface",
      "Structured API responses and deterministic fallback behavior",
    ],
    workflow: [
      "User Requirements & Reference Images",
      "Gemini Vision Analysis",
      "Structured Design Reasoning",
      "Image Generation Prompt",
      "FLUX Interior Visualization",
    ],
    techStack: [
      "Python",
      "Flask",
      "Gemini 2.5 Flash",
      "Cloudflare Workers AI",
      "FLUX.2",
      "PyTorch",
      "Hugging Face Transformers",
      "timm",
      "Scikit-learn",
      "JavaScript",
      "Vercel",
    ],
    highlight:
      "Multimodal AI pipelines, computer vision experimentation, image generation, and applied deep learning research.",
    researchNote:
      "Ongoing Deep Learning Research: Includes a 9-notebook comparative experimentation pipeline for classifying 19 interior design styles across a deduplicated dataset of 18,161 images (candidate architectures: Google SigLIP 2 Base, Meta DINOv2 Base, ConvNeXt V2 Tiny, Swin Transformer Tiny, and EfficientNetV2-S) using transfer learning, gradual unfreezing, Macro-F1 evaluation, calibration, and latency benchmarking. Full GPU training, final model selection, and production classifier integration are currently in progress.",
  },
  {
    id: "cymbal-paint-agent",
    number: "04",
    title: "Cymbal Paint Agent",
    subtitle: "Intelligent Multi-Agent Shopping Assistant",
    category: "Agentic AI / RAG / Cloud AI",
    image: "/images/projects/project2.jpeg",
    imageAlt:
      "Cymbal Paint Agent Chainlit conversational interface for painting project assistance",
    repoUrl: "https://github.com/samahelmenady/cymbal-paint-agent",
    overview:
      "A hierarchical multi-agent shopping assistant that combines intelligent product retrieval, conversational room planning, and automated paint coverage and cost calculations.",
    problem:
      "Retail customers planning painting projects struggle to match catalog products to their needs while accurately estimating wall surface area, paint bucket quantities, and total cost.",
    solution:
      "Architected a hierarchical multi-agent system with Google ADK where a root product selector delegates to specialized search, room planning, and coverage calculator agents backed by Vertex AI Search, session state, and Cloud Logging.",
    capabilities: [
      "Multi-agent orchestration using Google ADK",
      "Product retrieval grounded in a paint catalog",
      "Retrieval through Vertex AI Search",
      "Conversational session-state management",
      "Specialized agents for product selection and room planning",
      "Tool-based paint coverage and cost calculations",
      "Deployment to Vertex AI Agent Engine",
      "Interactive Chainlit interface with Cloud Logging integration",
    ],
    workflow: [
      "User Request",
      "Root Agent",
      "Product Search Agent",
      "Room Planner Agent",
      "Coverage Calculator",
      "Grounded Recommendation",
    ],
    techStack: [
      "Python",
      "Google ADK",
      "Gemini",
      "Vertex AI Search",
      "Vertex AI Agent Engine",
      "Chainlit",
      "Docker",
      "GCP",
      "Cloud Logging",
    ],
    highlight:
      "Agent orchestration, retrieval-grounded reasoning, function calling, state management, and cloud deployment.",
  },
  {
    id: "sage",
    number: "05",
    title: "Sage",
    subtitle: "AI-Powered Customer Support Intelligence",
    category: "Speech AI / NLP / Reliable Generative AI",
    image: "/images/projects/project4.png",
    imageAlt:
      "Sage bilingual customer support call analytics platform showing Egyptian Arabic transcription",
    repoUrl: "https://github.com/samahelmenady/sage-call-analytics-ai",
    overview:
      "An end-to-end customer support intelligence platform that converts call recordings into structured, evidence-grounded business insights through speech recognition, generative AI, and explainable analytics.",
    problem:
      "Support teams handling multilingual calls—including Egyptian Arabic and English—lack reliable, auditable pipelines to extract sentiment, root causes, and churn risk without LLM hallucinations.",
    solution:
      "Built an applied speech AI and NLP platform using FastAPI, Cohere Transcribe, and Gemini/Cohere with automatic provider fallback, Pydantic v2 schema validation, anti-hallucination evidence verification, PII masking, and an explainable rule-based risk score.",
    capabilities: [
      "Arabic and English speech-to-text transcription with Egyptian Arabic support",
      "Gemini and Cohere integration with provider abstraction and fallback",
      "Customer sentiment, satisfaction, complaint, and escalation tracking",
      "Evidence-grounded root cause analysis",
      "Explainable rule-based customer risk scoring",
      "Structured JSON validation with Pydantic and anti-hallucination post-processing",
      "Sensitive information masking",
      "Bilingual analytics dashboard with JSON, CSV, and PDF-oriented reporting",
    ],
    workflow: [
      "Audio Upload",
      "Speech-to-Text",
      "LLM Analysis",
      "Schema Validation",
      "Evidence Verification",
      "Risk Scoring",
      "Analytics Dashboard",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "Cohere Transcribe",
      "Gemini",
      "Cohere",
      "Pydantic",
      "JavaScript",
      "Chart.js",
      "REST APIs",
    ],
    highlight:
      "Reliable LLM engineering, structured information extraction, provider fallback, evidence verification, and business-oriented AI analytics.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Generative AI Engineering Trainee",
    organization: "Baianat",
    location: "Egypt — On-site",
    period: "July 2026 – August 2026",
    type: "Trainee",
    bullets: [
      "Developed Generative AI applications using LLMs, RAG, LangChain, Hugging Face, and FastAPI.",
      "Built two capstone AI applications involving Google ADK, Gemini, retrieval pipelines, and structured function calling.",
      "Developed FastAPI backends with six or more custom endpoints and tools.",
      "Containerized AI applications using Docker for Google Cloud environments.",
    ],
  },
  {
    role: "AI and Machine Learning Trainee",
    organization: "CREATIVA Innovation Hub",
    location: "Mansoura",
    period: "August 2025 – October 2025",
    type: "Trainee",
    bullets: [
      "Developed an end-to-end heart disease prediction pipeline.",
      "Performed exploratory data analysis, preprocessing, and feature engineering.",
      "Evaluated multiple machine learning classifiers using precision, recall, and F1-score.",
      "Achieved a reported accuracy of 92% with the best evaluated model.",
    ],
  },
  {
    role: "Machine Learning Intern",
    organization: "Genius Technology Center (GTC)",
    period: "August 2025 – September 2025",
    type: "Internship",
    bullets: [
      "Developed a satellite imagery classification system for land-type identification.",
      "Worked on image preprocessing, model evaluation, and interactive visualization.",
    ],
  },
];

export const education: EducationItem = {
  institution: "New Mansoura University",
  degree: "Bachelor of Science in Artificial Intelligence",
  period: "September 2023 – Expected June 2027",
  status: "In Progress",
  gpa: "3.24 / 4.00",
};

export const skillGroups: SkillGroup[] = [
  {
    id: "programming-data",
    title: "Programming & Data Engineering",
    description:
      "Foundational languages and data pipelines for cleaning, transforming, and structuring real-world datasets.",
    skills: [
      "Python",
      "C++",
      "SQL",
      "Pandas",
      "NumPy",
      "Data Preprocessing",
      "Feature Engineering",
    ],
  },
  {
    id: "genai-llm",
    title: "Generative AI & LLM Engineering",
    description:
      "Architecting retrieval-grounded applications, tool-using agents, and reliable structured LLM workflows.",
    skills: [
      "Large Language Models",
      "RAG",
      "Prompt Engineering",
      "Embeddings",
      "AI Agents",
      "Multi-Agent Systems",
      "Function Calling",
      "Structured Outputs",
      "LLM Evaluation",
      "LangChain",
      "Google ADK",
      "FAISS",
    ],
  },
  {
    id: "ml-dl",
    title: "Machine Learning & Deep Learning",
    description:
      "Training, fine-tuning, and evaluating classical ensembles and deep neural architectures.",
    skills: [
      "Scikit-learn",
      "XGBoost",
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "Ensemble Learning",
      "Transfer Learning",
      "Computer Vision",
      "NLP",
      "Model Evaluation",
    ],
  },
  {
    id: "applied-multimodal",
    title: "Applied & Multimodal AI",
    description:
      "Building domain-specific solutions across speech, vision-language models, image generation, and recommendations.",
    skills: [
      "Speech-to-Text",
      "Vision-Language Models",
      "Image Generation",
      "Sentiment Analysis",
      "Recommendation Systems",
      "Information Extraction",
    ],
  },
  {
    id: "backend-integration",
    title: "Backend & AI System Integration",
    description:
      "Exposing models and agents through validated, modular, production-ready web APIs.",
    skills: [
      "FastAPI",
      "Flask",
      "Pydantic",
      "REST APIs",
      "API Integration",
      "Input Validation",
    ],
  },
  {
    id: "cloud-deployment",
    title: "Cloud & Deployment",
    description:
      "Containerizing and deploying AI services with observability on Google Cloud Platform and edge hosts.",
    skills: [
      "Google Cloud Platform",
      "Vertex AI",
      "Vertex AI Search",
      "Vertex AI Agent Engine",
      "Cloud Run",
      "GKE",
      "Docker",
      "Cloud Logging",
      "Vercel",
    ],
  },
  {
    id: "dev-tools",
    title: "Development Tools",
    description:
      "Version control and interactive experimentation environments for reproducible AI workflows.",
    skills: ["Git", "GitHub", "Jupyter Notebook", "Google Colab"],
  },
];

export const workflowStages: WorkflowStage[] = [
  {
    number: "01",
    label: "Problem Definition",
    title: "Framing the AI Objective",
    description:
      "Understanding business requirements, user constraints, and selecting the right balance of classical ML, LLMs, or multimodal systems.",
    details: [
      "Requirements & Feasibility Analysis",
      "Task Decomposition & Success Metrics",
      "Architecture & Model Selection",
    ],
  },
  {
    number: "02",
    label: "Data & Model Engineering",
    title: "Preparing Data & Experimenting",
    description:
      "Data preparation, feature engineering, model selection, controlled experimentation, and transfer learning or fine-tuning where appropriate.",
    details: [
      "EDA, Cleaning & Feature Engineering",
      "Baseline & Ensemble Modeling",
      "Transfer Learning & Experiment Tracking",
    ],
  },
  {
    number: "03",
    label: "Intelligent System Design",
    title: "Orchestrating Reasoning & Context",
    description:
      "LLM integration, retrieval-augmented generation pipelines, multimodal vision/speech workflows, multi-agent orchestration, and function calling.",
    details: [
      "RAG & Grounded Retrieval",
      "Multi-Agent & Tool Orchestration",
      "Multimodal & Bilingual Pipelines",
    ],
  },
  {
    number: "04",
    label: "Evaluation & Reliability",
    title: "Validating Outputs & Guardrails",
    description:
      "Quantitative model evaluation, strict schema validation, evidence grounding, deterministic fallbacks, and latency optimization.",
    details: [
      "Pydantic Schema & JSON Validation",
      "Anti-Hallucination & Evidence Checks",
      "Provider Fallback & Error Handling",
    ],
  },
  {
    number: "05",
    label: "Integration & Deployment",
    title: "Shipping Production AI Services",
    description:
      "Modular API development, interactive frontend integration, Docker containerization, cloud deployment, and operational logging.",
    details: [
      "FastAPI & Flask Backend Services",
      "Docker Containerization",
      "GCP (Vertex AI, Cloud Run) & Cloud Logging",
    ],
  },
];

export const certificates: CertificateItem[] = [
  {
    id: "ibm-genai-engineering",
    title: "IBM Generative AI Engineering",
    issuer: "IBM / Coursera",
    date: "Jul 21, 2026",
    image: "/images/certificates/blog-1.jpg",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/Q58L4D31SE5R",
    category: "Professional Certificate",
    details: "16-Course Professional Certificate",
  },
  {
    id: "mlops-gcp",
    title: "Machine Learning Operations (MLOps) on Google Cloud",
    issuer: "Google Cloud / Coursera",
    date: "Oct 4, 2026",
    image: "/images/certificates/blog-10.jpg",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/SUFMBRHT2SSY",
    category: "Specialization",
    details: "4-Course Specialization",
  },
  {
    id: "ml-specialization",
    title: "Machine Learning Specialization",
    issuer: "Stanford Online / DeepLearning.AI",
    date: "Apr 9, 2026",
    image: "/images/certificates/blog-5.jpg",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/KON6TBIDMDTW",
    category: "Specialization",
    details: "3-Course Specialization",
  },
  {
    id: "neural-networks-dl",
    title: "Neural Networks and Deep Learning",
    issuer: "DeepLearning.AI / Coursera",
    date: "Oct 4, 2026",
    image: "/images/certificates/blog-9.jpg",
    credentialUrl: "https://coursera.org/verify/6TOL2RHHOI7R",
    category: "Course",
  },
  {
    id: "genai-llms",
    title: "Generative AI with Large Language Models",
    issuer: "DeepLearning.AI / AWS",
    date: "Apr 20, 2026",
    image: "/images/certificates/blog-2.jpg",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/INRQA7CN4843",
    category: "Course",
  },
  {
    id: "llm-rag",
    title: "LLM Engineering with RAG: Optimizing AI Solutions",
    issuer: "Coursera",
    date: "Jul 13, 2026",
    image: "/images/certificates/blog-3.jpg",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/verify/VUK2FFWNGQY4",
    category: "Course",
  },
  {
    id: "ibm-multimodal",
    title: "Build Multimodal Generative AI Applications",
    issuer: "IBM / Coursera",
    date: "Apr 20, 2026",
    image: "/images/certificates/blog-8.jpg",
    credentialUrl: "https://coursera.org/verify/FHEOA1IYNG5L",
    category: "Course",
  },
  {
    id: "ibm-prompt-engineering",
    title: "Generative AI: Prompt Engineering Basics",
    issuer: "IBM / Coursera",
    date: "Jul 15, 2026",
    image: "/images/certificates/blog-7.jpg",
    credentialUrl: "https://coursera.org/verify/YBQZDDGB755P",
    category: "Course",
  },
  {
    id: "langchain-huggingface",
    title: "Complete Generative AI Course With LangChain and Hugging Face",
    issuer: "Udemy",
    date: "Jul 13, 2026",
    image: "/images/certificates/blog-4.jpg",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-bdf5cd5b-b197-4cfe-bd48-4d2f784e18a5/",
    category: "Course",
  },
  {
    id: "fastapi-complete",
    title: "FastAPI — The Complete Course 2026 (Beginner + Advanced)",
    issuer: "Udemy",
    date: "Jul 12, 2026",
    image: "/images/certificates/blog-6.jpg",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-cd4a90ea-be9d-4a7b-ae38-70501848c68b/",
    category: "Course",
  },
  {
    id: "vertex-ai-model-evaluation",
    title: "Machine Learning Operations with Vertex AI: Model Evaluation",
    issuer: "Google Cloud / Coursera",
    date: "Oct 3, 2026",
    image: "/images/certificates/blog-11.jpg",
    credentialUrl: "https://coursera.org/verify/GTWU7U2XIWOF",
    category: "Course",
  },
  {
    id: "ai-healthcare",
    title: "AI Technologies in Healthcare",
    issuer: "SkillUp / Coursera",
    date: "Aug 15, 2026",
    image: "/images/certificates/blog-12.jpg",
    credentialUrl: "https://coursera.org/verify/ZKYR2BOW0FCG",
    category: "Course",
  },
];
