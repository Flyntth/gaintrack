import { Component, Input } from '@angular/core';
import { Exercise } from '../services/exercise';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-exercise-list',
  imports: [CommonModule],
  templateUrl: './exercise-list.html',
  styleUrl: './exercise-list.css',
})
export class ExerciseList {
  @Input() exercises: Exercise[] = [];

  muscleIcon(muscleGroup: string): string {
    const icons: { [key: string]: string } = {
      Jambes: '🦵',
      Pectoraux: '💪',
      Dos: '🔙',
      Épaules: '🏋️',
      Biceps: '💪',
      Triceps: '💪',
      Abdominaux: '🧱',
      Abdos: '🧱',
      Fessiers: '🍑',
      Cardio: '❤️',
    };
    return icons[muscleGroup] || '🏋️'; // emoji par défaut si le groupe n'est pas dans la liste
  }
}
