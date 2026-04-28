// src/app/contact/page.tsx
import { Metadata } from 'next'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub } from 'react-icons/fa'

export const metadata: Metadata = {
  title: 'Contact | Kalingadha Mahantesh',
  description: 'Get in touch with Kalingadha Mahantesh for freelance opportunities, collaborations, or full-time positions.',
}

export default function ContactPage() {
  return (
    <div className="pt-24 pb-20">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            I'm always open to new opportunities, collaborations, and interesting projects.
            Let's build something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold mb-8">
              Contact <span className="gradient-text">Information</span>
            </h2>
            <div className="space-y-6">
              <div className="glass-card p-6 flex items-center hover:scale-105 transition-transform">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                  <FaEnvelope className="text-primary" />
                </div>
                <div>
                  <h3 className="text-sm text-gray-400">Email</h3>
                  <a href="mailto:kmanthugowda@gmail.com" className="text-white hover:text-primary transition-colors">
                    kmanthugowda@gmail.com
                  </a>
                </div>
              </div>

              <div className="glass-card p-6 flex items-center hover:scale-105 transition-transform">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                  <FaPhone className="text-primary" />
                </div>
                <div>
                  <h3 className="text-sm text-gray-400">Phone</h3>
                  <a href="tel:+919731366510" className="text-white hover:text-primary transition-colors">
                    +91-9731366510
                  </a>
                </div>
              </div>

              <div className="glass-card p-6 flex items-center hover:scale-105 transition-transform">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mr-4">
                  <FaMapMarkerAlt className="text-primary" />
                </div>
                <div>
                  <h3 className="text-sm text-gray-400">Location</h3>
                  <p className="text-white">India</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">Connect With Me</h3>
              <div className="flex space-x-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-4 hover:scale-110 transition-transform text-gray-400 hover:text-primary"
                >
                  <FaLinkedin size={24} />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-4 hover:scale-110 transition-transform text-gray-400 hover:text-primary"
                >
                  <FaGithub size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="glass-card p-8">
              <h2 className="text-2xl font-bold mb-6">
                Send a <span className="gradient-text">Message</span>
              </h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500"
                    placeholder="Project inquiry"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary text-white placeholder-gray-500 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-medium transition-all hover:scale-105"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}