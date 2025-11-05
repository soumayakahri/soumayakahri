'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <motion.section
      ref={ref}
      id="contact"
      className="py-20 px-4 bg-gradient-to-b from-black/60 to-purple-900/40 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-4xl font-bold text-center mb-12 text-purple-200 drop-shadow-lg"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Get In Touch
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -100 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.h3
              className="text-2xl font-semibold mb-6 text-purple-200 drop-shadow-lg"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Let's Connect
            </motion.h3>

            <motion.p
              className="text-purple-100 mb-8 leading-relaxed drop-shadow-md"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              I'm always interested in new opportunities and collaborations.
              Whether you have a project in mind, want to discuss technology,
              or just want to say hello, I'd love to hear from you!
            </motion.p>

            <motion.div
              className="space-y-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              {[
                { icon: '📧', label: 'Email', value: 'kahrisoumia@gmail.com', color: 'purple' },
                { icon: '📱', label: 'Phone', value: '+216 26765771', color: 'pink' },
                { icon: '📍', label: 'Location', value: 'Tunisie - Kasserine', color: 'indigo' }
              ].map((contact, index) => (
                <motion.div
                  key={contact.label}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <motion.div
                    className={`w-10 h-10 bg-${contact.color}-800/50 backdrop-blur-sm border border-${contact.color}-400/30 rounded-full flex items-center justify-center`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-xl">{contact.icon}</span>
                  </motion.div>
                  <div>
                    <p className="font-medium text-purple-200 drop-shadow-md">{contact.label}</p>
                    <p className="text-purple-300 drop-shadow-sm">{contact.value}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 1.5 }}
            >
              <h4 className="text-lg font-semibold mb-4 text-purple-200 drop-shadow-md">Follow Me</h4>
              <div className="flex gap-4">
                {[
                  {
                    href: 'https://www.facebook.com/sou.maya.206245/',
                    icon: (
                      <svg className="w-6 h-6 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    ),
                    color: 'blue',
                    label: 'Facebook'
                  },
                  {
                    href: 'https://www.instagram.com/samsouma_8',
                    icon: (
                      <svg className="w-6 h-6 text-pink-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C8.396 0 7.996.014 6.797.067 5.609.12 4.782.308 4.082.545c-.752.252-1.392.587-2.025 1.22C1.423 2.398 1.088 3.038.836 3.79.599 4.49.411 5.317.358 6.505.305 7.704.291 8.104.291 11.725s.014 3.996.067 5.195c.053 1.188.241 2.015.478 2.715.252.752.587 1.392 1.22 2.025.633.633 1.273.968 2.025 1.22.7.237 1.527.425 2.715.478 1.199.053 1.599.067 5.22.067s3.996-.014 5.195-.067c1.188-.053 2.015-.241 2.715-.478.752-.252 1.392-.587 2.025-1.22.633-.633.968-1.273 1.22-2.025.237-.7.425-1.527.478-2.715.053-1.199.067-1.599.067-5.22s-.014-3.996-.067-5.195c-.053-1.188-.241-2.015-.478-2.715-.252-.752-.587-1.392-1.22-2.025-.633-.633-1.273-.968-2.025-1.22-.7-.237-1.527-.425-2.715-.478-1.199-.053-1.599-.067-5.22-.067zM12.017 2.297c4.266 0 4.766.016 6.455.093 1.483.068 2.294.317 2.834.528.697.276 1.197.608 1.723 1.134.526.526.858 1.026 1.134 1.723.211.54.46 1.351.528 2.834.077 1.689.093 2.189.093 6.455s-.016 4.766-.093 6.455c-.068 1.483-.317 2.294-.528 2.834-.276.697-.608 1.197-1.134 1.723-.526.526-1.026.858-1.723 1.134-.54.211-1.351.46-2.834.528-1.689.077-2.189.093-6.455.093s-4.766-.016-6.455-.093c-1.483-.068-2.294-.317-2.834-.528-.697-.276-1.197-.608-1.723-1.134-.526-.526-.858-1.026-1.134-1.723-.211-.54-.46-1.351-.528-2.834-.077-1.689-.093-2.189-.093-6.455s.016-4.766.093-6.455c.068-1.483.317-2.294.528-2.834.276-.697.608-1.197 1.134-1.723.526-.526 1.026-.858 1.723-1.134.54-.211 1.351-.46 2.834-.528 1.689-.077 2.189-.093 6.455-.093zM12.017 6.62c-3.583 0-6.48 2.897-6.48 6.48s2.897 6.48 6.48 6.48 6.48-2.897 6.48-6.48-2.897-6.48-6.48-6.48zm0 10.646c-2.334 0-4.229-1.895-4.229-4.229s1.895-4.229 4.229-4.229 4.229 1.895 4.229 4.229-1.895 4.229-4.229 4.229zm6.406-11.446c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    ),
                    color: 'pink',
                    label: 'Instagram'
                  },
                  {
                    href: 'https://www.linkedin.com/in/kahri-soumaya-b23981278/',
                    icon: (
                      <svg className="w-6 h-6 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    ),
                    color: 'blue-900',
                    label: 'LinkedIn'
                  }
                ].map((social, index) => (
                  <motion.a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 bg-${social.color}/50 backdrop-blur-sm border border-${social.color === 'blue-900' ? 'blue-500' : social.color}-400/30 rounded-full flex items-center justify-center hover:bg-${social.color}/70 transition-all duration-300 hover:scale-110`}
                    aria-label={social.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 1.7 + index * 0.1 }}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-purple-900/40 to-black/70 backdrop-blur-sm border border-purple-400/20 p-8 rounded-xl shadow-lg"
            initial={{ opacity: 0, x: 100 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 100 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            {submitted ? (
              <motion.div
                className="text-center py-8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <motion.div
                  className="w-16 h-16 bg-green-800/50 backdrop-blur-sm border border-green-400/30 rounded-full flex items-center justify-center mx-auto mb-4"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1 }}
                >
                  <svg className="w-8 h-8 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <motion.h3
                  className="text-xl font-semibold text-purple-200 drop-shadow-md mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Message Sent!
                </motion.h3>
                <motion.p
                  className="text-purple-100 drop-shadow-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Thank you for reaching out. I'll get back to you soon!
                </motion.p>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                className="space-y-6"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {[
                  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                  { name: 'email', label: 'Email', type: 'email', placeholder: 'your.email@example.com' }
                ].map((field, index) => (
                  <motion.div
                    key={field.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  >
                    <label htmlFor={field.name} className="block text-sm font-medium text-purple-200 drop-shadow-md mb-2">
                      {field.label}
                    </label>
                    <motion.input
                      type={field.type}
                      id={field.name}
                      name={field.name}
                      value={formData[field.name as keyof typeof formData]}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-purple-400/30 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-purple-900/50 backdrop-blur-sm text-purple-100 placeholder-purple-300"
                      placeholder={field.placeholder}
                      whileFocus={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    />
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                >
                  <label htmlFor="message" className="block text-sm font-medium text-purple-200 drop-shadow-md mb-2">
                    Message
                  </label>
                  <motion.textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-purple-400/30 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent bg-purple-900/50 backdrop-blur-sm text-purple-100 placeholder-purple-300 resize-none"
                    placeholder="Tell me about your project or just say hello!"
                    whileFocus={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </motion.form>
            )}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
