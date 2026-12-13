import { Component, computed, inject, input, signal } from '@angular/core';
import { Task } from './task/task';
import { TasksService } from './tasks.service';
import { NewTask } from './new-task/new-task';

@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  userId = input.required<string>();

  name = input.required<string>();

  private tasksService = inject(TasksService);

  isAddingTask = signal(false);

  selectedUserTasks = computed(() =>
    this.tasksService.getUserTasks(this.userId())
  );

  onStartAddTask() {
    this.isAddingTask.set(true);
  }

  onCloseAddTask() {
    this.isAddingTask.set(false);
  }
}