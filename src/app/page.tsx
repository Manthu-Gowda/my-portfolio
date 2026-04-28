// src/app/page.tsx
import dynamic from 'next/dynamic'
import { Metadata } from 'next'
import Link from 'next/link'
import { FaArrowRight, FaCode, FaRocket, FaUsers } from 'react-icons/fa'

const ThreeScene = dynamic(() => import('@/components/ThreeScene'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-dark/50" />,
})

export const metadata: Metadata = {
  title: 'Kalingadha Mahantesh | Frontend Engineer - Home',
  description: 'Welcome to my portfolio. I build scalable, high-performance web applications with React, Next.js, and TypeScript.',
}

const stats = [
  { icon: FaCode, label: 'Projects Completed', value: '15+' },
  { icon: FaRocket, label: 'Years Experience', value: '2.5+' },
  { icon: FaUsers, label: 'Happy Clients', value: '8+' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero Section with 3D Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ThreeScene />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark/50 via-dark/80 to-dark z-10" />
        
        <div className="container-custom relative z-20 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="block">Hi, I'm</span>
            <span className="gradient-text">Kalingadha Mahantesh</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Frontend Engineer specializing in React, Next.js & TypeScript.
            Building real-time, AI-powered web applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-medium transition-all hover:scale-105"
            >
              View My Work
              <FaArrowRight className="ml-2" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border border-white/20 hover:border-primary/50 text-white rounded-full font-medium transition-all hover:scale-105 backdrop-blur-sm"
            >
              Get In Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="glass-card p-8 text-center hover:scale-105 transition-transform">
                <stat.icon className="text-4xl text-primary mx-auto mb-4" />
                <div className="text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-20 bg-dark/50">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={index} {...project} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
            >
              View All Projects
              <FaArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/20 to-secondary/20">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Work <span className="gradient-text">Together</span>
          </h2>
          <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
            I'm currently available for freelance work and full-time opportunities.
            Let's build something amazing together.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-medium transition-all hover:scale-105"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  )
}

const featuredProjects = [
  {
    title: 'MyAISquad',
    description: 'AI-powered chatbot platform with multi-LLM support and real-time chat.',
    tech: ['React', 'Next.js', 'WebSockets', 'OpenAI'],
    link: '/projects',
  },
  {
    title: 'HealthEtile',
    description: 'IoT-based real-time health monitoring dashboard with live data streaming.',
    tech: ['React', 'WebSockets', 'TypeScript', 'Ant Design'],
    link: '/projects',
  },
  {
    title: 'Emergent Enforcement',
    description: 'Traffic violation system with OCR-based data extraction and media processing.',
    tech: ['Next.js', 'AWS S3', 'OCR', 'TypeScript'],
    link: '/projects',
  },
]

function ProjectCard({ title, description, tech, link }: any) {
  return (
    <Link href={link} className="glass-card p-6 hover:scale-105 transition-all block">
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-400 text-sm mb-4">{description}</p>
      <div className="flex flex-wrap gap-2">
        {tech.map((t: string, i: number) => (
          <span key={i} className="px-2 py-1 text-xs bg-primary/20 text-primary rounded-full">
            {t}
          </span>
        ))}
      </div>
    </Link>
  )
}