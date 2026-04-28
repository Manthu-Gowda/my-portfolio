// src/components/Footer.tsx
import Link from 'next/link'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-dark/50 backdrop-blur-md border-t border-white/10">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold gradient-text mb-4">Kalingadha Mahantesh</h3>
            <p className="text-gray-400 text-sm">
              Building the future of web with React, Next.js & TypeScript.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <Link href="/projects" className="block text-gray-400 text-sm hover:text-primary transition-colors">
                Projects
              </Link>
              <Link href="/experience" className="block text-gray-400 text-sm hover:text-primary transition-colors">
                Experience
              </Link>
              <Link href="/contact" className="block text-gray-400 text-sm hover:text-primary transition-colors">
                Contact
              </Link>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition-colors">
                <FaGithub size={20} />
              </a>
              <a href="mailto:kmanthugowda@gmail.com" className="text-gray-400 hover:text-primary transition-colors">
                <FaEnvelope size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Kalingadha Mahantesh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}