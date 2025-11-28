function Rating({ ratingsAverage, ratingsQuantity }) {
  return `
    <span class="me-2">
      <i class="fa-solid fa-star" style="color: gold"></i>
    </span>
    <span class="text-dark fw-bold me-2">${ratingsAverage}</span>
    <span class="text-dark text-muted">(${ratingsQuantity} reviews)</span>
  `;
}

export default Rating;
