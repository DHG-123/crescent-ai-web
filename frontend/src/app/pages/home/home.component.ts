import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  // Background Slideshow for Hero Section (Changes every 3 seconds)
  currentSlideIndex = 0;
  slides = [
    '/assets/hero-slide-1.jpg',
    '/assets/hero-slide-2.jpg',
    '/assets/hero-slide-3.jpg'
  ];
  private slideInterval: any;

  ngOnInit(): void {
    this.startBackgroundSlideshow();
  }

  ngOnDestroy(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  startBackgroundSlideshow(): void {
    this.slideInterval = setInterval(() => {
      this.currentSlideIndex = (this.currentSlideIndex + 1) % this.slides.length;
    }, 3000); // 3 seconds
  }

  setSlide(index: number): void {
    this.currentSlideIndex = index;
  }

  focusPillars = [
    { title: 'Artificial Intelligence', desc: 'Predictive logic & machine learning algorithms.' },
    { title: 'Custom Software', desc: 'Enterprise-grade web & cloud applications.' },
    { title: 'Data Analytics', desc: 'Transforming enterprise data into insights.' },
    { title: 'Process Automation', desc: 'Improving productivity through digital workflows.' }
  ];

  services = [
    {
      title: 'Artificial Intelligence & Machine Learning',
      desc: 'Developing intelligent systems, automated pattern recognition, and decision algorithms for enterprise workflows.',
      iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
    },
    {
      title: 'Intelligent Automation',
      desc: 'Automating complex and repetitive business operations to reduce overhead and enhance process consistency.',
      iconPath: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
    },
    {
      title: 'Software Development',
      desc: 'Architecting scalable, robust, and maintainable software systems engineered around specific operational requirements.',
      iconPath: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
    },
    {
      title: 'Data Analytics & Insights',
      desc: 'Structuring enterprise data pipelines to extract intelligent analytics, trend visibility, and decision support.',
      iconPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
    },
    {
      title: 'Web & Application Development',
      desc: 'Building responsive, performant digital portals and web applications with seamless user experience.',
      iconPath: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9'
    },
    {
      title: 'Digital Transformation',
      desc: 'Helping organizations modernize legacy infrastructure and adopt modern digital technology solutions.',
      iconPath: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
    },
    {
      title: 'Cloud & Technology Solutions',
      desc: 'Deploying secure, flexible technology infrastructure to ensure software availability and reliable scaling.',
      iconPath: 'M3 15a4 4 0 004 4h9a5 5 0 001-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z'
    }
  ];

  solutions = [
    {
      category: 'AI Solutions',
      title: 'Intelligent Systems & AI Applications',
      desc: 'Deploying predictive algorithms and smart automation logic to enhance business operations and software capabilities.'
    },
    {
      category: 'Automation Solutions',
      title: 'Operational Process Automation',
      desc: 'Streamlining repetitive tasks, workflow approvals, and manual processes to boost operational throughput.'
    },
    {
      category: 'Data Solutions',
      title: 'Analytics & Decision Support Systems',
      desc: 'Consolidating fragmented data sources into unified analytics dashboards for informed executive decision-making.'
    },
    {
      category: 'Digital Solutions',
      title: 'Modern Software Platforms',
      desc: 'Developing enterprise digital platforms designed for high security, intuitive interaction, and reliability.'
    },
    {
      category: 'Custom Technology Solutions',
      title: 'Tailored Enterprise Engineering',
      desc: 'Designing custom-built software architectures engineered specifically around unique business goals and workflows.'
    }
  ];

  industries = [
    { name: 'Healthcare', tagline: 'Intelligent health data management & software solutions.', iconPath: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
    { name: 'Education', tagline: 'Digital learning platforms & institutional technology.', iconPath: 'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z' },
    { name: 'Finance', tagline: 'Secure data systems & automated workflow platforms.', iconPath: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { name: 'Manufacturing', tagline: 'Smart operational analytics & process monitoring.', iconPath: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.596 15.12a2 2 0 00-1.77.348l-1.05 1.05a2 2 0 00.586 3.414l2.58.86a6 6 0 004.162-.21l.31-.155a6 6 0 014.162-.21l2.58.86a2 2 0 002.586-1.914v-.286a2 2 0 00-.735-1.543l-.597-.478z' },
    { name: 'Retail', tagline: 'Modern software & digital customer portals.', iconPath: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
    { name: 'Logistics', tagline: 'Tracking systems & intelligent supply analytics.', iconPath: 'M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0zM13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1' },
    { name: 'Government & Public Services', tagline: 'Reliable digital infrastructure & modern portals.', iconPath: 'M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z' }
  ];

  whyHighlights = [
    { title: 'Intelligent Technology', desc: 'Applying modern AI and intelligent engineering to real-world operational challenges.' },
    { title: 'Innovative Solutions', desc: 'Creating practical, forward-thinking software solutions designed for measurable impact.' },
    { title: 'Scalable Systems', desc: 'Building architectures engineered to expand smoothly as business requirements grow.' },
    { title: 'Data-Driven Approach', desc: 'Utilizing data insights to guide system logic and support smarter decisions.' },
    { title: 'Client-Focused Development', desc: 'Engineering technology solutions around specific operational requirements.' }
  ];

  techFlow = [
    { title: 'Data', desc: 'Enterprise data capture', iconPath: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4' },
    { title: 'Intelligence', desc: 'AI & analytical logic', iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
    { title: 'Automation', desc: 'Streamlined workflows', iconPath: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { title: 'Innovation', desc: 'Modern software tools', iconPath: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.596 15.12a2 2 0 00-1.77.348l-1.05 1.05a2 2 0 00.586 3.414l2.58.86a6 6 0 004.162-.21l.31-.155a6 6 0 014.162-.21l2.58.86a2 2 0 002.586-1.914v-.286a2 2 0 00-.735-1.543l-.597-.478z' },
    { title: 'Business Value', desc: 'Measurable enterprise growth', iconPath: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6' }
  ];
}
