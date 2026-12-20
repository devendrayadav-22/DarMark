import { createGoal } from "./goals.js";

const goalModal = document.querySelector("#goal-modal");

const addGoalBtn = document.querySelector("#add-goal-btn");
const closeModalBtn = document.querySelector("#close-modal");
const cancelBtn = document.querySelector("#cancel-btn");
const goalForm = document.querySelector("#goal-form");

addGoalBtn.addEventListener("click", () => {
    goalModal.showModal();
});

closeModalBtn.addEventListener("click", () => {
    goalModal.close();
});
cancelBtn.addEventListener("click", () => {
    goalModal.close();
});

goalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(goalForm);
    const data = Object.fromEntries(formData);
    
    try {
        createGoal(data);

        goalForm.reset();
        goalModal.close();

        console.log("Gaol saved successfully.");
        
    } catch (error) {
        alert(error.message);
    }
});