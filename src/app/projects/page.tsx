// src/app/projects/page.tsx
import { Metadata } from 'next'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Projects | Kalingadha Mahantesh',
  description: 'Explore my portfolio of web applications including real-time systems, AI-powered platforms, and enterprise dashboards.',
}

export default function ProjectsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of enterprise-grade applications I've built and contributed to.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="glass-card overflow-hidden hover:scale-105 transition-all">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <span className="text-sm text-primary">{project.client}</span>
                  </div>
                  <div className="flex space-x-3">
                    {project.github && (
                      <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
                        <FaGithub size={20} />
                      </a>
                    )}
                    {project.live && (
                      <a href={project.live} className="text-gray-400 hover:text-white transition-colors">
                        <FaExternalLinkAlt size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-gray-300 mb-6">{project.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Key Features</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-sm text-gray-300 flex items-start">
                        <span className="text-primary mr-2">•</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-xs bg-primary/20 text-primary rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const projects = [
  {
    title: 'MyAISquad',
    client: 'USA-based Startup',
    description: 'An innovative AI-powered chatbot platform supporting multiple LLM providers with real-time voice and text interaction capabilities.',
    features: [
      'Multi-LLM support (OpenAI, Gemini, Claude, DeepSeek)',
      'Real-time chat system with WebSocket integration',
      'Role-based architecture for enterprise users',
      'Voice interaction capabilities',
      'Custom AI model configuration',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'WebSockets', 'OpenAI API', 'Tailwind CSS'],
    github: '#',
    live: '#',
  },
  {
    title: 'HealthEtile',
    client: 'USA-based Healthcare',
    description: 'IoT-based real-time health monitoring dashboard for tracking patient vitals and health metrics with live data streaming.',
    features: [
      'Real-time WebSocket-based data streaming',
      'Interactive charts and health metric visualizations',
      'Patient vitals monitoring dashboard',
      'Alert system for abnormal readings',
      'Historical data analysis',
    ],
    tech: ['React', 'WebSockets', 'TypeScript', 'Ant Design', 'Chart.js'],
    github: '#',
    live: '#',
  },
  {
    title: 'Emergent Enforcement',
    client: 'USA Government',
    description: 'Advanced traffic violation management system with OCR-based data extraction and cloud media processing capabilities.',
    features: [
      'OCR-based data extraction from documents',
      'AWS S3 integration for media processing',
      'Automated violation detection system',
      'Case management dashboard',
      'Report generation and analytics',
    ],
    tech: ['Next.js', 'AWS S3', 'OCR', 'TypeScript', 'PostgreSQL'],
    github: '#',
    live: '#',
  },
  {
    title: 'BSNL SaaS Platform',
    client: 'BSNL India',
    description: 'Comprehensive SaaS platform for employee management and payment monitoring with real-time session control.',
    features: [
      'Employee management system',
      'Payment monitoring and tracking',
      'Real-time session control via webhooks',
      'Multi-format reporting (Excel, HTML)',
      'Manual data upload capabilities',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    github: '#',
    live: '#',
  },
  {
    title: 'MHS Influencer Portal',
    client: 'MHS India',
    description: 'Influencer management admin portal with reusable component architecture and modern UI design.',
    features: [
      'Influencer profile management',
      'Campaign tracking and analytics',
      'Reusable UI component library',
      'Responsive dashboard design',
      'Performance metrics and reporting',
    ],
    tech: ['React', 'SCSS', 'JavaScript', 'REST APIs'],
    github: '#',
    live: '#',
  },
]