import { useState, useEffect } from 'react';
import { ChevronDown, Target, TrendingUp, Mail, Phone, Menu, Linkedin, Award, Users, Lightbulb, Rocket, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "AI Engineer with experience building and deploying Agentic AI, LLM applications, and Retrieval-Augmented Generation (RAG) pipelines using Python, LangChain/LlamaIndex, and AWS. Delivered measurable gains by increasing ingestion throughput 3×, improving extraction quality by 35% F1, and reducing manual curation effort by 40% through scalable backend services and human-in-the-loop tooling. Trained and evaluated computer vision and ML models (CNN, ViT, U-Net) on 500K+ images and integrated containerized ETL and CI/CD workflows to strengthen reliability, consistency, and production readiness.";

  const experience = [
    {
      company: "J. Craig Venter Institute",
      role: "AI Engineer Intern",
      location: "Rockville, MD",
      dates: "Jul 2025 – Present",
      highlights: [
        "Architected and deployed an Agentic AI-driven literature mining system using LangChain Agents, Gemini, and Llama models to automate biomedical evidence discovery, reducing manual curation effort by 40%.",
        "Engineered a resilient NCBI E-utilities ingestion pipeline with rate limiting, retry logic, and batch orchestration, increasing PubMed data throughput by 3× while maintaining API compliance.",
        "Improved extraction accuracy by 35% F1 by implementing structured prompt evaluation, version control, and a Streamlit-based expert-reviewed interface.",
        "Containerized a Python/R ETL pipeline with Docker and deployed serverless workloads on AWS Lambda and S3, reducing manual data preparation effort by 70% and improving deployment consistency."
      ]
    },
    {
      company: "Commonwealth Cyber Initiative",
      role: "Graduate Research Assistant",
      location: "Arlington, VA",
      dates: "Aug 2024 – May 2025",
      highlights: [
        "Curated and labeled a 500K+ image USGS HIVIS/NWIS dataset across 111 sites, enabling scalable model development and evaluation across diverse environmental conditions and seasonal variability.",
        "Engineered a computer vision preprocessing pipeline using OpenCV and U-Net segmentation with day/night classification and water-pixel filtering, improving dataset signal quality and reducing noisy frames to strengthen model training inputs.",
        "Trained and evaluated CNN and Vision Transformer regression models in PyTorch/TensorFlow with CUDA, achieving 89% test accuracy across seasonal splits for CDOM prediction and establishing reproducible training/evaluation workflows."
      ]
    },
    {
      company: "Wipro Ltd.",
      role: "Software Developer",
      location: "Pune, India",
      dates: "May 2022 – Jul 2023",
      highlights: [
        "Delivered and maintained 10+ production ASP.NET Core services and REST APIs, executing scheduled releases on time and enforcing engineering standards for stability, security, and maintainability in customer-facing systems.",
        "Restored system reliability by resolving 40+ production incidents within defined SLA timelines, executing root-cause analysis and permanent fixes to reduce recurrence and improve uptime by 20%.",
        "Automated Tableau Server refresh workflows to standardize reporting operations, cutting reporting turnaround time by 15% and reducing manual operational overhead for recurring releases."
      ]
    }
  ];

  const projects = [
    {
      title: "Career Compass",
      subtitle: "RAG Career Guidance Platform",
      category: "AI/ML Application",
      introduction: "Developed a personalized Retrieval-Augmented Generation (RAG) application for career guidance, leveraging BLS data to generate role-specific recommendations with retrieval-grounded responses.",
      problem: "Job seekers need personalized, data-driven career guidance based on current market trends and their specific backgrounds, but existing solutions lack grounding in authoritative data sources.",
      objective: "Build a RAG-based platform that indexes U.S. Bureau of Labor Statistics content to provide accurate, context-aware career recommendations with conversational memory.",
      methodology: [
        "Optimized a personalized RAG application using FastAPI and ChromaDB.",
        "Indexed U.S. Bureau of Labor Statistics (BLS) content for role-specific recommendations.",
        "Implemented LangChain conversational memory with AWS DynamoDB session persistence.",
        "Deployed on AWS EC2 using Terraform with automated CI/CD pipelines."
      ],
      results: [
        "Generated retrieval-grounded career recommendations with high accuracy.",
        "Improved deployment reliability by 30% through infrastructure automation.",
        "Enabled persistent conversational memory for enhanced user experience.",
        "Successfully integrated multiple AWS services for scalable deployment."
      ],
      conclusion: "Demonstrated expertise in RAG architecture, LLM application development, and cloud deployment for AI-powered career guidance systems."
    }
  ];

  const skillCategories = [
    {
      icon: Target,
      title: 'Programming & Engineering',
      skills: ['Python', 'JavaScript', 'C#', 'SQL', 'Bash', 'Data Structures', 'Algorithms', 'OOP', 'System Design', 'API Development']
    },
    {
      icon: TrendingUp,
      title: 'Backend & Frontend',
      skills: ['FastAPI', 'Flask', 'ASP.NET Core', 'Node.js', 'RESTful APIs', 'Microservices', 'React.js', 'Next.js', 'Dojo Toolkit', 'HTML5', 'CSS3', 'Tailwind CSS', 'D3.js']
    },
    {
      icon: Users,
      title: 'Databases & Cloud',
      skills: ['PostgreSQL', 'MySQL', 'Amazon DynamoDB', 'AWS (EC2, Lambda, S3)', 'Terraform', 'Docker', 'GitHub Actions', 'CI/CD Pipelines', 'Git']
    },
    {
      icon: Lightbulb,
      title: 'AI/ML & Testing',
      skills: ['LangChain', 'LlamaIndex', 'RAG', 'PyTorch', 'TensorFlow', 'LLM Application Development', 'PyTest', 'JUnit', 'Model Evaluation', 'Regression Testing']
    }
  ];

  const education = [
    {
      school: "Virginia Tech",
      degree: "Master of Science in Computer Science",
      location: "Blacksburg, VA",
      dates: "Aug 2023 – May 2025",
      details: "Advanced studies in computer science with focus on artificial intelligence, machine learning, and software engineering."
    }
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            {/* Logo */}
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              SHUBHAM DESHMUKH
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Shubham Deshmukh"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              SHUBHAM DESHMUKH
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              AI Engineer | Agentic AI | LLM & RAG Systems | Python | AWS
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              AVAILABLE FOR OPPORTUNITIES · HYBRID/REMOTE READY
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🤖 VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'DATA THROUGHPUT', value: '3×', detail: 'Ingestion Increase' },
              { label: 'EXTRACTION QUALITY', value: '35%', detail: 'F1 Score Improvement' },
              { label: 'IMAGES PROCESSED', value: '500K+', detail: 'Computer Vision Dataset' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              AI Engineer specializing in Agentic AI, LLM applications, and RAG systems. Experienced in building scalable AI pipelines, computer vision models, and cloud-deployed solutions with measurable impact on efficiency and accuracy.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'Agentic AI & LLMs',
                detail: 'Build and deploy Agentic AI systems using LangChain Agents, Gemini, and Llama models. Architect RAG pipelines with LangChain/LlamaIndex, achieving 35% F1 improvement in extraction quality and 40% reduction in manual curation effort.'
              },
              {
                icon: Rocket,
                title: 'Computer Vision & ML',
                detail: 'Train and evaluate CNN, ViT, and U-Net models on 500K+ images using PyTorch/TensorFlow with CUDA. Develop preprocessing pipelines with OpenCV for segmentation and classification, achieving 89% test accuracy for environmental prediction models.'
              },
              {
                icon: Lightbulb,
                title: 'Cloud & MLOps',
                detail: 'Deploy containerized ETL pipelines on AWS Lambda, S3, and EC2 using Docker and Terraform. Implement CI/CD workflows with GitHub Actions, improving deployment reliability by 30% and reducing manual data preparation by 70%.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              AI engineering and software development experience across biomedical research, environmental monitoring, and enterprise systems.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} · {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              AI/ML applications demonstrating expertise in RAG systems, LLM deployment, and cloud infrastructure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
                <div className="mt-4 flex items-center text-brown hover:text-black transition-colors">
                  <span className="text-sm font-light">View Details</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in detailed methodology or technical implementation?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for comprehensive project documentation.
              </button>
            </p>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              AI/ML engineering, full-stack development, and cloud infrastructure expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} · {edu.dates}
                  </div>
                </div>
                <p className="text-brown leading-relaxed font-light">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss AI engineering, Agentic AI systems, LLM applications, or RAG pipeline opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+15712453663"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 (571) 245-3663
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/shubhdesh/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:shubhamlaxd@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                shubhamlaxd@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2025 Shubham Deshmukh · AI Engineering & LLM Systems.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;