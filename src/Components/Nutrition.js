function Nutrition(nutritionData) {
  var iconsClassList = [
    "fa-solid fa-fire",
    "fa-solid fa-dumbbell",
    "fa-solid fa-wheat-awn",
    "fa-solid fa-droplet",
    "fa-solid fa-seedling",
    "fa-solid fa-cube",
  ];

  var content = `<div class="main-content-nutrition-container">
   <div class="row row-cols-2 g-3">
  `;
  console.log(nutritionData);
  var nutritionKeys = Object.keys(nutritionData);
  for (var i = 0; i < nutritionKeys.length; i++) {
    console.log(nutritionKeys[i]);
    console.log(nutritionData[nutritionKeys[i]]);
    content += `
      <div class="col">
          <div class="inner d-flex justify-content-between align-items-center p-4 rounded-4 bg-gray-50">
              <div>
                <span
                  class="main-content-nutrition-icon-container icon-${
                    i + 1
                  } me-2"
                  ><i class="${iconsClassList[i]}"></i
                ></span>
                <span class="color-gray-700 fw-medium text-capitalize"">${
                  nutritionKeys[i]
                }</span>
              </div>
              <p class="mb-0 fw-bold fs-5">${
                nutritionData[nutritionKeys[i]]
              }</p>
          </div>
      </div>
    `;
  }

  return content + "</div></div>";
}

export default Nutrition;
