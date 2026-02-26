package com.minijira.controller;

import com.minijira.exception.ResourceNotFoundException;
import com.minijira.model.Task;
import com.minijira.model.TaskStatus;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/tasks")
@CrossOrigin(origins = "*", allowedHeaders = "*") // Allow frontend to connect
public class TaskController {

    private final Map<String, Task> taskStorage = new ConcurrentHashMap<>();

    // GET /tasks?status=TODO
    
    @GetMapping
    public List<Task> getTasks(@RequestParam(required = false) TaskStatus status) {
        if (status != null) {
            return taskStorage.values().stream()
                    .filter(task -> task.getStatus() == status)
                    .collect(Collectors.toList());
        }
        return new ArrayList<>(taskStorage.values());
    }

    // POST /tasks
    @PostMapping
    public Task createTask(@RequestBody Task task) {
        if (task.getId() == null || task.getId().isEmpty()) {
            task.setId(UUID.randomUUID().toString());
        }
        if (task.getStatus() == null) {
            task.setStatus(TaskStatus.TODO);
        }
        taskStorage.put(task.getId(), task);
        return task;
    }

    // PUT /tasks/{id}
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable String id, @RequestBody Task taskDetails) {
        Task task = taskStorage.get(id);
        if (task == null) {
            throw new ResourceNotFoundException("Task not found with id: " + id);
        }

        task.setTitle(taskDetails.getTitle());
        task.setDescription(taskDetails.getDescription());
        task.setStatus(taskDetails.getStatus());
        task.setAssignee(taskDetails.getAssignee());
        task.setPriority(taskDetails.getPriority());
        task.setDueDate(taskDetails.getDueDate());

        taskStorage.put(id, task);
        return task;
    }

    // DELETE /tasks/{id}
    @DeleteMapping("/{id}")
    public void deleteTask(@PathVariable String id) {
        if (!taskStorage.containsKey(id)) {
            throw new ResourceNotFoundException("Task not found with id: " + id);
        }
        taskStorage.remove(id);
    }
}
