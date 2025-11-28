function Tips(tipsData) {
  var content = `<div class="main-content-tips-container">`;

  for (var i = 0; i < tipsData.length; i++) {
    content += `
      <div class="mb-4 bg-yellow-100 p-4 rounded-4">
        <span><i class="fa-solid fa-check"></i></span>
        <span>${tipsData[i]}</span>
      </div>
    `;
  }
  return content + "</div>";
}

export default Tips;
