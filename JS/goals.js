import { getGoals, saveGoals } from "./storage.js";

export function createGoal(data) {
    const goalName = data.goalName.trim();
    const deadline = new Date(data.goalDeadline);

    if (!goalName) {
        throw new Error("Goal name is required.");
    }
    if (isNaN(deadline.getTime())) {
        throw new Error("Invalid deadline.")
    }
    const newGoal = {
        goalId: crypto.randomUUID(),
        goalName: goalName,
        goalDescription: data.goalDescription.trim(),
        goalType: data.goalType,
        isCompleted: false,
        createAt: new Date().toISOString(),
        completedAt: null,
        rescheduleHistory: []
    };
    const goals = getGoals();
    goals.push(newGoal);
    saveGoals(goals);
    return newGoal;
}
