import { useState, useEffect } from 'react'
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  ExternalLink, 
  Code, 
  Database, 
  Cloud, 
  TestTube, 
  BarChart3, 
  GraduationCap, 
  Menu, 
  X, 
  ChevronDown,
  Calendar,
  TrendingUp,
  Zap,
  Target,
  CheckCircle,
  Brain,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [typedText, setTypedText] = useState('')
  
  const roles = [
    'Software Engineer',
    'Backend Developer', 
    'QA Engineer',
    'Data Engineer',
    'Financial Engineer'
  ]
  
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)

  useEffect(() => {
    const currentRole = roles[currentRoleIndex]
    let charIndex = 0
    
    const typeInterval = setInterval(() => {
      if (charIndex <= currentRole.length) {
        setTypedText(currentRole.slice(0, charIndex))
        charIndex++
      } else {
        clearInterval(typeInterval)
        setTimeout(() => {
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
        }, 2000)
      }
    }, 100)

    return () => clearInterval(typeInterval)
  }, [currentRoleIndex])

  const skills = {
    languages: ['Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML5', 'CSS3', 'Bash', 'Java', 'C++'],
    frameworks: ['Django', 'FastAPI', 'Express.js', 'React', 'Node.js', 'Next.js', 'Vue.js', 'Flask', 'Spring Boot'],
    testing: ['Cypress', 'Selenium', 'Jest', 'PyTest', 'Postman', 'API Testing', 'Performance Testing', 'Unit Testing', 'Integration Testing', 'AI Model Testing', 'Prompt Engineering Testing'],
    databases: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firestore', 'Redis', 'SQLite', 'BigQuery', 'DynamoDB'],
    cloud: ['AWS', 'Firebase', 'Docker', 'Kubernetes', 'CI/CD', 'GitHub Actions', 'Jenkins', 'Terraform', 'Nginx'],
    tools: ['Git', 'Jira', 'Grafana', 'Sentry', 'SonarQube', 'Webpack', 'Vite', 'ESLint', 'Prettier'],
    data: ['Pandas', 'Jupyter', 'Tableau', 'BigQuery', 'NumPy', 'Matplotlib', 'Apache Spark', 'ETL Pipelines'],
    ai: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Hugging Face', 'OpenAI API', 'LangChain', 'MLflow', 'Weights & Biases', 'AI Bias Testing', 'Model Validation', 'Generative AI Testing', 'LLM Evaluation']
  }

  const experiences = [
    {
      title: 'Software Test Engineer',
      company: 'Flawless Workflow',
      period: 'Sep 2024 - Present',
      location: 'Netherlands (Remote)',
      description: 'Leading end-to-end test automation, AI system validation, and backend development for business process automation solutions.',
      achievements: [
        'Increased test coverage by 80% using Cypress automation',
        'Improved system reliability by 40% through API testing',
        'Reduced deployment time by 50% with CI/CD pipelines',
        'Reduced requirement misunderstandings by 30% with BDD scenarios',
        'Implemented AI model testing framework for generative AI systems'
      ],
      technologies: ['Cypress', 'Django Rest Framework', 'CI/CD', 'API Testing', 'Selenium', 'Jest', 'GitHub Actions', 'Docker', 'AI Model Testing', 'LLM Evaluation']
    },
    {
      title: 'Backend Engineer / Data Engineer',
      company: 'Leja Ltd (formerly Asilimia)',
      period: 'Jan 2024 - Sep 2024',
      location: 'Nairobi, Kenya',
      description: 'Spearheaded microservices migration and payment system integrations for fintech solutions.',
      achievements: [
        'Improved performance by 40% migrating from Firebase to microservices',
        'Enhanced data integrity by 50% with PostgreSQL solutions',
        'Reduced incident resolution time by 60% with monitoring setup',
        'Enabled 65% faster deployments with optimized CI/CD'
      ],
      technologies: ['FastAPI', 'PostgreSQL', 'Node.js', 'BigQuery', 'Grafana', 'GitHub Actions', 'Docker', 'Kubernetes', 'Redis', 'Nginx']
    },
    {
      title: 'QA Engineer / Backend Support',
      company: 'Leja Ltd (formerly Asilimia)',
      period: '2022 - 2023',
      location: 'Nairobi, Kenya',
      description: 'Comprehensive software testing and API development support for fintech applications.',
      achievements: [
        'Reduced post-release bugs by 70% through comprehensive testing',
        'Improved regression testing efficiency by 60% with automation',
        'Improved issue resolution time by 40% with defect tracking',
        'Supported API design using Django Rest Framework'
      ],
      technologies: ['Django Rest Framework', 'Jira', 'Automated Testing', 'API Design', 'PostgreSQL', 'Postman', 'Git']
    }
  ]

  const projects = [
    {
      title: 'Enterprise ERP System',
      description: 'Comprehensive full-stack ERP solution featuring advanced modules for back office operations, sales management, inventory control, production planning, and dispatch optimization. Built with modern architecture patterns and scalable microservices design.',
      technologies: ['Python', 'Django', 'React', 'PostgreSQL', 'Redis', 'Docker', 'Nginx', 'Celery'],
      features: ['Role-based Access Control', 'Payment Gateway Integration', 'Real-time Analytics', 'Multi-tenant Architecture'],
      status: 'In Development',
      period: '2023 - Present'
    },
    {
      title: 'Microservices Architecture Migration',
      description: 'Led comprehensive migration from monolithic Firebase architecture to scalable microservices, implementing containerization, orchestration, and advanced monitoring solutions for enterprise-grade performance.',
      technologies: ['FastAPI', 'PostgreSQL', 'Docker', 'Kubernetes', 'Grafana', 'Prometheus', 'GitHub Actions'],
      features: ['40% Performance Improvement', '30% Cost Reduction', 'Enhanced Scalability', 'Zero-downtime Deployment'],
      status: 'Completed',
      period: '2024'
    },
    {
      title: 'ML-Powered Loan Default Prediction',
      description: 'Advanced machine learning model utilizing Random Forest algorithms for accurate loan default prediction, featuring comprehensive data preprocessing, feature engineering, and real-time risk assessment capabilities.',
      technologies: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter', 'NumPy', 'Matplotlib', 'Flask'],
      features: ['Machine Learning', 'Financial Risk Analysis', 'Data Visualization', 'Real-time Predictions'],
      status: 'Completed',
      period: '2022'
    },
    {
      title: 'Advanced Test Automation Framework',
      description: 'Enterprise-grade testing framework implementing comprehensive end-to-end, integration, and unit testing strategies with automated reporting, parallel execution, and CI/CD integration.',
      technologies: ['Cypress', 'Selenium', 'JavaScript', 'CI/CD', 'Jest', 'GitHub Actions', 'Docker'],
      features: ['80% Test Coverage Increase', '60% Efficiency Improvement', 'Automated Reporting', 'Parallel Execution'],
      status: 'Completed',
      period: '2024'
    },
    {
      title: 'AI System Testing & Validation Platform',
      description: 'Comprehensive AI testing framework for generative AI systems, LLM evaluation, and model validation. Features automated prompt engineering testing, bias detection, performance benchmarking, and safety validation for production AI deployments.',
      technologies: ['Python', 'TensorFlow', 'PyTorch', 'Hugging Face', 'OpenAI API', 'LangChain', 'MLflow', 'Weights & Biases'],
      features: ['Generative AI Testing', 'LLM Evaluation', 'AI Bias Detection', 'Model Performance Benchmarking', 'Prompt Engineering Validation', 'Safety Testing'],
      status: 'In Development',
      period: '2024 - Present'
    }
  ]

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm border-b border-slate-700 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-xl font-bold text-white">
              Vincent Kirui
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-slate-300 hover:text-white transition-colors duration-200"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-300 hover:text-white"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden bg-slate-800 border-t border-slate-700">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {['About', 'Experience', 'Skills', 'Projects', 'Contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block w-full text-left px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-md"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-6">
              Vincent{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
                Kirui
              </span>
            </h1>
            <div className="text-xl sm:text-2xl lg:text-3xl text-slate-300 mb-8 h-12">
              <span className="text-blue-400">{typedText}</span>
              <span className="animate-pulse">|</span>
            </div>
            <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-12 leading-relaxed">
              Innovative Software Engineer with 3+ years of expertise in full-stack development, 
              test automation, and data engineering. Proven track record of architecting scalable 
              microservices, implementing robust CI/CD pipelines, and delivering high-performance 
              solutions that drive 40% performance improvements and 80% test coverage increases.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={() => scrollToSection('projects')}
              className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-3 text-lg"
            >
              View Projects
            </Button>
            <Button 
              variant="outline" 
              onClick={() => scrollToSection('contact')}
              className="border-slate-400 text-slate-300 hover:bg-slate-800 px-8 py-3 text-lg"
            >
              Get In Touch
            </Button>
          </div>

          <div className="mt-16 animate-bounce hover:animate-none transition-all duration-300">
            <button 
              onClick={() => scrollToSection('about')}
              className="mx-auto text-slate-400 hover:text-white hover:scale-110 transition-all duration-300 cursor-pointer group"
              aria-label="Scroll to About section"
            >
              <ChevronDown size={32} className="group-hover:translate-y-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            About Me
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                <h3 className="text-2xl font-semibold text-white mb-6">My Journey</h3>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  I bring a unique blend of Financial Engineering expertise from JKUAT and cutting-edge 
                  software development skills. This distinctive background enables me to architect 
                  sophisticated fintech solutions while maintaining deep understanding of financial 
                  systems, risk management, and regulatory compliance.
                </p>
                <p className="text-slate-300 mb-6 leading-relaxed">
                  Currently spearheading test automation and backend development at Flawless Workflow, 
                  I've successfully orchestrated enterprise-scale migrations from legacy systems to 
                  modern microservices architectures, consistently delivering measurable business impact 
                  through performance optimization and cost reduction strategies.
                </p>
                
                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400">3+</div>
                    <div className="text-slate-300 text-sm">Years Experience</div>
                  </div>
                  <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-2xl font-bold text-teal-400">80%</div>
                    <div className="text-slate-300 text-sm">Test Coverage Increase</div>
                  </div>
                  <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-400">40%</div>
                    <div className="text-slate-300 text-sm">Performance Improvement</div>
                  </div>
                  <div className="text-center p-4 bg-slate-700/50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-400">60%</div>
                    <div className="text-slate-300 text-sm">Faster Issue Resolution</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700">
                <h3 className="text-2xl font-semibold text-white mb-6">Key Achievements</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <div className="text-white font-medium">Microservices Migration Leadership</div>
                      <div className="text-slate-400 text-sm">Led team of 5 in migrating legacy system, achieving 40% performance improvement and 30% cost reduction</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <div className="text-white font-medium">Automated Testing Framework</div>
                      <div className="text-slate-400 text-sm">Implemented framework increasing test coverage by 80% and reducing regression testing time by 60%</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-green-400 mt-1 flex-shrink-0" size={20} />
                    <div>
                      <div className="text-white font-medium">Data Pipeline Development</div>
                      <div className="text-slate-400 text-sm">Developed pipeline improving data processing efficiency by 50%, enabling real-time analytics</div>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h4 className="text-lg font-semibold text-white mb-4">Education</h4>
                  <div className="flex items-center space-x-3">
                    <GraduationCap className="text-blue-400" size={24} />
                    <div>
                      <div className="text-white font-medium">Bachelor of Science (Financial Engineering)</div>
                      <div className="text-slate-400">Jomo Kenyatta University of Agriculture and Technology</div>
                      <div className="text-slate-400 text-sm">2017-2022 • 2nd Upper Division</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            Work Experience
          </h2>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <CardTitle className="text-xl text-white mb-2">{exp.title}</CardTitle>
                      <CardDescription className="text-blue-400 font-medium text-lg">{exp.company}</CardDescription>
                    </div>
                    <div className="text-right mt-4 lg:mt-0">
                      <div className="flex items-center text-slate-400 mb-1">
                        <Calendar className="mr-2" size={16} />
                        {exp.period}
                      </div>
                      <div className="flex items-center text-slate-400">
                        <MapPin className="mr-2" size={16} />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 mb-6">{exp.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Key Achievements:</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {exp.achievements.map((achievement, i) => (
                        <div key={i} className="flex items-start space-x-2">
                          <TrendingUp className="text-green-400 mt-1 flex-shrink-0" size={16} />
                          <span className="text-slate-300 text-sm">{achievement}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="bg-slate-700 text-slate-300">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            Technical Skills
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Code className="mr-3 text-blue-400" size={24} />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.languages.map((skill, i) => (
                    <Badge key={i} className="bg-blue-600 hover:bg-blue-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Zap className="mr-3 text-teal-400" size={24} />
                  Frameworks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.frameworks.map((skill, i) => (
                    <Badge key={i} className="bg-teal-600 hover:bg-teal-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <TestTube className="mr-3 text-green-400" size={24} />
                  Testing
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.testing.map((skill, i) => (
                    <Badge key={i} className="bg-green-600 hover:bg-green-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Database className="mr-3 text-purple-400" size={24} />
                  Databases
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.databases.map((skill, i) => (
                    <Badge key={i} className="bg-purple-600 hover:bg-purple-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Cloud className="mr-3 text-orange-400" size={24} />
                  Cloud &amp; DevOps
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.cloud.map((skill, i) => (
                    <Badge key={i} className="bg-orange-600 hover:bg-orange-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <BarChart3 className="mr-3 text-pink-400" size={24} />
                  Data Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.data.map((skill, i) => (
                    <Badge key={i} className="bg-pink-600 hover:bg-pink-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Zap className="mr-3 text-indigo-400" size={24} />
                  Tools
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((skill, i) => (
                    <Badge key={i} className="bg-indigo-600 hover:bg-indigo-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-white">
                  <Brain className="mr-3 text-cyan-400" size={24} />
                  AI & Machine Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.ai.map((skill, i) => (
                    <Badge key={i} className="bg-cyan-600 hover:bg-cyan-700">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </CardTitle>
                      <div className="flex items-center space-x-4 text-sm text-slate-400">
                        <span>{project.period}</span>
                        <Badge 
                          variant={project.status === 'Completed' ? 'default' : 'secondary'}
                          className={project.status === 'Completed' ? 'bg-green-600' : 'bg-yellow-600'}
                        >
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                    <ExternalLink className="text-slate-400 group-hover:text-blue-400 transition-colors" size={20} />
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 mb-6">{project.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Key Features:</h4>
                    <div className="space-y-2">
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <Target className="text-green-400" size={16} />
                          <span className="text-slate-300 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-white font-semibold mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <Badge key={i} variant="outline" className="border-slate-600 text-slate-300">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-12 text-center">
            Get In Touch
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-white mb-6">Let's Connect</h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                I'm passionate about collaborating on innovative projects that push technological boundaries. 
                Whether you're seeking a seasoned software engineer for complex system architecture, 
                fintech solution development, or test automation leadership, I'd welcome the opportunity 
                to discuss how we can create exceptional solutions together.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <div className="text-white font-medium">Email</div>
                    <a href="mailto:kiruivinie1@gmail.com" className="text-blue-400 hover:text-blue-300">
                      kiruivinie1@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-green-600 p-3 rounded-lg">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <div className="text-white font-medium">Phone</div>
                    <a href="tel:+254799476072" className="text-green-400 hover:text-green-300">
                      +254 799 476 072
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-purple-600 p-3 rounded-lg">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <div className="text-white font-medium">Location</div>
                    <div className="text-purple-400">Nairobi, Kenya</div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="text-white font-semibold mb-4">Follow Me</h4>
                <div className="flex space-x-4">
                  <a 
                    href="https://github.com/Kipngetich98" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-slate-700 hover:bg-slate-600 p-3 rounded-lg transition-colors"
                  >
                    <Github className="text-white" size={24} />
                  </a>
                  <a 
                    href="https://linkedin.com/in/vincent-kirui" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg transition-colors"
                  >
                    <Linkedin className="text-white" size={24} />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <Card className="bg-slate-800/50 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Send a Message</CardTitle>
                  <CardDescription className="text-slate-400">
                    I'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div>
                      <label className="block text-white font-medium mb-2">Name</label>
                      <input 
                        type="text" 
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-white font-medium mb-2">Email</label>
                      <input 
                        type="email" 
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-white font-medium mb-2">Message</label>
                      <textarea 
                        rows={5}
                        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 resize-none"
                        placeholder="Tell me about your project or opportunity..."
                      />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white py-3">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400">
            © 2024 Vincent Kipngetich Kirui. Built with React, TypeScript, and Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
