// src/app/skills/page.tsx
import { Metadata } from 'next'
import { 
  FaReact, FaNodeJs, FaGitAlt, FaDocker, FaAws,
  FaHtml5, FaCss3Alt, FaJsSquare 
} from 'react-icons/fa'
import { 
  SiNextdotjs, SiTypescript, SiTailwindcss, SiAntdesign,
  SiBootstrap, SiSocketdotio, SiRedux, SiJest
} from 'react-icons/si'

export const metadata: Metadata = {
  title: 'Skills | Kalingadha Mahantesh',
  description: 'Technical skills and expertise in frontend development, including React, Next.js, TypeScript, and modern web technologies.',
}

export default function SkillsPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I use to build exceptional web applications.
          </p>
        </div>

        {/* Main Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass-card p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <category.icon className="text-primary mr-3" />
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">
            Additional <span className="gradient-text">Expertise</span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {additionalSkills.map((skill, index) => (
              <div key={index} className="glass-card p-4 text-center hover:scale-105 transition-transform">
                <skill.icon className="text-3xl text-primary mx-auto mb-2" />
                <span className="text-sm text-gray-300">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Development Approach */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-8">
            Development <span className="gradient-text">Approach</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {approaches.map((approach, index) => (
              <div key={index} className="glass-card p-6 hover:scale-105 transition-transform">
                <h3 className="text-xl font-bold text-white mb-3">{approach.title}</h3>
                <p className="text-gray-400 text-sm">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const skillCategories = [
  {
    title: 'Frontend Core',
    icon: FaReact,
    skills: [
      { name: 'React.js', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'JavaScript (ES6+)', level: 95 },
      { name: 'HTML5/CSS3', level: 90 },
    ],
  },
  {
    title: 'UI Libraries',
    icon: SiTailwindcss,
    skills: [
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Ant Design', level: 85 },
      { name: 'SCSS/SASS', level: 80 },
      { name: 'Bootstrap', level: 75 },
    ],
  },
  {
    title: 'Tools & Others',
    icon: FaGitAlt,
    skills: [
      { name: 'Git/GitLab', level: 85 },
      { name: 'Docker', level: 70 },
      { name: 'WebSockets', level: 85 },
      { name: 'REST APIs', level: 90 },
    ],
  },
]

const additionalSkills = [
  { icon: SiRedux, name: 'Redux' },
  { icon: SiJest, name: 'Jest' },
  { icon: FaAws, name: 'AWS S3' },
  { icon: SiSocketdotio, name: 'Socket.IO' },
  { icon: FaNodeJs, name: 'Node.js' },
  { icon: FaDocker, name: 'Docker' },
  { icon: SiNextdotjs, name: 'SSR/SSG' },
  { icon: FaHtml5, name: 'PWA' },
]

const approaches = [
  {
    title: 'Performance First',
    description: 'I optimize for Core Web Vitals, ensuring fast load times, smooth interactions, and excellent Lighthouse scores.',
  },
  {
    title: 'Responsive Design',
    description: 'Every application I build works flawlessly across all devices, from mobile phones to large desktop screens.',
  },
  {
    title: 'Clean Code',
    description: 'I follow best practices, write maintainable code, and ensure proper documentation for long-term project success.',
  },
  {
    title: 'SEO Optimized',
    description: 'I implement SEO best practices including server-side rendering, semantic HTML, and meta tags for better search rankings.',
  },
]