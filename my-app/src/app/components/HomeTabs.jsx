// components/HomeTabs.jsx
"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Tabs, Text } from '@radix-ui/themes';

import AboutMePage from './AboutMePage';
import EducationsPage from './Education/EducationPage';
import ExperiencesPage from './experience/ExperiencesPage';
import ProjectsPage from './projects/ProjectPage';

const tabs = [
  { value: 'projects', label: 'Projects' },
  { value: 'experience', label: 'Experience' },
  { value: 'education', label: 'Education' },
  { value: 'about', label: 'About Me' },
];

export default function HomeTabs() {
  const [tab, setTab] = useState('projects');
  const rootRef = useRef(null);

  // Lets links such as /#experience open a specific tab.
  useEffect(() => {
    const openFromHash = () => {
      const value = window.location.hash.slice(1);
      if (tabs.some((t) => t.value === value)) {
        setTab(value);
        rootRef.current?.scrollIntoView();
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  const handleChange = (value) => {
    setTab(value);
    window.history.replaceState(null, '', `#${value}`);
  };

  return (
    <Tabs.Root ref={rootRef} value={tab} onValueChange={handleChange} className="w-full">
      {/* Tab list */}
      <Tabs.List className="w-full px-3 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 justify-items-center w-full">
          {tabs.map(({ value, label }) => (
            <Tabs.Trigger key={value} value={value} className="text-center">
              <Text size="4" weight="medium" className="text-sm sm:text-base">
                {label}
              </Text>
            </Tabs.Trigger>
          ))}
        </div>
      </Tabs.List>

      {/* Remove horizontal padding on mobile, keep vertical; restore everything at sm */}
      <Tabs.Content value="about"    className="px-0 sm:px-6 py-6"><AboutMePage/></Tabs.Content>
      <Tabs.Content value="education"className="px-0 sm:px-6 py-6"><EducationsPage/></Tabs.Content>
      <Tabs.Content value="experience"className="px-0 sm:px-6 py-6"><ExperiencesPage/></Tabs.Content>
      <Tabs.Content value="projects" className="px-0 sm:px-6 py-6"><ProjectsPage/></Tabs.Content>
    </Tabs.Root>
  );
}
