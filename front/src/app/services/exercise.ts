import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Exercise {
  id: number;
  name: string;
  muscleGroup: string;
}

@Injectable({
  providedIn: 'root',
})
export class ExerciseService {
  url = 'http://localhost:8080/api/exercises';

  constructor(private http: HttpClient) {}

  getAllExercises(): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(this.url);
  }

  createExercise(exercise: Omit<Exercise, 'id'>): Observable<Exercise> {
    return this.http.post<Exercise>(this.url, exercise);
  }
}
