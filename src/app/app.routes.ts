import { Routes } from '@angular/router';
import { LandingComponent } from './pages/landing/landing.component';
import { SigninComponent } from './pages/signin/signin.component';
import { DesignComponent } from './pages/design/design.component'; 
import { AiIdeaComponent } from './pages/ai-idea/ai-idea.component';
import { AboutComponent } from './pages/about/about.component';
import { MyProjectComponent } from './components/my-project/my-project.component'; 
export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'signin', component: SigninComponent },

  { path: 'design', component: DesignComponent },          

  { path: 'ai-idea', component: AiIdeaComponent },
  { path: 'about', component: AboutComponent }, 

  { path: 'my-project', component: MyProjectComponent },   

  { path: '**', redirectTo: '' }
];
