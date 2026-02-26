import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Task, TaskStatus } from '../models/task.model';

@Injectable({
    providedIn: 'root'
})
export class TaskService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:8080/tasks';

    // Global state for tasks
    public tasks = signal<Task[]>([]);

    constructor() {
        this.loadTasks();
    }

    loadTasks(): void {
        this.http.get<Task[]>(this.apiUrl).subscribe(data => {
            this.tasks.set(data);
        });
    }

    getTasksByStatus(status: TaskStatus): Observable<Task[]> {
        return this.http.get<Task[]>(`${this.apiUrl}?status=${status}`);
    }

    createTask(task: Task): Observable<Task> {
        return this.http.post<Task>(this.apiUrl, task).pipe(
            tap(() => this.loadTasks())
        );
    }

    updateTask(id: string, task: Task): Observable<Task> {
        return this.http.put<Task>(`${this.apiUrl}/${id}`, task).pipe(
            tap(() => this.loadTasks())
        );
    }

    deleteTask(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
            tap(() => this.loadTasks())
        );
    }
}
