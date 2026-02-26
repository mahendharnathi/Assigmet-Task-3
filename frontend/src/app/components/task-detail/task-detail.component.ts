import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';

@Component({
    selector: 'app-task-detail',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="modal-backdrop" *ngIf="isOpen" (click)="close.emit()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>{{ isEditing ? 'Edit Task' : 'Create Task' }}</h2>
          <button class="close-btn" (click)="close.emit()">&times;</button>
        </div>
        
        <form (ngSubmit)="onSubmit()" #taskForm="ngForm" class="task-form">
          <div class="form-group">
            <label for="title">Title</label>
            <input type="text" id="title" name="title" [(ngModel)]="taskData.title" required class="form-control" placeholder="What needs to be done?">
          </div>
          
          <div class="form-group">
            <label for="description">Description</label>
            <textarea id="description" name="description" [(ngModel)]="taskData.description" rows="3" class="form-control" placeholder="Add more details..."></textarea>
          </div>
          
          <div class="form-row">
            <div class="form-group half">
              <label for="status">Status</label>
              <select id="status" name="status" [(ngModel)]="taskData.status" class="form-control">
                <option [value]="TaskStatus.TODO">To Do</option>
                <option [value]="TaskStatus.IN_PROGRESS">In Progress</option>
                <option [value]="TaskStatus.DONE">Done</option>
              </select>
            </div>
            
            <div class="form-group half">
              <label for="priority">Priority</label>
              <select id="priority" name="priority" [(ngModel)]="taskData.priority" class="form-control">
                <option [value]="TaskPriority.LOW">Low</option>
                <option [value]="TaskPriority.MEDIUM">Medium</option>
                <option [value]="TaskPriority.HIGH">High</option>
              </select>
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group half">
              <label for="assignee">Assignee</label>
              <input type="text" id="assignee" name="assignee" [(ngModel)]="taskData.assignee" class="form-control" placeholder="John Doe">
            </div>
            
            <div class="form-group half">
              <label for="dueDate">Due Date</label>
              <input type="date" id="dueDate" name="dueDate" [(ngModel)]="taskData.dueDate" class="form-control">
            </div>
          </div>
          
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" (click)="close.emit()">Cancel</button>
            <button type="submit" class="btn btn-primary" [disabled]="!taskForm.valid">Save Task</button>
          </div>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(5px);
      -webkit-backdrop-filter: blur(5px);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 1000;
      animation: fadeIn 0.2s ease-out;
    }
    
    .modal-content {
      background: var(--bg-card);
      border-radius: 16px;
      width: 90%;
      max-width: 500px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.1);
      animation: slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      overflow: hidden;
    }
    
    .modal-header {
      padding: 20px 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .modal-header h2 {
      margin: 0;
      font-size: 1.25rem;
      color: var(--text-main);
    }
    
    .close-btn {
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 1.5rem;
      cursor: pointer;
      line-height: 1;
      padding: 0;
      transition: color 0.2s;
    }
    
    .close-btn:hover {
      color: var(--hot-red);
    }
    
    .task-form {
      padding: 24px;
    }
    
    .form-group {
      margin-bottom: 16px;
    }
    
    .form-row {
      display: flex;
      gap: 16px;
    }
    
    .half {
      flex: 1;
    }
    
    label {
      display: block;
      margin-bottom: 6px;
      font-size: 0.85rem;
      color: var(--text-muted);
    }
    
    .form-control {
      width: 100%;
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 10px 12px;
      color: var(--text-main);
      font-family: inherit;
      font-size: 0.95rem;
      transition: all 0.2s;
      box-sizing: border-box;
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--bright-blue);
      box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
    }
    
    textarea.form-control {
      resize: vertical;
    }
    
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .btn {
      padding: 10px 20px;
      border-radius: 8px;
      font-weight: 500;
      cursor: pointer;
      font-size: 0.9rem;
      border: none;
      transition: all 0.2s;
    }
    
    .btn-secondary {
      background: rgba(255, 255, 255, 0.05);
      color: var(--text-main);
    }
    
    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.1);
    }
    
    .btn-primary {
      background: var(--bright-blue);
      color: white;
    }
    
    .btn-primary:hover {
      background: #2980b9;
    }
    
    .btn-primary:disabled {
      background: rgba(52, 152, 219, 0.4);
      cursor: not-allowed;
    }
    
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `]
})
export class TaskDetailComponent {
    @Input() isOpen = false;
    @Input() task: Task | null = null;
    @Output() close = new EventEmitter<void>();
    @Output() save = new EventEmitter<Task>();

    TaskStatus = TaskStatus;
    TaskPriority = TaskPriority;

    taskData: Partial<Task> = {};
    isEditing = false;

    ngOnChanges() {
        if (this.task) {
            this.taskData = { ...this.task };
            this.isEditing = true;
        } else {
            this.taskData = {
                title: '',
                description: '',
                status: TaskStatus.TODO,
                priority: TaskPriority.MEDIUM,
                assignee: '',
                dueDate: new Date().toISOString().split('T')[0]
            };
            this.isEditing = false;
        }
    }

    onSubmit() {
        this.save.emit(this.taskData as Task);
        this.close.emit();
    }
}
