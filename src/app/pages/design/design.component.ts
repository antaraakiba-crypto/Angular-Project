import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragEnd } from '@angular/cdk/drag-drop';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-design',
  standalone: true,
  imports: [CommonModule, DragDropModule, FormsModule],
  templateUrl: './design.component.html',
  styleUrls: ['./design.component.css']
})
export class DesignComponent {
  selectedColor: string = '#ffffff'; 

  draggedItem: any = null;
  roomItems: any[] = [];

  bedroomFurniture = [
    { name: 'Bed', image: 'assets/furniture/bed.png' },
    { name: 'Sofa', image: 'assets/furniture/sofa.png' },
    { name: 'Table', image: 'assets/furniture/table.png' },
    { name: 'Chair', image: 'assets/furniture/chair.png' },
  ];

  kitchenFurniture = [
    { name: 'Fridge', image: 'assets/furniture/fridge.png' },
    { name: 'Oven', image: 'assets/furniture/oven.png' },
    { name: 'Dining Table', image: 'assets/furniture/dining.png' },
    { name: 'Sink', image: 'assets/furniture/sink.png' },
  ];

  onDragStart(item: any) {
    this.draggedItem = item;
  }

  onDrop(event: MouseEvent) {
    if (this.draggedItem) {
      const room = document.querySelector('.room-area') as HTMLElement;
      const rect = room.getBoundingClientRect();
      const mouseX = event.clientX - rect.left;
      const mouseY = event.clientY - rect.top;

      this.roomItems.push({
        ...this.draggedItem,
        x: mouseX - 40,
        y: mouseY - 40
      });

      this.draggedItem = null;
    }
  }

  onDragEnd(event: CdkDragEnd, item: any) {
    const transform = event.source.getFreeDragPosition();
    item.x = transform.x;
    item.y = transform.y;
  }
}
