import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiCopy, FiCheck, FiSend, FiAlertCircle } from 'react-icons/fi';
import { SiCodechef } from 'react-icons/si';

const contactDetails = [
  {
    type: 'Email',
    value: 'pusarlasaraswathi260@gmail.com',
    link: 'mailto:pusarlasaraswathi260@gmail.com',
    icon: <FiMail className="w-5 h-5 text-purple-400" />,
  },
  {
    type: 'Phone',
    value: '+91 8919987863',
    link: 'tel:+918919987863',
    icon: <FiPhone className="w-5 h-5 text-fuchsia-400" />,
  },
  {
    type: 'LinkedIn',
    value: 'saraswathi-pusarla-908b302a1',
    link: 'https://linkedin.com/in/saraswathi-pusarla-908b302a1',
    icon: <FiLinkedin className="w-5 h-5 text-blue-500" />,
  },
  {
    type: 'GitHub',
    value: 'github.com/saraswathi0706',
    link: 'https://github.com/saraswathi0706',
    icon: <FiGithub className="w-5 h-5 text-white dark:text-white light:text-black" />,
  },
  {
    type: 'CodeChef',
    value: 'codechef.com/users/saraswathi766',
    link: 'https://www.codechef.com/users/saraswathi766',
    icon: <SiCodechef className="w-5 h-5 text-amber-500" />,
  },
];

export default function Contact() {
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate sending message to backend
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-display font-bold text-white m-0"
          >
            Get In{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 text-glow">
              Touch
            </span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-purple-500 to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Outer grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Details Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-xl font-bold font-display text-white mb-2">
              Contact Information
            </h3>
            <p className="text-sm sm:text-base text-purple-200/70 dark:text-purple-200/70 light:text-gray-600 mb-6">
              Feel free to reach out to me directly for placement opportunities, internships, or web project collaborations.
            </p>

            <div className="space-y-4">
              {contactDetails.map((detail, idx) => (
                <div
                  key={detail.type}
                  className="glass-card p-4 rounded-2xl border border-purple-500/10 flex items-center justify-between gap-4 group/item hover:border-purple-500/25"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="p-3 bg-purple-500/10 border border-purple-500/15 rounded-xl shrink-0">
                      {detail.icon}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold text-purple-400/50 uppercase tracking-wider font-display mb-0.5">
                        {detail.type}
                      </span>
                      <a
                        href={detail.link}
                        target={detail.type !== 'Email' && detail.type !== 'Phone' ? '_blank' : '_self'}
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-purple-200 hover:text-purple-400 transition-colors block truncate"
                      >
                        {detail.value}
                      </a>
                    </div>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(detail.value, idx)}
                    className="p-2 rounded-lg bg-[#0d072b]/60 border border-purple-500/10 hover:border-purple-500/30 text-purple-300 hover:text-white transition-all cursor-pointer relative"
                    aria-label={`Copy ${detail.type}`}
                  >
                    {copiedIndex === idx ? <FiCheck className="w-4 h-4 text-emerald-400" /> : <FiCopy className="w-4 h-4" />}
                    {/* Tooltip */}
                    <AnimatePresence>
                      {copiedIndex === idx && (
                        <motion.span
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: -25, scale: 1 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded -top-3 left-1/2 -translate-x-1/2 shadow-lg"
                        >
                          Copied!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="interactive-card glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/10 space-y-5"
            >
              <h3 className="text-xl font-bold font-display text-white mb-6">
                Send a Message
              </h3>

              {/* Success Alert */}
              <AnimatePresence>
                {submitSuccess && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/25 rounded-2xl flex items-center gap-3 text-emerald-400 font-semibold text-sm"
                  >
                    <FiCheck className="w-5 h-5 shrink-0" />
                    <span>Your message has been sent successfully. I will get back to you soon!</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Name & Email Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder=" "
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#0c0728]/50 border ${
                      errors.name ? 'border-red-500' : 'border-purple-500/15'
                    } text-white font-sans text-sm focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all`}
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-3.5 text-xs text-purple-400/60 font-medium tracking-wide uppercase transition-all duration-300 pointer-events-none origin-[0] scale-100 transform -translate-y-6 translate-x-1.5 bg-[#030014] px-1 focus:text-purple-400"
                  >
                    Your Name
                  </label>
                  {errors.name && (
                    <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <FiAlertCircle className="w-3 h-3" /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder=" "
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#0c0728]/50 border ${
                      errors.email ? 'border-red-500' : 'border-purple-500/15'
                    } text-white font-sans text-sm focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all`}
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-3.5 text-xs text-purple-400/60 font-medium tracking-wide uppercase transition-all duration-300 pointer-events-none origin-[0] scale-100 transform -translate-y-6 translate-x-1.5 bg-[#030014] px-1 focus:text-purple-400"
                  >
                    Your Email
                  </label>
                  {errors.email && (
                    <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                      <FiAlertCircle className="w-3 h-3" /> {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder=" "
                  className={`w-full px-4 py-3.5 rounded-xl bg-[#0c0728]/50 border ${
                    errors.subject ? 'border-red-500' : 'border-purple-500/15'
                  } text-white font-sans text-sm focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all`}
                />
                <label
                  htmlFor="subject"
                  className="absolute left-4 top-3.5 text-xs text-purple-400/60 font-medium tracking-wide uppercase transition-all duration-300 pointer-events-none origin-[0] scale-100 transform -translate-y-6 translate-x-1.5 bg-[#030014] px-1 focus:text-purple-400"
                >
                  Subject
                </label>
                {errors.subject && (
                  <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" /> {errors.subject}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder=" "
                  className={`w-full px-4 py-3.5 rounded-xl bg-[#0c0728]/50 border ${
                    errors.message ? 'border-red-500' : 'border-purple-500/15'
                  } text-white font-sans text-sm focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-400 transition-all resize-none`}
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-3.5 text-xs text-purple-400/60 font-medium tracking-wide uppercase transition-all duration-300 pointer-events-none origin-[0] scale-100 transform -translate-y-6 translate-x-1.5 bg-[#030014] px-1 focus:text-purple-400"
                >
                  Your Message
                </label>
                {errors.message && (
                  <span className="text-[11px] text-red-500 mt-1 flex items-center gap-1">
                    <FiAlertCircle className="w-3 h-3" /> {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="interactive-card w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <FiSend className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
