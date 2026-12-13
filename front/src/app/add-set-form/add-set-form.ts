import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Exercise } from '../services/exercise';
import { CreatePerformedSetRequest } from '../services/performed-sets';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-set-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-set-form.html',
  styleUrl: './add-set-form.css',
})
export class AddSetForm {
  @Input() exercises: Exercise[] = [];

  @Output() addSet = new EventEmitter<
    Omit<CreatePerformedSetRequest, 'workoutId'>
  >();

  setForm = new FormGroup({
    exerciseId: new FormControl<number | null>(null),
    weight: new FormControl<number | null>(null),
    reps: new FormControl<number | null>(null),
  });

  addPerformedSet() {
    const { exerciseId, weight, reps } = this.setForm.value;
    if (!exerciseId || !weight || !reps) {
      return;
    }
    this.addSet.emit({ exerciseId, weight, reps });
    this.setForm.reset();
  }
}
