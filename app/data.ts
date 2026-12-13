export const profile = {
  name: "Rahul Kumar",
  headline: "AI / LLM Engineer",
  email: "rahulkumardayscame@gmail.com",
  phone: "+91 8434529271",
  location: "Bengaluru, Karnataka, India",
  intro: "I build intelligent systems, autonomous AI agents and next-generation applications that solve real-world problems.",
  about: "I am a third-year BCA student specializing in Artificial Intelligence and Machine Learning at Presidency University, Bengaluru. I have hands-on experience building retrieval-augmented generation systems, multi-agent research workflows, vector search applications and full-stack web applications.",
};

export const projects = [
  { slug: "nexora", title: "NEXORA", subtitle: "AI Agent Testing Platform", category: "Agentic AI", status: "Completed", description: "An end-to-end platform for deterministic AI agent testing, evaluation and traceable execution evidence.", technologies: ["FastAPI", "LangGraph", "Stateful Mock APIs"], accent: "#9cff57" },
  { slug: "rag-bot", title: "RAG Bot", subtitle: "AI-Powered PDF Chatbot", category: "Generative AI", status: "Completed", description: "Multi-file PDF ingestion and semantic retrieval with a local sentiment model and glassmorphic interface.", technologies: ["Python", "FAISS", "DistilBERT"], accent: "#62d0ff" },
  { slug: "research-agent", title: "Research Agent", subtitle: "Author & Publisher Discovery", category: "Multi-Agent AI", status: "Completed", description: "A multi-agent workflow that discovers sources, extracts publication metadata and indexes structured records.", technologies: ["LangGraph", "ChromaDB", "Python"], accent: "#b78cff" },
  { slug: "bibliographia", title: "Bibliographia", subtitle: "Publisher Discovery Dashboard", category: "Full Stack", status: "Completed", description: "Publisher discovery with author-book knowledge graphs, analytics and hierarchy views.", technologies: ["React", "Open Library", "Google Books"], accent: "#ff6b9d" },
  { slug: "she-can", title: "She Can Foundation", subtitle: "NGO Web Platform", category: "Full Stack", status: "Completed", description: "A responsive NGO portal with inquiry management, email verification and content management.", technologies: ["React", "Node.js", "Nodemailer"], accent: "#ffc857" },
];

export const skillGroups = [
  { title: "Programming", items: ["Python", "Java", "JavaScript", "TypeScript", "C++", "HTML", "CSS"] },
  { title: "AI & LLM Engineering", items: ["RAG", "Prompt Engineering", "Embeddings", "LLM Orchestration", "Structured Extraction"] },
  { title: "Agentic Frameworks", items: ["LangGraph", "LangChain", "MCP"] },
  { title: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
  { title: "APIs & Libraries", items: ["OpenAI API", "REST APIs", "NumPy", "Pandas", "Scikit-learn", "TensorFlow", "DistilBERT"] },
  { title: "Databases & Vector Search", items: ["MySQL", "FAISS", "ChromaDB"] },
  { title: "Developer Tools", items: ["Git", "GitHub", "Debugging", "Rapid Prototyping"] },
];

export const certificates = [
  "Gen AI Agents: Transform Your Organization — Google",
  "Gen AI Apps: Transform Your Work — Google",
  "Gen AI: Navigate the Landscape — Google",
  "Gen AI: Unlock Foundational Concepts — Google",
  "Discover the Art of Prompting — Google",
  "Use AI as a Creative or Expert Partner — Google",
  "Design Prompts for Everyday Work Tasks — Google",
  "Google AI Essentials — Google",
  "Google Prompting Essentials — Coursera",
  "Introduction to Generative AI — Google",
  "Claude 101 — Claude Academy",
  "AI Fluency: Framework and Foundations — Claude Academy",
];
