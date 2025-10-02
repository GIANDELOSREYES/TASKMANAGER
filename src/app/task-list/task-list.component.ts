import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskServiceService } from '../services/task-service.service';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
  tasks: string[] = [];

  constructor(private taskService: TaskServiceService){}

  ngOnInit(){
    this.tasks = this.taskService.getService();
  }

  addTask(taskInput: string){
    this.taskService.addTask(taskInput)
    alert("Task: " + taskInput + "Added!")
  }

  get totalTask(){
    return this.taskService.getTotalTask();
  }
}
