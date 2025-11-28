function RecipeMeta({ prepTime, cookTime, servings }) {
  return `
    <div class="text-dark text-center">
      <span>
        <i class="fa-solid fa-clock-rotate-left color-orange-600"></i>
      </span>
      <p class="mb-0">Prep Time</p>
      <p class="mb-0">${prepTime}</p>
    </div>

    <div class="text-dark text-center">
      <span>
        <i class="fa-solid fa-fire-burner color-red-500"></i>
      </span>
      <p class="mb-0">Cook Time</p>
      <p class="mb-0">${cookTime}</p>
    </div>

    <div class="text-dark text-center">
      <span>
        <i class="fa-solid fa-users color-indigo-600"></i>
      </span>
      <p class="mb-0">Servings</p>
      <p class="mb-0">${servings}</p>
    </div>
  `;
}

export default RecipeMeta;
