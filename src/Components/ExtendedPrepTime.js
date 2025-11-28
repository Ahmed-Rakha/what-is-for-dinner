function ExtendedPrepTime() {
  return `
    <div
              class="main-extended-preparation-time d-flex align-items-center gap-3 mt-5"
            >
              <span><i class="fa-solid fa-triangle-exclamation"></i></span>
              <div>
                <h4 class="color-red-800 medium-p">
                  Extended Preparation Time
                </h4>
                <p class="color-red-600 small-p">
                  This recipe requires more than 45 minutes to prepare. Plan
                  accordingly!
                </p>
              </div>
            </div>
    
    `;
}

export default ExtendedPrepTime;
