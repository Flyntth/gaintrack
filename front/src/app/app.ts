import { Component, OnInit } from '@angular/core';
import { Workout, WorkoutService } from './services/workout';
import { Exercise, ExerciseService } from './services/exercise';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { map, Observable } from 'rxjs';
import { PerformedSet, PerformedSetsService } from './services/performed-sets';
import { ExerciseList } from './exercise-list/exercise-list';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule, ExerciseList],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  workouts$!: Observable<Workout[]>;
  exercises$!: Observable<Exercise[]>;
  activeWorkout$!: Observable<Workout | null>;
  sortedWorkouts$!: Observable<Workout[]>;

  editingSetId: number | null = null;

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

  constructor(
    private workoutService: WorkoutService,
    private exerciseService: ExerciseService,
    private performedSetsService: PerformedSetsService,
  ) {}

  ngOnInit(): void {
    this.workouts$ = this.workoutService.workouts$;
    this.workoutService.loadWorkouts();
    this.exercises$ = this.exerciseService.getAllExercises();
    this.activeWorkout$ = this.workoutService.workouts$.pipe(
      map(
        (workouts) => workouts.find((w) => w.status === 'IN_PROGRESS') ?? null,
      ),
    );
    this.sortedWorkouts$ = this.workouts$.pipe(
      map((workouts) =>
        [...workouts].sort((a, b) => {
          // la séance en cours d'abord
          if (a.status === 'IN_PROGRESS' && b.status !== 'IN_PROGRESS')
            return -1;
          if (b.status === 'IN_PROGRESS' && a.status !== 'IN_PROGRESS')
            return 1;
          // sinon, de la plus récente à la plus ancienne
          return b.id - a.id;
        }),
      ),
    );
  }

  startWorkout(): void {
    this.workoutService.startWorkout().subscribe(() => {
      this.workoutService.loadWorkouts();
    });
  }

  finishWorkout(id: number): void {
    this.workoutService.finishWorkout(id).subscribe(() => {
      this.workoutService.loadWorkouts();
    });
  }

  setForm = new FormGroup({
    exerciseId: new FormControl<number | null>(null),
    weight: new FormControl<number | null>(null),
    reps: new FormControl<number | null>(null),
  });

  editForm = new FormGroup({
    weight: new FormControl<number | null>(null),
    reps: new FormControl<number | null>(null),
  });

  addPerformedSet(workoutId: number): void {
    const { exerciseId, weight, reps } = this.setForm.value;
    if (!exerciseId || !weight || !reps) {
      return;
    }
    this.performedSetsService
      .createPerformedSet({ workoutId, exerciseId, weight, reps })
      .subscribe(() => {
        this.setForm.reset();
        this.workoutService.loadWorkouts();
      });
  }

  deletePerformedSet(id: number): void {
    this.performedSetsService.deletePerformedSet(id).subscribe(() => {
      this.workoutService.loadWorkouts();
    });
  }

  startEditingSet(set: PerformedSet): void {
    this.editingSetId = set.id;
    this.editForm.patchValue({ weight: set.weight, reps: set.reps });
  }

  saveEditedSet(setId: number): void {
    const { weight, reps } = this.editForm.value;
    if (!weight || !reps) {
      return;
    }
    this.performedSetsService
      .updatePerformedSet(setId, weight, reps)
      .subscribe(() => {
        this.editingSetId = null;
        this.workoutService.loadWorkouts();
      });
  }

  cancelEditingSet(): void {
    this.editingSetId = null;
  }
}
