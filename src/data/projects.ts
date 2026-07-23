export interface Project {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  demo?: string;
  image?: string;
}

export interface OtherProject {
  title: string;
  description: string;
  tags: string[];
  stars?: number;
  github?: string;
  demo?: string;
}

export const featuredProjects: Project[] = [
  {
    title: "Credit Risk Probability Model for Alternative Data",
    description:
      "A machine learning model leveraging alternative data to assess credit risk. Built with Python, scikit-learn, and deployed via FastAPI with Streamlit frontend.",
    tags: ["Python", "pandas", "scikit-learn", "FastAPI", "Streamlit", "MLflow", "SHAP", "pytest"],
    github: "https://github.com/rufta-g20/credit-risk-model",
    demo: "https://github.com/rufta-g20/credit-risk-model",
  },
  {
    title: "Superstore Retail Analytics (EDA)",
    description:
      "Exploratory data analysis of a superstore retail dataset using Python, uncovering sales patterns, customer segments, and actionable business insights.",
    tags: ["Python", "pandas", "numpy", "matplotlib", "seaborn", "Jupyter"],
    github: "https://github.com/rufta-g20/infnova_retail_sales",
    demo: "https://github.com/rufta-g20/infnova_retail_sales",
  },
  {
    title: "RG Responsive Calculator",
    description:
      "A fully responsive, interactive calculator built with vanilla HTML5, CSS3, and JavaScript. Clean UI and cross-browser compatible.",
    tags: ["HTML5", "CSS3", "Vanilla JavaScript"],
    github: "https://github.com/rufta-g20/CodeAlpha_Build-a-Calculator",
    demo: "https://rufta-g20.github.io/CodeAlpha_Build-a-Calculator/",
  },
];

export const otherProjects: OtherProject[] = [
  {
    title: "Financial Forecasting Platform",
    description: "Time series forecasting platform for financial data using Python and data analytics.",
    tags: ["Python", "Time Series", "Data Analytics"],
    github: "https://github.com/rufta-g20/Ethiopia-fi-forecast",
  },
  {
    title: "News Sentiment & Market Analysis",
    description: "NLP pipeline for news sentiment extraction and market impact analysis.",
    tags: ["Python", "NLP", "Sentiment Analysis"],
    github: "https://github.com/rufta-g20/week1-news-sentiment",
  },
  {
    title: "Cybersecurity & Fraud Detection Engine",
    description: "Machine learning engine for detecting fraudulent transactions and cybersecurity threats.",
    tags: ["Python", "Machine Learning", "Scikit-Learn"],
    github: "https://github.com/rufta-g20/fraud-detection",
  },
  {
    title: "RAG Complaint Chatbot Architecture",
    description: "Retrieval-augmented generation chatbot architecture for handling customer complaints.",
    tags: ["Python", "RAG", "LLM", "Vector DB"],
    github: "https://github.com/rufta-g20/rag-complaint-chatbot",
  },
  {
    title: "Medical Data Warehouse Pipeline",
    description: "ETL pipeline for medical data warehousing with Telegram integration.",
    tags: ["Python", "Data Warehouse", "Telegram ETL"],
    github: "https://github.com/rufta-g20/medical-telegram-warehouse",
  },
  {
    title: "Financial Portfolio Optimization Model",
    description: "Quantitative finance model for portfolio optimization and risk management.",
    tags: ["Python", "Quant Finance", "Optimization"],
    github: "https://github.com/rufta-g20/portfolio-optimization",
  },
  {
    title: "Brent Crude Oil Price Analytics",
    description: "Time series analysis and forecasting of Brent crude oil prices.",
    tags: ["Python", "Time Series", "Analytics"],
    github: "https://github.com/rufta-g20/brent-oil-analysis",
  },
  {
    title: "Solar Energy Challenge Optimization",
    description: "Exploratory data analysis and optimization for solar energy challenges.",
    tags: ["Python", "Data Analysis", "EDA"],
    github: "https://github.com/rufta-g20/solar-challenge-week0",
  },
  {
    title: "Bank Customer Review Analyzer",
    description: "NLP text mining tool for analyzing bank customer reviews and feedback.",
    tags: ["Python", "NLP", "Text Mining"],
    github: "https://github.com/rufta-g20/bank_review_analysis",
  },
  {
    title: "Insurance Data Optimization Model",
    description: "Machine learning model for risk modeling and insurance data optimization.",
    tags: ["Python", "ML", "Risk Modeling"],
    github: "https://github.com/rufta-g20/10academy-week3-insurance",
  },
  {
    title: "Personal Portfolio Layout",
    description: "Responsive portfolio site built with HTML, CSS, and JavaScript.",
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/rufta-g20/CodeAlpha_Build-Your-Own-Portfolio-Site",
  },
  {
    title: "Interactive QR Code Card",
    description: "Frontend Mentor challenge: interactive QR code card component.",
    tags: ["HTML", "CSS", "Frontend Mentor"],
    github: "https://github.com/rufta-g20/qr-code-frontend-mentor",
  },
];