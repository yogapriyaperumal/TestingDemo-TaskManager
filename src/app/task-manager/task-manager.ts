import { Component } from '@angular/core';

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

@Component({
  selector: 'app-task-manager',
  standalone: true,
  templateUrl: './task-manager.html',
  styleUrl: './task-manager.css'
})
export class TaskManager {

  tasks: Task[] = [];

  addTask(name: string): void {
    if (!name.trim()) {
      return;
    }

    this.tasks.push({
      id: Date.now(),
      name: name,
      completed: false
    });
  }

  completeTask(id: number): void {
    const task = this.tasks.find(t => t.id === id);

    if (task) {
      task.completed = !task.completed;
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  getTaskCount(): number {
    return this.tasks.length;
  }
}