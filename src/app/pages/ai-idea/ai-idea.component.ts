import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ai-idea',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-idea.component.html',
  styleUrls: ['./ai-idea.component.css']
})
export class AiIdeaComponent {
  userPrompt: string = '';
  aiResponse: string = '';

  generateIdea() {
    if (!this.userPrompt.trim()) {
      this.aiResponse = '⚠️ Please enter an idea to generate results.';
      return;
    }
const ideas = [
      `Your idea "${this.userPrompt}" inspires a warm, cozy layout with soft lighting and calm tones.`,
      `Based on "${this.userPrompt}", AI suggests modern design elements with eco-friendly materials.`,
      `AI imagines a stunning setup for "${this.userPrompt}" — balancing elegance and minimalism.`,
      `For "${this.userPrompt}", consider a futuristic design with smart lighting and glass panels.`
    ];

    this.aiResponse = ideas[Math.floor(Math.random() * ideas.length)];
  }
}
