document.addEventListener('DOMContentLoaded', function() {
    // Update range values display
    const rangeInputs = document.querySelectorAll('input[type="range"]');
    
    rangeInputs.forEach(input => {
        const valueSpan = document.getElementById(input.id + 'Value');
        
        // Set initial value
        if (valueSpan) {
            valueSpan.textContent = input.value;
        }
        
        // Update on change
        input.addEventListener('input', function() {
            if (valueSpan) {
                valueSpan.textContent = this.value;
            }
        });
    });
    
    // Form submission
    const form = document.getElementById('predictionForm');
    const predictBtn = form.querySelector('.predict-btn');
    const btnText = form.querySelector('.btn-text');
    const loadingSpinner = form.querySelector('.loading');
    const resultContainer = document.getElementById('predictionResult');
    
    if (form) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Show loading state
            btnText.textContent = 'Predicting...';
            loadingSpinner.classList.remove('hidden');
            predictBtn.disabled = true;
            
            try {
                // Get form data
                const formData = new FormData(form);
                
                // Send to server
                const response = await fetch('/predict', {
                    method: 'POST',
                    body: formData
                });
                
                if (response.ok) {
                    // Parse the response HTML
                    const html = await response.text();
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(html, 'text/html');
                    const newResult = doc.querySelector('.prediction-result');
                    
                    if (newResult) {
                        resultContainer.innerHTML = newResult.innerHTML;
                    }
                } else {
                    throw new Error('Server error');
                }
            } catch (error) {
                resultContainer.innerHTML = `
                    <p class="price" style="color: #dc3545;">
                        Error: ${error.message}
                    </p>
                `;
            } finally {
                // Reset button state
                btnText.textContent = 'Predict Price';
                loadingSpinner.classList.add('hidden');
                predictBtn.disabled = false;
            }
        });
    }
});