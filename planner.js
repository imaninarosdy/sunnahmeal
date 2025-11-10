document.addEventListener("DOMContentLoaded", () => {
  loadPlans();

  const modal = document.createElement("div");
  modal.id = "editModal";
  modal.innerHTML = `
    <div class="modal-content">
      <h3>Edit Recipe Day</h3>
      <input type="text" id="editInput" placeholder="Enter day">
      <div class="modal-buttons">
        <button id="saveBtn">Save</button>
        <button id="cancelBtn">Cancel</button>
      </div>
    </div>
  `;
  modal.classList.add("modal");
  document.body.appendChild(modal);

  const input = document.getElementById("editInput");
  const saveBtn = document.getElementById("saveBtn");
  const cancelBtn = document.getElementById("cancelBtn");

  let currentIndex = null;

  saveBtn.onclick = () => {
    if (currentIndex !== null) {
      const plans = JSON.parse(localStorage.getItem("mealPlans") || "[]");
      plans[currentIndex].recipeTitle = input.value;
      localStorage.setItem("mealPlans", JSON.stringify(plans));
      modal.style.display = "none";
      loadPlans();
      alert("Recipe updated successfully!");
    }
  };

  cancelBtn.onclick = () => {
    modal.style.display = "none";
  };

  window.editMeal = (index) => {
    currentIndex = index;
    const plans = JSON.parse(localStorage.getItem("mealPlans") || "[]");
    input.value = plans[index].recipeTitle;
    modal.style.display = "block";
  };
});

// -------------------
// Load Plans Function
// -------------------
function loadPlans() {
  const mealList = document.getElementById("mealList");
  const plans = JSON.parse(localStorage.getItem("mealPlans") || "[]");
  mealList.innerHTML = "";

  if (plans.length === 0) {
    mealList.innerHTML = "<p>No recipes added yet.</p>";
    return;
  }

  plans.forEach((plan, index) => {
    const li = document.createElement("li");
    li.classList.add("meal-item");
    li.innerHTML = `
      <img src="${plan.image}" alt="${plan.recipeTitle}" class="meal-thumb">
      <div class="meal-info">
        <h3>${plan.recipeTitle}</h3>
        <p><b>Used:</b> ${plan.used.join(", ")}</p>
        <p><b>Missing:</b> ${plan.missed.join(", ")}</p>
      </div>
      <div class="meal-buttons">
        <button class="edit-btn" onclick="editMeal(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteMeal(${index})">Remove</button>
      </div>
    `;
    mealList.appendChild(li);
  });
}

function deleteMeal(index) {
  const plans = JSON.parse(localStorage.getItem("mealPlans") || "[]");
  plans.splice(index, 1);
  localStorage.setItem("mealPlans", JSON.stringify(plans));
  alert("Recipe removed!");
  loadPlans();
}