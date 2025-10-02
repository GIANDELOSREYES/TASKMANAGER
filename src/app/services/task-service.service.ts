import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskServiceService {
  private service: string[] = [];

  getService() {
    return this.service;
  }

  addTask(task: string) {
    const exists = this.service.includes(task);
    if (!exists){
      this.service.push(task);
    }else{
      alert("Task already exists!");
    }
    
  }

  getTotalTask() {
    return this.service.length;
  }

  
}
