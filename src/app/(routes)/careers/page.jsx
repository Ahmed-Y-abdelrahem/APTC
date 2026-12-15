'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../../../lib/data/home/animations.js';
import Link from 'next/link';

const CareersPage = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form=event.currentTarget
    if(result==="Sending…")return
    setResult("Sending…")
    try {
    const formData = new FormData(form);
    formData.append("access_key", "1db3a07c-8d89-4335-93f5-45aea8491c83");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully ✅");
      form.reset();
    } else {
      
      setResult(data.message || 'Submission failed. Please email info@aptc.sa instead.');
    }
    } catch {
      setResult('Unable to send. Check your connection or email info@aptc.sa.')
    }
  };

  return (
    <section className="py-16 px-4 bg-secondary/10 dark:bg-secondary/5">
      <motion.div initial={false} animate="visible" variants={stagger} className="max-w-4xl mx-auto">

        {/* Hero Section */}
        <motion.div variants={fadeUp} className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Join Our Team
          </h1>
          <p className="text-lg md:text-xl text-gray-700 dark:text-white/70">
            Become part of a high-performance engineering team in Saudi Arabia and the GCC.
          </p>
        </motion.div>

        {/* Application Form */}
        <motion.form
          variants={fadeUp}
          onSubmit={onSubmit}
          className="bg-white dark:bg-darkTheme/80 p-5 sm:p-10 min-w-0 rounded-3xl shadow-xl border border-gray-200 dark:border-white/10 grid gap-6"
        >
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-gray-700 dark:text-white/70 font-medium mb-1">Full Name</label>
            <input
              type="text"
              name="name" id="name"
              required
              aria-label="Your Name" placeholder="Your Name"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-darkTheme/90 focus:outline-none focus:ring-2 focus:ring-primary transition"
            />
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-gray-700 dark:text-white/70 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email" id="email"
              required
              aria-label="you@example.com" placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-darkTheme/90 focus:outline-none focus:ring-2 focus:ring-primary transition"
            />
          </div>

          {/* Engineering Type */}
          <div>
            <label htmlFor="engineeringType" className="block text-gray-700 dark:text-white/70 font-medium mb-1">Engineering Type</label>
            <select
              name="engineeringType" id="engineeringType"
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-darkTheme/90 focus:outline-none focus:ring-2 focus:ring-primary transition"
            >
              <option value="">Select your field</option>
              <option value="Civil">Civil</option>
              <option value="Mechanical">Mechanical</option>
              <option value="Electrical">Electrical</option>
              <option value="Architecture">Architecture</option>
            </select>
          </div>

          {/* CV Upload */}
          <div>
            <label htmlFor="cv" className="block text-gray-700 dark:text-white/70 font-medium mb-1">Upload CV</label>
            <input
              type="file"
              name="cv" id="cv"
              accept=".pdf,.doc,.docx"
              required
              className="w-full text-gray-700 dark:text-white/70 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-primary/20 file:text-primary cursor-pointer hover:file:bg-primary/30 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            disabled={result==="Sending…"} type="submit"
            className="w-full py-4 rounded-full bg-primary hover:bg-sky-900 text-white font-bold text-lg hover:scale-105 transition shadow-xl"
          >
            Submit Application
          </button>

          {/* Result Message */}
          {result && <p role="status" className="mt-4 text-center text-primary dark:text-sky-300 font-medium">{result}</p>}
        </motion.form>
      </motion.div>
    </section>
  );
};

export default CareersPage;