import { generateWeeklyPlan, applyProgressiveOverload as applyOverload, getStartingRecommendation } from '../workout/workoutEngine.js';
import WorkoutLog from '../../models/WorkoutLog.js';
import User from '../../models/User.js';
import AdaptationLog from '../../models/AdaptationLog.js';
import logger from '../../utils/logger.js';

/**
 * Generate personalized workout plan for user
 * @param {string} userId - User ID
 * @param {Object} options - Workout plan options
 * @returns {Object} Generated workout plan
 */
export async function generateUserWorkoutPlan(userId, options = {}) {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const { fitnessLevel } = user.profile;

    // Get recent workout history for progression
    const recentWorkouts = await WorkoutLog.find({ userId })
      .sort({ date: -1 })
      .limit(10);

    // Get active adaptations for workouts
    const lastAdaptation = await AdaptationLog.findOne({ userId, applied: true })
      .sort({ date: -1 });

    // Generate baseline workout plan template
    const workoutPlan = generateWeeklyPlan(fitnessLevel);

    // Apply progression and adaptations to each exercise in the plan
    for (const session of workoutPlan.sessions) {
      for (const exercise of session.exercises) {
        // Find most recent log of this exercise
        let lastLogExercise = null;
        for (const workout of recentWorkouts) {
          const found = workout.exercises.find(
            ex => ex.name.toLowerCase() === exercise.name.toLowerCase() || 
                  ex.name.toLowerCase() === exercise.key.toLowerCase()
          );
          if (found) {
            lastLogExercise = found;
            break;
          }
        }

        if (lastLogExercise) {
          const completedAllSets = lastLogExercise.sets.every(s => s.completed);
          const completedAllReps = lastLogExercise.sets.every(s => s.reps >= exercise.reps);
          const lastWeight = Math.max(...lastLogExercise.sets.map(s => s.weight));
          const lastReps = lastLogExercise.sets[0]?.reps || exercise.reps;

          const progression = applyOverload(
            fitnessLevel,
            {
              exerciseKey: exercise.key,
              currentWeight: lastWeight,
              currentReps: lastReps,
              currentSets: exercise.sets,
              weeksAtCurrent: 1
            },
            {
              completedAllSets,
              completedAllReps,
              formQuality: 8
            }
          );

          exercise.weight = progression.weight;
          exercise.reps = progression.reps;
        } else {
          // No history: use starting recommendation
          const starting = getStartingRecommendation(fitnessLevel, exercise.key);
          exercise.weight = typeof starting.weight === 'number' ? starting.weight : 0;
          exercise.reps = starting.reps;
        }

        // Apply adaptation log overrides if present (Req 6.5)
        if (lastAdaptation && lastAdaptation.changes && lastAdaptation.changes.workoutAdjustments) {
          const { volumeChange, intensityChange } = lastAdaptation.changes.workoutAdjustments;
          if (volumeChange < 0) {
            exercise.sets = Math.max(1, Math.round(exercise.sets * (1 + volumeChange / 100)));
          }
          if (intensityChange === 'decrease') {
            exercise.weight = Math.max(0, Math.round(exercise.weight * 0.9 * 10) / 10);
          }
        }
      }
    }

    logger.info('Workout plan generated with progressive overload and adaptations', {
      userId,
      fitnessLevel,
      sessionsPerWeek: workoutPlan.sessions.length
    });

    return {
      ...workoutPlan,
      user: {
        name: user.profile.name,
        fitnessLevel
      },
      generatedAt: new Date().toISOString()
    };
  } catch (error) {
    logger.error('Failed to generate workout plan', {
      userId,
      error: error.message
    });
    throw error;
  }
}

/**
 * Apply progressive overload to workout based on performance
 * @param {string} userId - User ID
 * @param {string} workoutLogId - Workout log ID
 * @returns {Object} Updated workout with progression
 */
export async function applyProgressiveOverload(userId, workoutLogId) {
  try {
    const workoutLog = await WorkoutLog.findOne({ _id: workoutLogId, userId });
    if (!workoutLog) {
      throw new Error('Workout log not found');
    }

    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Apply progression based on performance
    // TODO: progressWorkout function doesn't exist yet
    const progressedWorkout = workoutLog; // progressWorkout(workoutLog, user.profile.fitnessLevel);

    logger.info('Progressive overload applied', {
      userId,
      workoutLogId,
      fitnessLevel: user.profile.fitnessLevel
    });

    return progressedWorkout;
  } catch (error) {
    logger.error('Failed to apply progressive overload', {
      userId,
      workoutLogId,
      error: error.message
    });
    throw error;
  }
}

/**
 * Adjust workout intensity based on recovery metrics
 * @param {string} userId - User ID
 * @param {Object} recoveryMetrics - Recovery data
 * @returns {Object} Intensity adjustments
 */
export async function adjustWorkoutIntensity(userId, recoveryMetrics) {
  try {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Get recent workout logs
    const recentWorkouts = await WorkoutLog.find({ userId })
      .sort({ date: -1 })
      .limit(14); // Last 2 weeks

    // Analyze and adjust intensity
    // TODO: adjustIntensity function doesn't exist yet
    const adjustments = {}; // adjustIntensity(recentWorkouts, recoveryMetrics, user.profile.fitnessLevel);

    logger.info('Workout intensity adjusted', {
      userId,
      adjustments
    });

    return adjustments;
  } catch (error) {
    logger.error('Failed to adjust workout intensity', {
      userId,
      error: error.message
    });
    throw error;
  }
}

/**
 * Calculate workout volume for tracking
 * @param {Object} workout - Workout log
 * @returns {number} Total volume (sets × reps × weight)
 */
export function calculateWorkoutVolume(workout) {
  let totalVolume = 0;

  for (const exercise of workout.exercises) {
    for (const set of exercise.sets) {
      if (set.completed) {
        totalVolume += set.reps * set.weight;
      }
    }
  }

  return totalVolume;
}
