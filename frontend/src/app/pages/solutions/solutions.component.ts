import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-solutions',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './solutions.component.html',
  styleUrl: './solutions.component.css'
})
export class SolutionsComponent {
  solutionCategories = [
    {
      badge: 'AI Solutions',
      title: 'Intelligent Systems & AI Applications',
      problem: 'Enterprise bottlenecks caused by manual data processing and delayed decision cycles.',
      approach: 'Deploying predictive machine learning models and intelligent logic into core software platforms to automate decision paths.'
    },
    {
      badge: 'Automation Solutions',
      title: 'Process & Operational Automation',
      problem: 'High operational overhead and risk of error in repetitive cross-departmental tasks.',
      approach: 'Building automated workflow pipelines that execute routine data tasks with speed, compliance, and accuracy.'
    },
    {
      badge: 'Data Solutions',
      title: 'Analytics & Decision Support Systems',
      problem: 'Siloed data repositories preventing executives from gaining real-time operational visibility.',
      approach: 'Architecting unified data pipelines and interactive reporting dashboards for data-driven strategic planning.'
    },
    {
      badge: 'Digital Solutions',
      title: 'Modern Software & Enterprise Platforms',
      problem: 'Legacy web tools that lack scalability, security, and responsive user experience.',
      approach: 'Engineering modern Angular application portals built for seamless operation across desktop, laptop, and mobile devices.'
    },
    {
      badge: 'Custom Technology Solutions',
      title: 'Tailored Corporate System Engineering',
      problem: 'Standard off-the-shelf software failing to match specific business workflows and requirements.',
      approach: 'Designing bespoke software architecture built precisely around unique organizational objectives.'
    }
  ];
}
