import { Component, computed, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { TaskStatus } from '../../models/task.model';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    template: `
    <div class="dashboard-container">
      <div class="stat-card todo">
        <h3>To Do</h3>
        <p class="count">{{ todoCount() }}</p>
      </div>
      <div class="stat-card in-progress">
        <h3>In Progress</h3>
        <p class="count">{{ inProgressCount() }}</p>
      </div>
      <div class="stat-card done">
        <h3>Done</h3>
        <p class="count">{{ doneCount() }}</p>
      </div>
    </div>
  `,
    styles: [`
    .dashboard-container {
      display: flex;
      gap: 20px;
      margin-bottom: 24px;
    }
    .stat-card {
      flex: 1;
      padding: 20px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.05); /* Glassmorphism base */
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
      text-align: center;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    .stat-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.3);
    }
    .stat-card h3 {
      margin: 0 0 10px 0;
      color: var(--text-muted);
      font-size: 1rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .stat-card .count {
      margin: 0;
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--text-main);
    }
    .todo { border-top: 4px solid var(--todo-color); }
    .in-progress { border-top: 4px solid var(--in-progress-color); }
    .done { border-top: 4px solid var(--done-color); }
  `]
})
export class DashboardComponent {
    private taskService = inject(TaskService);

    todoCount = computed(() => this.taskService.tasks().filter(t => t.status === TaskStatus.TODO).length);
    inProgressCount = computed(() => this.taskService.tasks().filter(t => t.status === TaskStatus.IN_PROGRESS).length);
    doneCount = computed(() => this.taskService.tasks().filter(t => t.status === TaskStatus.DONE).length);
}
