import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task, TaskPriority } from '../../models/task.model';

@Component({
    selector: 'app-task-card',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="task-card">
      <div class="task-header">
        <h4 class="task-title">{{ task.title }}</h4>
        <span class="priority-badge" [ngClass]="task.priority.toLowerCase()">{{ task.priority }}</span>
      </div>
      <p class="task-desc">{{ task.description }}</p>
      
      <div class="task-footer">
        <div class="assignee">
          <div class="avatar">{{ getInitials(task.assignee) }}</div>
          <span class="name">{{ task.assignee }}</span>
        </div>
        <div class="actions">
          <button class="action-btn edit" (click)="edit.emit(task)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="action-btn delete" (click)="delete.emit(task.id!)">
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    </div>
  `,
    styles: [`
    .task-card {
      background: rgba(40, 44, 52, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 12px;
      cursor: grab;
      transition: all 0.2s ease;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .task-card:active {
      cursor: grabbing;
    }
    .task-card:hover {
      border-color: rgba(255, 255, 255, 0.3);
      box-shadow: 0 8px 15px rgba(0,0,0,0.2);
    }
    .task-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 8px;
    }
    .task-title {
      margin: 0;
      font-size: 1.1rem;
      color: var(--text-main);
      font-weight: 600;
      flex: 1;
      padding-right: 10px;
    }
    .priority-badge {
      font-size: 0.7rem;
      padding: 3px 8px;
      border-radius: 12px;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .low { background: rgba(46, 204, 113, 0.2); color: #2ecc71; border: 1px solid rgba(46, 204, 113, 0.3); }
    .medium { background: rgba(241, 196, 15, 0.2); color: #f1c40f; border: 1px solid rgba(241, 196, 15, 0.3); }
    .high { background: rgba(231, 76, 60, 0.2); color: #e74c3c; border: 1px solid rgba(231, 76, 60, 0.3); }
    
    .task-desc {
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 16px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    
    .task-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      padding-top: 12px;
    }
    
    .assignee {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .avatar {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--vivid-pink), var(--electric-violet));
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: bold;
    }
    
    .name {
      color: var(--text-muted);
      font-size: 0.85rem;
    }
    
    .actions {
      display: flex;
      gap: 8px;
    }
    
    .action-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      cursor: pointer;
      width: 28px;
      height: 28px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .action-btn svg {
      width: 16px;
      height: 16px;
    }
    .action-btn:hover.edit {
      background: rgba(52, 152, 219, 0.2);
      color: #3498db;
    }
    .action-btn:hover.delete {
      background: rgba(231, 76, 60, 0.2);
      color: #e74c3c;
    }
  `]
})
export class TaskCardComponent {
    @Input({ required: true }) task!: Task;
    @Output() edit = new EventEmitter<Task>();
    @Output() delete = new EventEmitter<string>();

    getInitials(name: string): string {
        if (!name) return '?';
        return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
    }
}
