import { Injectable } from '@angular/core';
import { Exercise } from './exercise';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PerformedSet {
  id: number;
  weight: number;
  reps: number;
  exercise: Exercise;
}

export interface CreatePerformedSetRequest {
  workoutId: number;
  exerciseId: number;
  weight: number;
  reps: number;
}

@Injectable({
  providedIn: 'root',
})
export class PerformedSetsService {
  url = 'http://localhost:8080/api/performedSets';

  constructor(private http: HttpClient) {}

  getAllPerformedSets(): Observable<PerformedSet[]> {
    return this.http.get<PerformedSet[]>(this.url);
  }

  createPerformedSet(
    request: CreatePerformedSetRequest,
  ): Observable<PerformedSet> {
    return this.http.post<PerformedSet>(`${this.url}/from-ids`, request);
  }

  updatePerformedSet(
    id: number,
    weight: number,
    reps: number,
  ): Observable<PerformedSet> {
    return this.http.put<PerformedSet>(`${this.url}/${id}`, { weight, reps });
  }

  deletePerformedSet(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
