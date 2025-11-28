function Instructions(instructionsData) {
  let content = `
    <div class="main-content-instructions-container">
  `;

  for (let i = 0; i < instructionsData.length; i++) {
    content += `
      <div class="mb-4">
        <span>${i + 1}</span>
        <span>${instructionsData[i]}</span>
      </div>
    `;
  }

  content += `
    </div>
  `;

  return content;
}

export default Instructions;
