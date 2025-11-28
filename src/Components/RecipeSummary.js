import ExtendedPrepTime from "./ExtendedPrepTime.js";

function RecipeSummary({ name, description, difficulty, category, totalTime }) {
  return `
    <div class="mb-3">
      <span class="custom-badge bg-green-100 color-green-600">${difficulty}</span>
      <span class="custom-badge bg-indigo-100 color-indigo-600">${category}</span>
    </div>

    <div class="d-flex align-items-center justify-content-between">
      <h2 class="text-capitalize text-lg-dark">${name}</h2>
      <div class="main-right-side-icons-container">
        <span><i class="fa-solid fa-bookmark"></i></span>
        <span><i class="fa-solid fa-share-nodes"></i></span>
      </div>
    </div>

    <p class="color-gray-700 large-p">${description}</p>

    ${totalTime > 45 ? ExtendedPrepTime() : ""}
  `;
}

export default RecipeSummary;
