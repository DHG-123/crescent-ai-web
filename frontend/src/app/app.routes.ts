import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { SolutionsComponent } from './pages/solutions/solutions.component';
import { ContactComponent } from './pages/contact/contact.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Crescent Intelligent Systems | Intelligent Technology & AI Solutions',
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About Us | Crescent Intelligent Systems Pvt. Ltd.',
  },
  {
    path: 'services',
    component: ServicesComponent,
    title: 'Our Services | Crescent Intelligent Systems',
  },
  {
    path: 'solutions',
    component: SolutionsComponent,
    title: 'Business Solutions | Crescent Intelligent Systems',
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact Us | Crescent Intelligent Systems',
  },
  { path: '**', redirectTo: '' },
];
