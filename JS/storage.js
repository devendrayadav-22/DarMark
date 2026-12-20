const STORAGE_KEY = "daymark-goals";
export function getGoals() {
    const data = localStorage.getItem(STORAGE_KEY)
        console.log(data);
    return data ? JSON.parse(data) : [];
}

export function saveGoals(goals) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(goals)
    )
}