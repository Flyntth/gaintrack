import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { PerformedSet } from './performed-sets';

export interface Workout {
  id: number;
  date: string;
  status: string;
  performedSets: PerformedSet[];
}

@Injectable({
  providedIn: 'root',
})
export class WorkoutService {
  url = 'http://localhost:8080/api/workouts';

  private workoutsSubject = new BehaviorSubject<Workout[]>([]);

  workouts$ = this.workoutsSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadWorkouts(): void {
    this.http.get<Workout[]>(this.url).subscribe((data) => {
      this.workoutsSubject.next(data);
    });
  }

  createWorkout(
    workout: Omit<Workout, 'id' | 'status' | 'performedSets'>,
  ): Observable<Workout> {
    return this.http.post<Workout>(this.url, workout);
  }

  startWorkout(): Observable<Workout> {
    return this.http.post<Workout>(`${this.url}/start`, {});
  }

  finishWorkout(workoutId: number): Observable<Workout> {
    return this.http.put<Workout>(`${this.url}/${workoutId}/finish`, {});
  }
}
