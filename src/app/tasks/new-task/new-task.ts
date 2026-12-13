import { Component, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  userId = input.required<string>();

  close = output<void>();

  enteredTitle = signal('');
  enteredSummary = signal('');
  enteredDate = signal('');

  private tasksService = inject(TasksService);

  onCancel() {
    this.close.emit();
  }

  onSubmit() {
    // Vérifier que le titre n'est pas vide
    if (this.enteredTitle().trim() === '') {
      return;
    }

    // Ajouter la tâche
    this.tasksService.addTask(
      {
        title: this.enteredTitle().trim(),
        summary: this.enteredSummary().trim(),
        date: this.enteredDate(),
      },
      this.userId()
    );

    // Fermer la boîte de dialogue
    this.close.emit();
  }
}