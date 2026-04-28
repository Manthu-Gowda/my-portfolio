// src/app/experience/page.tsx
import { Metadata } from 'next'
import { FaBriefcase, FaCalendar, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Experience | Kalingadha Mahantesh',
  description: 'Professional experience as a Frontend Engineer at Promena LLP, working on enterprise applications and real-time systems.',
}

export default function ExperiencePage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My journey building enterprise-grade web applications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary to-secondary hidden md:block" />

          <div className="space-y-12">
            {/* Current Position */}
            <div className="relative">
              <div className="md:flex md:items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right mb-8 md:mb-0">
                  <div className="glass-card p-6 inline-block text-left">
                    <div className="flex items-center text-primary text-sm mb-2">
                      <FaCalendar className="mr-2" />
                      <span>Jan 2024 – Present</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Frontend Developer</h3>
                    <h4 className="text-lg text-gray-300 mb-1">Promena LLP</h4>
                    <div className="flex items-center text-gray-500 text-sm">
                      <FaMapMarkerAlt className="mr-2" />
                      <span>India</span>
                    </div>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full items-center justify-center">
                  <FaBriefcase className="text-white text-sm" />
                </div>
                <div className="md:w-1/2 md:pl-12">
                  <div className="glass-card p-6">
                    <h4 className="font-semibold text-white mb-4">Key Responsibilities & Achievements</h4>
                    <ul className="space-y-3">
                      {currentResponsibilities.map((item, i) => (
                        <li key={i} className="flex items-start text-sm text-gray-300">
                          <FaCheckCircle className="text-primary mr-2 mt-1 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Highlights */}
            <div className="mt-16">
              <h2 className="text-3xl font-bold text-center mb-12">
                Project <span className="gradient-text">Highlights</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projectHighlights.map((project, index) => (
                  <div key={index} className="glass-card p-6 hover:scale-105 transition-transform">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-white">{project.name}</h3>
                      <span className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full">
                        {project.location}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span key={i} className="px-2 py-1 text-xs bg-white/5 text-gray-400 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const currentResponsibilities = [
  'Developed enterprise-grade web applications with scalable front-end architecture',
  'Integrated WebSockets for real-time communication across multiple projects',
  'Led frontend delivery for 5+ projects simultaneously',
  'Implemented reusable component libraries reducing development time by 40%',
  'Collaborated with cross-functional teams to deliver high-quality solutions',
]

const projectHighlights = [
  {
    name: 'MyAISquad',
    location: 'USA',
    description: 'Built AI-powered chatbot platform with voice & text interaction. Implemented multi-LLM support including OpenAI, Gemini, Claude, and DeepSeek.',
    technologies: ['React', 'Next.js', 'WebSockets', 'OpenAI', 'TypeScript'],
  },
  {
    name: 'Emergent Enforcement',
    location: 'USA',
    description: 'Developed traffic violation system with OCR-based data extraction and integrated AWS S3 for media processing.',
    technologies: ['Next.js', 'AWS S3', 'OCR', 'TypeScript'],
  },
  {
    name: 'HealthEtile',
    location: 'USA',
    description: 'Created IoT-based real-time health monitoring dashboard with WebSocket-based live data streaming and interactive visualizations.',
    technologies: ['React', 'WebSockets', 'Ant Design', 'Chart.js'],
  },
  {
    name: 'BSNL Platform',
    location: 'India',
    description: 'Developed SaaS platform for employee and payment monitoring with real-time session control and multi-format reporting.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  },
]