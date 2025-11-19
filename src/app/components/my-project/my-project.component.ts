import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-my-project',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './my-project.component.html',
  
})
export class MyProjectComponent {
  projectName: string = 'My Project Placeholder';
  isEditing: boolean = false;

  edit() {
    this.isEditing = true;
  }

  save() {
    this.isEditing = false;
    alert('Project saved!');
  }
}
