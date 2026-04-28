// src/app/about/page.tsx
import { Metadata } from 'next'
import Image from 'next/image'
import { FaGraduationCap, FaBriefcase, FaHeart, FaMapMarkerAlt } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'About | Kalingadha Mahantesh',
  description: 'Learn more about my journey as a Frontend Engineer, my education, and what drives me to build exceptional web applications.',
}

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A passionate Frontend Engineer with a strong foundation in web technologies
            and a drive to create impactful digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Profile Image/Illustration */}
          <div className="relative">
            <div className="glass-card p-8 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">👨‍💻</div>
                <h2 className="text-2xl font-bold gradient-text">Kalingadha Mahantesh</h2>
                <p className="text-gray-400 mt-2">Frontend Engineer</p>
                <div className="flex items-center justify-center mt-4 text-gray-500">
                  <FaMapMarkerAlt className="mr-2" />
                  <span>India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div>
            <h2 className="text-3xl font-bold mb-6">
              My <span className="gradient-text">Journey</span>
            </h2>
            <div className="space-y-4 text-gray-300">
              <p>
                I'm a results-driven Frontend Engineer with 2.5 years of experience
                building scalable, high-performance web applications. My expertise lies
                in React, Next.js, and TypeScript, with a focus on real-time systems,
                AI-powered platforms, and enterprise dashboards.
              </p>
              <p>
                What sets me apart is my ability to bridge the gap between technical
                excellence and business needs. With an MBA background, I understand
                not just how to build great software, but why we're building it and who
                we're building it for.
              </p>
              <p>
                I thrive in fast-paced environments where I can leverage cutting-edge
                technologies to solve complex problems. From real-time health monitoring
                dashboards to AI-powered chatbot platforms, I've delivered solutions
                that make a real impact.
              </p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
              <div className="glass-card p-4 flex items-center">
                <FaBriefcase className="text-primary mr-3" />
                <div>
                  <div className="text-sm text-gray-400">Experience</div>
                  <div className="font-semibold">2.5+ Years</div>
                </div>
              </div>
              <div className="glass-card p-4 flex items-center">
                <FaGraduationCap className="text-primary mr-3" />
                <div>
                  <div className="text-sm text-gray-400">Education</div>
                  <div className="font-semibold">MBA (Marketing)</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            Education & <span className="gradient-text">Background</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <div className="flex items-start">
                <FaGraduationCap className="text-3xl text-primary mr-4 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white">Master of Business Administration</h3>
                  <p className="text-gray-400">CIMS, Bangalore University • 2018</p>
                  <p className="text-gray-300 mt-2">
                    Specialized in Marketing, combining business strategy with technology
                    to deliver user-centric solutions.
                  </p>
                </div>
              </div>
            </div>
            <div className="glass-card p-6">
              <div className="flex items-start">
                <FaGraduationCap className="text-3xl text-primary mr-4 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-white">Bachelor of Computer Applications</h3>
                  <p className="text-gray-400">SGT, VSKUB University • 2016</p>
                  <p className="text-gray-300 mt-2">
                    Built a strong foundation in computer science and software development
                    principles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Drives Me */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">
            What <span className="gradient-text">Drives Me</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {drives.map((item, index) => (
              <div key={index} className="glass-card p-6 text-center">
                <item.icon className="text-4xl text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

const drives = [
  {
    icon: FaHeart,
    title: 'User-Centric Design',
    description: 'I believe great software starts with understanding the user. Every pixel and interaction matters.',
  },
  {
    icon: FaHeart,
    title: 'Performance Matters',
    description: 'I obsess over load times, bundle sizes, and smooth animations. Fast applications make happy users.',
  },
  {
    icon: FaHeart,
    title: 'Continuous Learning',
    description: 'Technology evolves rapidly. I stay updated with the latest trends and best practices in frontend development.',
  },
]