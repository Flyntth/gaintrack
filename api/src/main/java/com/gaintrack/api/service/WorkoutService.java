package com.gaintrack.api.service;

import com.gaintrack.api.enums.WorkoutStatus;
import com.gaintrack.api.exception.ResourceNotFoundException;
import com.gaintrack.api.model.Workout;
import com.gaintrack.api.repository.WorkoutRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class WorkoutService {

    private final WorkoutRepository workoutRepository;

    public WorkoutService(WorkoutRepository workoutRepository) {
        this.workoutRepository = workoutRepository;
    }

    public List<Workout> getAllWorkouts() {
        return workoutRepository.findAll();
    }

    public Workout createWorkout(Workout workout) {
        return workoutRepository.save(workout);
    }

    public Workout startWorkout() {
        boolean currentSession = workoutRepository.findAll().stream()
                .anyMatch(w -> w.getStatus() == WorkoutStatus.IN_PROGRESS);

        if (currentSession) {
            throw new IllegalStateException("Une séance est déjà en cours");
        }

        Workout workout = new Workout();
        workout.setDate(LocalDate.now());
        workout.setStatus(WorkoutStatus.IN_PROGRESS);
        return workoutRepository.save(workout);
    }

    public Workout finishWorkout(Long id) {
        Workout workout = workoutRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Workout with id: " + id + " not found"));

        if (workout.getStatus() == WorkoutStatus.FINISHED) {
            throw new IllegalStateException("Cette séance est déjà terminée");
        }

        workout.setStatus(WorkoutStatus.FINISHED);
        return workoutRepository.save(workout);
    }
}