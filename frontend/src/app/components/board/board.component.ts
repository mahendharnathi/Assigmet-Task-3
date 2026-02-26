import { Component, computed, EventEmitter, inject, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
    selector: 'app-board',
    standalone: true,
    imports: [CommonModule, DragDropModule, TaskCardComponent],
    template: `
    <div class="board">
      <div class="column">
        <div class="column-header todo-header">
          <h3>To Do</h3>
          <span class="badge">{{ todoTasks().length }}</span>
        </div>
        <div 
          class="task-list" 
          id="todoList"
          cdkDropList
          [cdkDropListData]="todoTasks()"
          [cdkDropListConnectedTo]="['inProgressList', 'doneList']"
          (cdkDropListDropped)="drop($event, statusEnum.TODO)">
          
          @for (task of todoTasks(); track task.id) {
            <app-task-card [task]="task" cdkDrag (edit)="editTask.emit($event)" (delete)="deleteTask.emit($event)"></app-task-card>
          }
        </div>
      </div>

      <div class="column">
        <div class="column-header inprogress-header">
          <h3>In Progress</h3>
          <span class="badge">{{ inProgressTasks().length }}</span>
        </div>
        <div 
          class="task-list" 
          id="inProgressList"
          cdkDropList
          [cdkDropListData]="inProgressTasks()"
          [cdkDropListConnectedTo]="['todoList', 'doneList']"
          (cdkDropListDropped)="drop($event, statusEnum.IN_PROGRESS)">
          
          @for (task of inProgressTasks(); track task.id) {
            <app-task-card [task]="task" cdkDrag (edit)="editTask.emit($event)" (delete)="deleteTask.emit($event)"></app-task-card>
          }
        </div>
      </div>

      <div class="column">
        <div class="column-header done-header">
          <h3>Done</h3>
          <span class="badge">{{ doneTasks().length }}</span>
        </div>
        <div 
          class="task-list" 
          id="doneList"
          cdkDropList
          [cdkDropListData]="doneTasks()"
          [cdkDropListConnectedTo]="['todoList', 'inProgressList']"
          (cdkDropListDropped)="drop($event, statusEnum.DONE)">
          
          @for (task of doneTasks(); track task.id) {
            <app-task-card [task]="task" cdkDrag (edit)="editTask.emit($event)" (delete)="deleteTask.emit($event)"></app-task-card>
          }
        </div>
      </div>
    </div>
  `,
    styles: [`
    .board {
      display: flex;
      gap: 20px;
      height: 100%;
      min-height: 500px;
      overflow-x: auto;
      padding-bottom: 20px;
    }
    
    .column {
      flex: 1;
      min-width: 300px;
      background: rgba(25, 28, 36, 0.7);
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      border: 1px solid rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
    }
    
    .column-header {
      padding: 16px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .todo-header { border-top: 4px solid var(--todo-color); border-radius: 16px 16px 0 0; }
    .inprogress-header { border-top: 4px solid var(--in-progress-color); border-radius: 16px 16px 0 0; }
    .done-header { border-top: 4px solid var(--done-color); border-radius: 16px 16px 0 0; }
    
    .column-header h3 {
      margin: 0;
      font-size: 1.1rem;
      color: var(--text-main);
      font-weight: 600;
    }
    
    .badge {
      background: rgba(255, 255, 255, 0.1);
      padding: 2px 10px;
      border-radius: 12px;
      font-size: 0.8rem;
      color: var(--text-muted);
    }
    
    .task-list {
      padding: 16px;
      flex: 1;
      overflow-y: auto;
      min-height: 200px;
    }
    
    /* CDK Drag & Drop Status Classes */
    .cdk-drag-preview {
      box-sizing: border-box;
      border-radius: 12px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3) !important;
      opacity: 0.9;
    }
    
    .cdk-drag-placeholder {
      opacity: 0.3;
      background: rgba(255, 255, 255, 0.05);
      border: 2px dashed rgba(255, 255, 255, 0.2);
    }
    
    .cdk-drag-animating {
      transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
    }
    
    .task-list.cdk-drop-list-dragging .task-card:not(.cdk-drag-placeholder) {
      transition: transform 250ms cubic-bezier(0, 0, 0.2, 1);
    }
    
    .task-card {
       margin-bottom: 12px;
    }
  `]
})
export class BoardComponent {
    private taskService = inject(TaskService);
    statusEnum = TaskStatus;

    todoTasks = computed(() => this.taskService.tasks().filter(t => t.status === TaskStatus.TODO));
    inProgressTasks = computed(() => this.taskService.tasks().filter(t => t.status === TaskStatus.IN_PROGRESS));
    doneTasks = computed(() => this.taskService.tasks().filter(t => t.status === TaskStatus.DONE));

    @Output() editTask = new EventEmitter<Task>();
    @Output() deleteTask = new EventEmitter<string>();

    drop(event: CdkDragDrop<Task[]>, newStatus: TaskStatus) {
        if (event.previousContainer === event.container) {
            // Reordering within the same list (not persisting order for now)
            moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
        } else {
            // Moving to a different list
            transferArrayItem(
                event.previousContainer.data,
                event.container.data,
                event.previousIndex,
                event.currentIndex,
            );

            const movedTask = event.container.data[event.currentIndex];
            // Create an updated task with the new status
            const updatedTask = { ...movedTask, status: newStatus };

            // Update backend via service
            this.taskService.updateTask(movedTask.id!, updatedTask).subscribe();
        }
    }
}
