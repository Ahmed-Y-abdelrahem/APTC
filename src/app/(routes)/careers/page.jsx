'use client';
import React from 'react';

export default function Careers() {
  return (
    <section className="relative min-h-screen pt-24">
      {/* ===== HERO ===== */}
      <div className="
        relative
        
        backdrop-blur-xl
        border-b border-black/5 dark:border-white/10
      ">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4
            text-gray-900 dark:text-white
          ">
            Careers at <span className="text-primary">APTC</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join our engineering team and help deliver world-class testing &
            commissioning solutions across the region.
          </p>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="max-w-5xl mx-auto px-6 py-20">
        {/* ===== OPENINGS ===== */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-10
          text-gray-900 dark:text-white
        ">
          Current Openings
        </h2>

        <div className="space-y-8">
          <JobCard
            title="Senior Mechanical Engineer"
            desc="We are looking for an experienced Mechanical Engineer to support
            industrial and infrastructure projects."
            tags={['Full-time', 'Riyadh', '5+ Years']}
          />

          <JobCard
            title="Electrical Project Manager"
            desc="Lead electrical projects from planning to commissioning while
            ensuring quality and safety standards."
            tags={['Full-time', 'Jeddah', '7+ Years']}
          />

          <JobCard
            title="MEP Design Engineer"
            desc="Design and develop MEP systems for complex engineering projects."
            tags={['Full-time', 'Dammam', '3+ Years']}
          />
        </div>

        {/* ===== WHY JOIN ===== */}
        <div className="mt-24">
          <h2 className="text-2xl md:text-3xl font-semibold mb-10
            text-gray-900 dark:text-white
          ">
            Why Join APTC?
          </h2>

          <div className="grid sm:grid-cols-2 gap-6">
            <WhyCard
              title="Competitive Salary"
              desc="Attractive compensation packages aligned with market standards."
            />
            <WhyCard
              title="Professional Growth"
              desc="Continuous training and long-term career development."
            />
            <WhyCard
              title="Innovative Projects"
              desc="Work on high-impact industrial and infrastructure projects."
            />
            <WhyCard
              title="Team Culture"
              desc="Collaborative, professional, and supportive environment."
            />
          </div>
        </div>

        {/* ===== CTA ===== */}
        <div className="
          mt-24 text-center
          bg-white/60 dark:bg-darkTheme/70
          backdrop-blur-xl
          border border-black/5 dark:border-white/10
          rounded-2xl p-12
        ">
          <h3 className="text-2xl md:text-3xl font-semibold mb-4
            text-gray-900 dark:text-white
          ">
            Ready to Join Our Team?
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Send your resume to{' '}
            <span className="text-accent font-medium">
              careers@aptc.com
            </span>
          </p>

          <button className="
            inline-flex items-center justify-center
            px-10 py-4 rounded-full
            bg-primary hover:bg-primary/90
            text-white font-medium
            transition-all
          ">
            Contact HR Department
          </button>
        </div>
      </div>
    </section>
  );
}

/* ===== JOB CARD ===== */
function JobCard({ title, desc, tags }) {
  return (
    <div className="
      group
      bg-white/70 dark:bg-darkTheme/70
      backdrop-blur-xl
      border border-black/5 dark:border-white/10
      rounded-2xl p-8
      hover:shadow-xl hover:-translate-y-1
      transition-all
    ">
      <h3 className="text-xl font-semibold mb-3 text-accent">
        {title}
      </h3>

      <p className="text-gray-600 dark:text-gray-400 mb-6">
        {desc}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map(tag => (
          <span
            key={tag}
            className="
              px-4 py-1.5 rounded-full text-sm
              bg-primary/10 text-primary
              dark:bg-primary/20
            "
          >
            {tag}
          </span>
        ))}
      </div>

      <button className="
        px-6 py-2 rounded-full
        bg-accent hover:bg-accent/90
        text-white text-sm
        transition-colors
      ">
        Apply Now
      </button>
    </div>
  );
}

/* ===== WHY CARD ===== */
function WhyCard({ title, desc }) {
  return (
    <div className="
      bg-white/60 dark:bg-darkTheme/60
      backdrop-blur-lg
      border border-black/5 dark:border-white/10
      rounded-xl p-6
    ">
      <h4 className="font-semibold text-primary mb-2">
        {title}
      </h4>
      <p className="text-gray-600 dark:text-gray-400 text-sm">
        {desc}
      </p>
    </div>
  );
}
