'use client';

import React from 'react';
import Image from 'next/image';
import { Container, Heading, Text } from '@radix-ui/themes';
import { Icon } from '@iconify/react';
import { motion } from 'framer-motion';
import { bio, facts, stats, focusAreas, skillGroups, interests } from './about.data';

const parent = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const cardClass = 'rounded-2xl shadow-lg overflow-hidden';
const hoverClass = 'h-full transition duration-300 hover:scale-[1.015] hover:shadow-2xl';

function SectionHeading({ children }) {
  return (
    <Heading size="5" as="h3" mb="4" align="center">
      {children}
    </Heading>
  );
}

export default function AboutMePage() {
  return (
    <Container size="4" style={{ margin: '0 auto', padding: '2rem 1rem' }}>
      <Heading size="7" as="h2">About Me</Heading>
      <Text size="2" color="gray">
        Who I am, what I work on, and what I enjoy outside of work.
      </Text>

      <motion.div
        variants={parent}
        initial="hidden"
        animate="visible"
        className="mt-5 space-y-12 text-left"
      >
        {/* Intro */}
        <motion.section variants={item} className={`${cardClass} grid md:grid-cols-5`}>
          <div className="relative h-80 md:h-auto md:col-span-2">
            <Image
              src="/images/kylepfp.jpg"
              alt="Kyle Beck"
              fill
              sizes="(min-width: 768px) 500px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="p-7 md:p-10 md:col-span-3">
            <h3 className="text-2xl font-bold">Hi, I&apos;m Kyle</h3>
            <p className="mt-1 text-blue-500">Software Engineer &amp; IT Professional</p>
            {bio.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-[var(--gray-11)]">
                {paragraph}
              </p>
            ))}
            <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
              {facts.map(({ icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm">
                  <Icon icon={icon} width={20} height={20} className="shrink-0 text-blue-500" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Stats */}
        <motion.ul variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {stats.map(({ value, label }) => (
            <li key={label} className={`${cardClass} p-6`}>
              <span className="block text-3xl font-bold text-blue-500">{value}</span>
              <span className="mt-1 block text-sm text-[var(--gray-11)]">{label}</span>
            </li>
          ))}
        </motion.ul>

        {/* Focus areas */}
        <motion.section variants={item}>
          <SectionHeading>What I Do</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {focusAreas.map(({ icon, title, description }) => (
              <div key={title} className={`${cardClass} ${hoverClass} p-7`}>
                <Icon icon={icon} width={32} height={32} className="text-blue-500" />
                <h4 className="mt-3 text-lg font-bold">{title}</h4>
                <p className="mt-2 text-[0.95rem] text-[var(--gray-11)]">{description}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section variants={item}>
          <SectionHeading>Skills</SectionHeading>
          <div className={`${cardClass} p-7 grid gap-8 md:grid-cols-3`}>
            {skillGroups.map(({ title, skills }) => (
              <div key={title}>
                <h4 className="text-sm font-semibold text-[var(--gray-11)]">{title}</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-[var(--gray-3)] px-3 py-1 text-sm font-medium"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Interests */}
        <motion.section variants={item}>
          <SectionHeading>Outside of Work</SectionHeading>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
            {interests.map(({ icon, label, color }) => (
              <li
                key={label}
                className={`${cardClass} ${hoverClass} flex flex-col items-center gap-2 p-5`}
              >
                <Icon icon={icon} width={32} height={32} className={color} />
                <span className="text-sm font-medium">{label}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </motion.div>
    </Container>
  );
}
