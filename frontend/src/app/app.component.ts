import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { BoardComponent } from './components/board/board.component';
import { TaskDetailComponent } from './components/task-detail/task-detail.component';
import { TaskService } from './services/task.service';
import { Task, TaskStatus } from './models/task.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    DashboardComponent,
    BoardComponent,
    TaskDetailComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Mini Jira';
  taskService = inject(TaskService);

  isModalOpen = false;
  selectedTask: Task | null = null;

  openCreateModal() {
    this.selectedTask = null;
    this.isModalOpen = true;
  }

  openEditModal(task: Task) {
    this.selectedTask = task;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedTask = null;
  }

  handleSave(taskData: Task) {
    if (this.selectedTask && this.selectedTask.id) {
      // Update existing task
      this.taskService.updateTask(this.selectedTask.id, taskData).subscribe();
    } else {
      // Create new task
      const newTask = {
        ...taskData,
        status: taskData.status || TaskStatus.TODO
      };
      this.taskService.createTask(newTask).subscribe();
    }
  }

  handleDelete(taskId: string) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(taskId).subscribe();
    }
  }
}
