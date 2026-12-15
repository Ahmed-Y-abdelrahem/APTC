'use client';

import {services} from '../../catalog'
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../../../../lib/data/home/animations.js';
import Link from 'next/link';

const ContactPage = () => {
  const [service,choose]=useState('')
  useEffect(()=>{choose(new URLSearchParams(window.location.search).get('service')||'')},[])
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
      setResult("Message Sent Successfully ✅");
      form.reset();
    } else {
      
      setResult(data.message || 'Submission failed. Please email info@aptc.sa instead.');
    }
    } catch {
      setResult('Unable to send. Check your connection or email info@aptc.sa.')
    }
  };

  return (
    <section className="py-16 px-4 light">
      <motion.div initial={false} animate="visible" variants={stagger} className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Form Section */}
        <motion.form
          variants={fadeUp}
          onSubmit={onSubmit}
          className="bg-white dark:bg-darkTheme/80 p-5 sm:p-10 min-w-0 rounded-3xl shadow-xl border border-gray-200 dark:border-white/10 grid gap-6"
        >
          <h2 className="text-3xl font-bold">Project enquiry</h2>
          <p className="text-gray-700 dark:text-white/70 mb-4">
            Fill out the form and we will get back to you as soon as possible.
          </p>

          {/* Name */}
          <input
            type="text"
            name="name" id="name"
            aria-label="Your Name" placeholder="Your Name"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-darkTheme/90 focus:outline-none focus:ring-2 focus:ring-primary transition"
          />

          {/* Email */}
          <input
            type="email"
            name="email" id="email"
            aria-label="Your Email" placeholder="Your Email"
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-darkTheme/90 focus:outline-none focus:ring-2 focus:ring-primary transition"
          />

          <label>Service of interest<select className="block w-full rounded-xl border bg-white dark:bg-darkTheme px-4 py-3" name="service" value={service} onChange={e=>choose(e.target.value)}><option value="">General enquiry</option>{services.map(([id,title])=><option key={id} value={id}>{title}</option>)}</select></label>
          <textarea
            name="message" id="message"
            aria-label="Your Message" placeholder="Your Message"
            rows={5}
            required
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-white/20 bg-white dark:bg-darkTheme/90 focus:outline-none focus:ring-2 focus:ring-primary transition"
          />

          {/* Submit Button */}
          <button
            disabled={result==="Sending…"} type="submit"
            className="w-full py-4 rounded-full bg-primary hover:bg-sky-900 text-white font-bold text-lg hover:scale-105 transition shadow-xl"
          >
            Send Message
          </button>

          {/* Result Message */}
          {result && <p role="status" className="mt-4 text-center text-primary dark:text-sky-300 font-medium">{result}</p>}
        </motion.form>

        {/* Contact Info Section */}
        <motion.div variants={fadeUp} className="flex flex-col justify-center p-5 sm:p-10 min-w-0 rounded-3xl shadow-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-darkTheme/80">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Contact Information</h2><a href="mailto:business@aptc.sa">business@aptc.sa</a>
          <p className="text-gray-700 dark:text-white/70 mb-4">
            We'd love to hear from you. Reach us via phone or visit our office.
          </p>

          <div className="mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Phone</h3>
            <a href="tel:+966560269377" className="text-primary dark:text-sky-300 hover:underline">
              +966 56 026 9377
            </a>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Location</h3>
            <Link href="https://maps.app.goo.gl/zs1JGYPpmiktjPAB7" target="_blank" className="text-primary dark:text-sky-300 hover:underline">
              View on Google Maps
            </Link>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default ContactPage;

