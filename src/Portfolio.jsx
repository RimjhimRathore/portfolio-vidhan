import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Download, Moon, Sun, Code, Award, BookOpen, Briefcase } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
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

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const experiences = [
    {
      company: "Achievers",
      role: "Software Engineer",
      organization: "ValueLabs",
      period: "2025 – Present",
      location: "Hyderabad, India",
      achievements: [
        "Migrated core system APIs from V2 to V5 in PHP, enhancing performance, strengthening security, and improving maintainability",
        "Conducted thorough testing to ensure zero downtime during transition",
        "Developed and optimized features for the Award & Approval Center, improving efficiency in managing nominations, approvals, and recognitions",
        "Proposed and developed a proof-of-concept for a new leaderboard feature, adding functionality that was previously unavailable"
      ]
    },
    {
      company: "WebMD",
      role: "Software Engineer",
      organization: "ValueLabs",
      period: "2023 – 2025",
      location: "Hyderabad, India",
      achievements: [
        "Designed, developed, and maintained robust APIs using Python, FastAPI, and Flask, ensuring scalability and performance",
        "Built cutting-edge AI solutions leveraging LLMs and ChromaDB including personalized bio generation, review summarization, and false review detection",
        "Contributed to Code Review feature of a VS Code plugin similar to GitHub Copilot, enhancing developer productivity by 30%",
        "Led multiple POCs simultaneously, transforming complex client requirements into working prototypes",
        "Awarded Star of the Month for delivering high-impact AI solutions",
        "Created comprehensive documentation and demo videos, showcasing strong communication and teamwork skills"
      ]
    }
  ];

  const projects = [
    {
      title: "AI-Powered Resume Analyzer",
      description: "AI tool that reads resumes, provides personalized suggestions, and scores them based on job descriptions with instant feedback.",
      tech: ["Python", "Groq", "Streamlit", "Mistral", "LangChain"],
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&h=600&fit=crop",
      highlights: "Reduced resume screening time by 70% in test runs"
    },
    {
      title: "Image Semantic Search App",
      description: "Image search engine for personal dataset (~20 GB) that finds visually and contextually similar images with smart metadata filters.",
      tech: ["Python", "ChromaDB", "Streamlit", "Groq", "LangChain"],
      image: "https://community.nasscom.in/sites/default/files/styles/560_x_350/public/media/images/semantic-search-nlp-banner-960x600-01.jpg.webp?itok=-pD3m4h4",
      highlights: "Delivers top-5 image matches in under one second"
    },
    {
      title: "Local News Summarizer",
      description: "Tool that fetches real-time local news, summarizes it into concise points, and tags sentiment with AI-driven analysis.",
      tech: ["Python", "LangChain", "Groq", "News APIs"],
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop",
      highlights: "Achieved over 90% accuracy in sentiment tagging"
    },
    {
      title: "LinkedIn Post Generator",
      description: "AI tool to generate LinkedIn posts including captions, hashtags, and tone suggestions with semantic search for style matching.",
      tech: ["Python", "ChromaDB", "Groq", "LangChain"],
      image: "https://cdn.prod.website-files.com/65b0e179d4655faa9e6eedab/661264ab3ae6c5ad1735e106_Frame-4280-6-1536x768.webp",
      highlights: "Reduced content creation time from 30 minutes to under 3 minutes"
    }
  ];

  const skills = {
    "Programming Languages": ["Python", "JavaScript", "PHP"],
    "Frameworks": ["Flask", "FastAPI"],
    "AI/ML": ["LLMs", "Langchain", "TensorFlow", "spaCy", "Generative AI"],
    "IT Constructs": ["SQL", "PostgreSQL", "System Design", "Git"],
    "Libraries": ["Pandas", "NumPy", "Pydantic", "Tesseract", "EasyOCR", "gTTS", "PyPDF2"]
  };

  const certifications = [
    "Full Stack With Python by Fynd Academy",
    "Python: AI, Machine Learning, Data Science by CodeBasics",
    "ChatGPT Prompt Engineering for Developers by DeepLearning.ai"
  ];

  const achievements = [
    "Awarded Star of the Month at ValueLabs for delivering high-impact AI solutions",
    "Solved 350+ problems across LeetCode & GeeksforGeeks",
    "Mentored around 50+ students during college",
    "Conducted training and seminars for school students during COVID-19 pandemic"
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isDarkMode ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-sm border-b ${isDarkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
              VR
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6">
              {['home', 'about', 'experience', 'skills', 'projects', 'achievements', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors text-sm ${
                    activeSection === section
                      ? 'text-blue-500'
                      : isDarkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section}
                </button>
              ))}
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'}`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-200'}`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'} border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="px-4 py-4 space-y-3">
              {['home', 'about', 'experience', 'skills', 'projects', 'achievements', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left capitalize py-2"
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 p-1">
              <div className={`w-full h-full rounded-full ${isDarkMode ? 'bg-gray-900' : 'bg-white'} flex items-center justify-center text-4xl font-bold`}>
                VR
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              Hi, I'm <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Vidhan Rathore</span>
            </h1>
            <p className="text-xl md:text-2xl mb-2 text-gray-400">Software Engineer | Backend & AI Specialist</p>
            <p className={`text-lg ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto mb-8`}>
              Enthusiastic software engineer with 2.5 years of experience in Backend development, 
              specializing in Python and AI-driven applications. Proven ability to develop scalable APIs, 
              integrate LLMs for innovative solutions, and optimize performance under tight deadlines.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`px-8 py-3 rounded-lg font-semibold border-2 ${
                  isDarkMode ? 'border-gray-700 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'
                } hover:scale-105 transition-all`}
              >
                Get In Touch
              </button>
            </div>
            <div className="flex justify-center items-center space-x-4">
              <a href="https://github.com/vidhanrathore/" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-500/10 rounded-lg hover:bg-blue-500/20 transition-colors">
                <Github size={24} className="text-blue-500" />
              </a>
              <a href="https://www.linkedin.com/in/vidhan-rathore/" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-500/10 rounded-lg hover:bg-blue-500/20 transition-colors">
                <Linkedin size={24} className="text-blue-500" />
              </a>
              <a href="mailto:rathorevidhan2001@gmail.com" className="p-3 bg-blue-500/10 rounded-lg hover:bg-blue-500/20 transition-colors">
                <Mail size={24} className="text-blue-500" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      {/* <section id="about" className={`py-20 px-4 ${isDarkMode ? 'bg-gray-800/50' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">About Me</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-full h-96 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center">
                <Code size={120} className="text-blue-500" />
              </div>
            </div>
            <div>
              <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-4 leading-relaxed`}>
                <span className="text-blue-500 font-semibold">Software Engineer</span> based in Hyderabad, India, 
                with a passion for building innovative backend systems and AI-driven solutions.
              </p>
              <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-4 leading-relaxed`}>
                Currently working at <span className="font-semibold">ValueLabs</span>, I specialize in developing 
                scalable APIs using Python, FastAPI, and Flask, while integrating cutting-edge AI technologies 
                like LLMs and Generative AI to solve complex problems.
              </p>
              <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed`}>
                With a strong foundation in Data Structures & Algorithms (350+ problems solved), I combine 
                technical expertise with a passion for mentoring and continuous learning.
              </p>
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} mb-6`}>
                <h3 className="font-semibold mb-2 text-blue-500">Education</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="font-semibold">B.Tech in ECE</span><br />
                  Samrat Ashok Technological Institute<br />
                  CGPA: 8.78/10 (2019-2023)
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <a href="https://github.com/vidhanrathore/" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/vidhan-rathore/" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:rathorevidhan2001@gmail.com" className="p-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                  <Mail size={24} />
                </a>
                <button className="flex items-center space-x-2 px-6 py-3 border-2 border-blue-500 rounded-lg hover:bg-blue-500 transition-colors">
                  <Download size={20} />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      <section id="about" className={`py-20 px-4 ${isDarkMode ? 'bg-gray-800/50' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">About Me</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://miro.medium.com/v2/resize:fill:64:64/1*UvFbYeL_4JLcnFcma9z0eg.png" 
                  alt="Vidhan Rathore"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div>
              <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-4 leading-relaxed`}>
                <span className="text-blue-500 font-semibold">Software Engineer</span> based in Hyderabad, India, 
                with a passion for building innovative backend systems and AI-driven solutions.
              </p>
              <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-4 leading-relaxed`}>
                Currently working at <span className="font-semibold">ValueLabs</span>, I specialize in developing 
                scalable APIs using Python, FastAPI, and Flask, while integrating cutting-edge AI technologies 
                like LLMs and Generative AI to solve complex problems.
              </p>
              <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-6 leading-relaxed`}>
                With a strong foundation in Data Structures & Algorithms (350+ problems solved), I combine 
                technical expertise with a passion for mentoring and continuous learning.
              </p>
              <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'} mb-6`}>
                <h3 className="font-semibold mb-2 text-blue-500">Education</h3>
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <span className="font-semibold">B.Tech in ECE</span><br />
                  Samrat Ashok Technological Institute<br />
                  CGPA: 8.78/10 (2019-2023)
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <a href="https://github.com/vidhan" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/vidhan" target="_blank" rel="noopener noreferrer" className="p-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:rathorevidhan2001@gmail.com" className="p-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                  <Mail size={24} />
                </a>
                <button className="flex items-center space-x-2 px-6 py-3 border-2 border-blue-500 rounded-lg hover:bg-blue-500 transition-colors">
                  <Download size={20} />
                  <span>Resume</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Work Experience</span>
          </h2>
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} hover:border-blue-500 transition-all`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-500 mb-1">{exp.role}</h3>
                    <p className="text-xl font-semibold mb-1">{exp.company} • {exp.organization}</p>
                    <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{exp.location}</p>
                  </div>
                  <div className={`mt-2 md:mt-0 px-4 py-2 rounded-lg ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-100'} text-blue-500 font-semibold`}>
                    {exp.period}
                  </div>
                </div>
                <ul className="space-y-3 mt-6">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className={`flex items-start ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="text-blue-500 mr-3 mt-1">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-20 px-4 ${isDarkMode ? 'bg-gray-800/50' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Technical Skills</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(skills).map(([category, items], idx) => (
              <div
                key={idx}
                className={`p-6 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} hover:border-blue-500 transition-all hover:shadow-lg`}
              >
                <h3 className="text-xl font-bold mb-4 text-blue-500">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <span
                      key={i}
                      className={`px-3 py-1 text-sm rounded-full ${isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className={`mt-8 p-6 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <h3 className="text-xl font-bold mb-4 text-blue-500">Problem Solving</h3>
            <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              Strong Data Structures & Algorithms foundation with <span className="font-semibold text-blue-500">350+ problems solved</span> across LeetCode and GeeksforGeeks
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Personal Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`rounded-xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} hover:shadow-2xl transition-all hover:scale-105`}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                    {project.description}
                  </p>
                  <div className={`p-3 rounded-lg ${isDarkMode ? 'bg-blue-500/10' : 'bg-blue-50'} mb-4`}>
                    <p className="text-blue-500 font-semibold text-sm">✨ {project.highlights}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-sm bg-blue-500/20 text-blue-400 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Certifications Section */}
      <section id="achievements" className={`py-20 px-4 ${isDarkMode ? 'bg-gray-800/50' : 'bg-white'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Achievements & Certifications</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Achievements */}
            <div className={`p-8 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center mb-6">
                <Award size={32} className="text-blue-500 mr-3" />
                <h3 className="text-2xl font-bold">Achievements</h3>
              </div>
              <ul className="space-y-4">
                {achievements.map((achievement, idx) => (
                  <li key={idx} className={`flex items-start ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <span className="text-blue-500 mr-3 mt-1">🏆</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Certifications */}
            <div className={`p-8 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-gray-50'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
              <div className="flex items-center mb-6">
                <BookOpen size={32} className="text-blue-500 mr-3" />
                <h3 className="text-2xl font-bold">Certifications</h3>
              </div>
              <ul className="space-y-4">
                {certifications.map((cert, idx) => (
                  <li key={idx} className={`flex items-start ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    <span className="text-blue-500 mr-3 mt-1">📜</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
              <div className={`mt-6 p-4 rounded-lg ${isDarkMode ? 'bg-gray-900' : 'bg-white'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-300'}`}>
                <h4 className="font-semibold text-blue-500 mb-2">Extracurricular</h4>
                <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  Passionate about strategy games such as chess and carrom, and an avid reader
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">Get In Touch</span>
          </h2>
          <div className={`p-8 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-white'} border ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="text-center mb-8">
              <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <a href="mailto:rathorevidhan2001@gmail.com" className="flex items-center space-x-2 px-6 py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                  <Mail size={20} />
                  <span>rathorevidhan2001@gmail.com</span>
                </a>
                <a href="tel:+916232371031" className="flex items-center space-x-2 px-6 py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors">
                  <span>📱</span>
                  <span>+91-6232371031</span>
                </a>
              </div>
            </div>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold">Name</label>
                  <input
                    type="text"
                    className={`w-full px-4 py-3 rounded-lg ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-300'} border focus:border-blue-500 focus:outline-none`}
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Email</label>
                  <input
                    type="email"
                    className={`w-full px-4 py-3 rounded-lg ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-300'} border focus:border-blue-500 focus:outline-none`}
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-semibold">Subject</label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 rounded-lg ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-300'} border focus:border-blue-500 focus:outline-none`}
                  placeholder="What's this about?"
                />
              </div>
              <div>
                <label className="block mb-2 font-semibold">Message</label>
                <textarea
                  rows="5"
                  className={`w-full px-4 py-3 rounded-lg ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-gray-50 border-gray-300'} border focus:border-blue-500 focus:outline-none`}
                  placeholder="Your message..."
                ></textarea>
              </div>
              <button
                onClick={() => alert('Thanks for your message! This is a demo - integrate with a backend to send real emails.')}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 px-4 border-t ${isDarkMode ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-white'}`}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center space-x-6 mb-4">
            <a href="https://github.com/vidhanrathore/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/vidhan-rathore/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="mailto:rathorevidhan2001@gmail.com" className="hover:text-blue-500 transition-colors">
              <Mail size={24} />
            </a>
          </div>
          <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
            © 2024 Vidhan Rathore. Built with React & Tailwind CSS
          </p>
          <p className={`text-sm mt-2 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
            Hyderabad, India
          </p>
        </div>
      </footer>
    </div>
  );
}