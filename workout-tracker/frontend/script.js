const API_URL = "/api/workouts";

const workoutForm = document.getElementById("workoutForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const refreshBtn = document.getElementById("refreshBtn");
const workoutList = document.getElementById("workoutList");
const toast = document.getElementById("toast");

let editWorkoutId = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 2500);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString();
}

function resetForm() {
  workoutForm.reset();
  editWorkoutId = null;
  formTitle.textContent = "Add Workout";
  submitBtn.textContent = "Add Workout";
  cancelEditBtn.classList.add("hidden");
}

function fillFormForEdit(workout) {
  document.getElementById("exerciseName").value = workout.exerciseName;
  document.getElementById("sets").value = workout.sets;
  document.getElementById("reps").value = workout.reps;
  document.getElementById("weight").value = workout.weight;
  document.getElementById("date").value = workout.date.split("T")[0];

  editWorkoutId = workout.id;
  formTitle.textContent = "Edit Workout";
  submitBtn.textContent = "Update Workout";
  cancelEditBtn.classList.remove("hidden");
}

function createWorkoutCard(workout) {
  const card = document.createElement("article");
  card.className = "workout-card";

  const details = document.createElement("div");
  details.innerHTML = `
    <h3>${workout.exerciseName}</h3>
    <p class="workout-meta">Sets: ${workout.sets} | Reps: ${workout.reps} | Weight: ${workout.weight} kg</p>
    <p class="workout-meta">Date: ${formatDate(workout.date)}</p>
  `;

  const actions = document.createElement("div");
  actions.className = "card-actions";

  const editBtn = document.createElement("button");
  editBtn.className = "btn secondary";
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => fillFormForEdit(workout));

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "btn danger";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", async () => {
    if (!confirm("Delete this workout?")) return;

    try {
      const response = await fetch(`${API_URL}/${workout.id}`, { method: "DELETE" });

      if (!response.ok) {
        throw new Error("Failed to delete workout");
      }

      showToast("Workout deleted");
      await loadWorkouts();

      if (editWorkoutId === workout.id) {
        resetForm();
      }
    } catch (error) {
      showToast(error.message);
    }
  });

  actions.append(editBtn, deleteBtn);
  card.append(details, actions);
  return card;
}

async function loadWorkouts() {
  workoutList.innerHTML = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch workouts");
    }

    const workouts = await response.json();

    if (workouts.length === 0) {
      workoutList.innerHTML = '<p class="empty-state">No workouts yet. Add your first one.</p>';
      return;
    }

    workouts.forEach((workout) => {
      const card = createWorkoutCard(workout);
      workoutList.appendChild(card);
    });
  } catch (error) {
    workoutList.innerHTML = '<p class="empty-state">Unable to load workouts.</p>';
    showToast(error.message);
  }
}

workoutForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    exerciseName: document.getElementById("exerciseName").value.trim(),
    sets: Number(document.getElementById("sets").value),
    reps: Number(document.getElementById("reps").value),
    weight: Number(document.getElementById("weight").value),
    date: document.getElementById("date").value,
  };

  try {
    const method = editWorkoutId ? "PUT" : "POST";
    const url = editWorkoutId ? `${API_URL}/${editWorkoutId}` : API_URL;

    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to save workout");
    }

    showToast(editWorkoutId ? "Workout updated" : "Workout added");
    resetForm();
    await loadWorkouts();
  } catch (error) {
    showToast(error.message);
  }
});

cancelEditBtn.addEventListener("click", resetForm);
refreshBtn.addEventListener("click", loadWorkouts);

loadWorkouts();
