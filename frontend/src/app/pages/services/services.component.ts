import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  servicesList = [
    {
      title: 'Artificial Intelligence & Machine Learning',
      description: 'Developing intelligent systems, automated pattern recognition algorithms, and smart decision logic for business processes.',
      features: ['Predictive Logic & Machine Learning Models', 'Intelligent Decision Systems', 'Pattern Recognition & Data Classification'],
      iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
    },
    {
      title: 'Intelligent Automation',
      description: 'Automating repetitive operational workflows to improve consistency, reduce manual intervention, and boost organizational throughput.',
      features: ['Workflow Optimization & Process Automation', 'Automated Exception Handling', 'Operational Pipeline Integration'],
      iconPath: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'
    },
    {
      title: 'Software Development',
      description: 'Designing custom, scalable software applications built around clean architectural standards and long-term maintainability.',
      features: ['Enterprise Application Architecture', 'API Development & System Integration', 'Maintainable Code Standards'],
      iconPath: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4'
    },
    {
      title: 'Data Analytics & Insights',
      description: 'Transforming raw data streams into organized, actionable intelligence to support data-driven business decisions.',
      features: ['Data Pipelines & ETL Architecture', 'Executive Analytics Dashboards', 'Trend & Performance Reporting'],
      iconPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
    },
    {
      title: 'Web & Application Development',
      description: 'Building modern, responsive web portals and mobile-friendly application interfaces with robust performance.',
      features: ['Modern Angular Frontend Architecture', 'Responsive UI/UX Engineering', 'High-Performance Web Applications'],
      iconPath: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9'
    },
    {
      title: 'Digital Transformation',
      description: 'Modernizing corporate IT ecosystems by introducing modern digital platforms and streamlined system architectures.',
      features: ['Legacy System Modernization', 'Digital Strategy Integration', 'Agile Tech Adoption'],
      iconPath: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'
    },
    {
      title: 'Cloud & Technology Solutions',
      description: 'Establishing scalable cloud hosting environments and technology infrastructure to power business applications.',
      features: ['Cloud Infrastructure Deployment', 'System Availability & Security', 'Scalable Hosting Solutions'],
      iconPath: 'M3 15a4 4 0 004 4h9a5 5 0 001-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z'
    }
  ];
}
