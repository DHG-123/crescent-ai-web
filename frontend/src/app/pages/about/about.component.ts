import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  pillars = [
    { 
      title: 'Innovation', 
      desc: 'Exploring practical technology frontiers to enhance software capabilities.', 
      iconPath: 'M13 10V3L4 14h7v7l9-11h-7z' 
    },
    { 
      title: 'Intelligent Technology', 
      desc: 'Developing smart, algorithm-driven applications for enterprise tasks.', 
      iconPath: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' 
    },
    { 
      title: 'AI-Driven Solutions', 
      desc: 'Applying machine learning models to automate analytics & decisioning.', 
      iconPath: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' 
    },
    { 
      title: 'Software Development', 
      desc: 'Architecting scalable, reliable web and enterprise applications.', 
      iconPath: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' 
    },
    { 
      title: 'Data-Driven Analytics', 
      desc: 'Transforming enterprise data into clear actionable operational insights.', 
      iconPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' 
    },
    { 
      title: 'Intelligent Automation', 
      desc: 'Streamlining repetitive processes to elevate organizational productivity.', 
      iconPath: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' 
    }
  ];
}
