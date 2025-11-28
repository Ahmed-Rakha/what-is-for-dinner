function Ingredients(ingredientsData) {
  var content =
    '<div class="main-content-ingredients-container p-4 rounded-4">';

  for (var i = 0; i < ingredientsData.length; i++) {
    content += `
      <div class="mb-4">
        <span>${i + 1}</span>
        <span>${ingredientsData[i]}</span>
      </div>
    `;
  }

  content += "</div>";
  return content;
}

export default Ingredients;
