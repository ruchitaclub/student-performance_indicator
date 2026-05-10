// Current step tracking
let currentStep = 1;

// Function to calculate section totals
function calculateSectionTotal(inputs, maxTotal) {
  let total = 0;
  inputs.forEach(input => {
    const value = parseInt(input.value) || 0;
    const max = parseInt(input.max) || 0;
    // Ensure value doesn't exceed max
    if (value > max) {
      input.value = max;
      total += max;
    } else {
      total += value;
    }
  });
  return Math.min(total, maxTotal);
}

// Function to update section total display
function updateSectionTotal(totalElementId, total, maxTotal) {
  document.getElementById(totalElementId).textContent = `${total}/${maxTotal}`;
}

// Function to determine readiness level
function getReadinessLevel(total) {
  if (total >= 85) return { level: "Excellent", class: "excellent" };
  if (total >= 70) return { level: "Good", class: "good" };
  if (total >= 50) return { level: "Average", class: "average" };
  return { level: "Needs Improvement", class: "needs-improvement" };
}

// Function to navigate to next step
function nextStep(step) {
  // Validate current step before proceeding
  if (step === 1) {
    const name = document.getElementById('name').value;
    const roll = document.getElementById('roll').value;
    const branch = document.getElementById('branch').value;
    
    if (!name || !roll || !branch) {
      alert('Please fill in all student information fields.');
      return;
    }
  }
  
  // Hide current step
  document.getElementById(`step${step}`).classList.remove('active');
  
  // Show next step
  currentStep = step + 1;
  document.getElementById(`step${currentStep}`).classList.add('active');
  
  // Update progress bar
  updateProgress();
  
  // Update step indicators
  updateStepIndicators();
}

// Function to navigate to previous step
function prevStep(step) {
  // Hide current step
  document.getElementById(`step${step}`).classList.remove('active');
  
  // Show previous step
  currentStep = step - 1;
  document.getElementById(`step${currentStep}`).classList.add('active');
  
  // Update progress bar
  updateProgress();
  
  // Update step indicators
  updateStepIndicators();
}

// Function to update progress bar
function updateProgress() {
  const progressFill = document.getElementById('progressFill');
  const percentage = (currentStep - 1) * 33.33;
  progressFill.style.width = `${percentage}%`;
}

// Function to update step indicators
function updateStepIndicators() {
  // Remove active class from all steps
  document.querySelectorAll('.step').forEach(step => {
    step.classList.remove('active', 'completed');
  });
  
  // Add active class to current step
  document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');
  
  // Add completed class to previous steps
  for (let i = 1; i < currentStep; i++) {
    document.querySelector(`.step[data-step="${i}"]`).classList.add('completed');
  }
}

// Main calculation function
function calculateAndProceed() {
  // Add animation to button
  const button = document.querySelector('.calculate-btn');
  const originalText = button.textContent;
  button.textContent = 'Calculating...';
  button.disabled = true;
  
  // Simulate processing delay for better UX
  setTimeout(() => {
    // Calculate section totals
    const aptTotal = calculateSectionTotal(
      [document.getElementById("apt1"), document.getElementById("apt2"), document.getElementById("apt3")],
      30
    );
    updateSectionTotal("aptTotal", aptTotal, 30);

    const techTotal = calculateSectionTotal(
      [document.getElementById("tech1"), document.getElementById("tech2"), document.getElementById("tech3")],
      30
    );
    updateSectionTotal("techTotal", techTotal, 30);

    const softTotal = calculateSectionTotal(
      [document.getElementById("soft1"), document.getElementById("soft2"), 
       document.getElementById("soft3"), document.getElementById("soft4")],
      20
    );
    updateSectionTotal("softTotal", softTotal, 20);

    const gdTotal = calculateSectionTotal(
      [document.getElementById("gd1"), document.getElementById("gd2"), document.getElementById("gd3")],
      10
    );
    updateSectionTotal("gdTotal", gdTotal, 10);

    const piTotal = calculateSectionTotal(
      [document.getElementById("pi1"), document.getElementById("pi2")],
      10
    );
    updateSectionTotal("piTotal", piTotal, 10);

    // Calculate grand total
    const grandTotal = aptTotal + techTotal + softTotal + gdTotal + piTotal;
    
    // Update results display
    document.getElementById("aptResultDisplay").textContent = `${aptTotal}/30`;
    document.getElementById("techResultDisplay").textContent = `${techTotal}/30`;
    document.getElementById("softResultDisplay").textContent = `${softTotal}/20`;
    document.getElementById("gdResultDisplay").textContent = `${gdTotal}/10`;
    document.getElementById("piResultDisplay").textContent = `${piTotal}/10`;
    document.getElementById("grandTotalDisplay").textContent = grandTotal;
    
    // Determine readiness level
    const readiness = getReadinessLevel(grandTotal);
    const readinessElement = document.getElementById("readinessDisplay");
    readinessElement.textContent = readiness.level;
    readinessElement.className = 'readiness-value ' + readiness.class;

    // Proceed to results step
    nextStep(2);
    
    // Reset button
    button.textContent = originalText;
    button.disabled = false;
  }, 800);
}

// Function to generate report
function generateReport() {
  // Get student information
  const name = document.getElementById('name').value || 'Not provided';
  const roll = document.getElementById('roll').value || 'Not provided';
  const branch = document.getElementById('branch').value || 'Not provided';
  
  // Get scores
  const apt1 = document.getElementById('apt1').value;
  const apt2 = document.getElementById('apt2').value;
  const apt3 = document.getElementById('apt3').value;
  const tech1 = document.getElementById('tech1').value;
  const tech2 = document.getElementById('tech2').value;
  const tech3 = document.getElementById('tech3').value;
  const soft1 = document.getElementById('soft1').value;
  const soft2 = document.getElementById('soft2').value;
  const soft3 = document.getElementById('soft3').value;
  const soft4 = document.getElementById('soft4').value;
  const gd1 = document.getElementById('gd1').value;
  const gd2 = document.getElementById('gd2').value;
  const gd3 = document.getElementById('gd3').value;
  const pi1 = document.getElementById('pi1').value;
  const pi2 = document.getElementById('pi2').value;
  
  // Get feedback
  const strengths = document.getElementById('strengths').value || 'No feedback provided';
  const improvements = document.getElementById('improvements').value || 'No feedback provided';
  const actionPlan = document.getElementById('actionPlan').value || 'No feedback provided';
  
  // Build URL with parameters
  const reportUrl = `report.html?name=${encodeURIComponent(name)}&roll=${encodeURIComponent(roll)}&branch=${encodeURIComponent(branch)}&apt1=${apt1}&apt2=${apt2}&apt3=${apt3}&tech1=${tech1}&tech2=${tech2}&tech3=${tech3}&soft1=${soft1}&soft2=${soft2}&soft3=${soft3}&soft4=${soft4}&gd1=${gd1}&gd2=${gd2}&gd3=${gd3}&pi1=${pi1}&pi2=${pi2}&strengths=${encodeURIComponent(strengths)}&improvements=${encodeURIComponent(improvements)}&actionPlan=${encodeURIComponent(actionPlan)}`;
  
  // Open report in new window/tab
  window.open(reportUrl, '_blank');
}

// Add event listeners for real-time validation
document.addEventListener("DOMContentLoaded", function() {
  // Get all input fields
  const inputs = document.querySelectorAll("input[type='number']");
  
  // Add event listeners to each input
  inputs.forEach(input => {
    // Validation on change
    input.addEventListener("change", function() {
      validateInput(this);
    });
    
    // Real-time validation on keyup
    input.addEventListener("keyup", function() {
      const value = parseInt(this.value) || 0;
      const max = parseInt(this.max) || 0;
      
      if (value > max) {
        this.style.borderColor = "#e74c3c";
        this.style.boxShadow = "0 0 0 3px rgba(231, 76, 60, 0.2)";
      } else {
        this.style.borderColor = "#3498db";
        this.style.boxShadow = "0 0 0 3px rgba(52, 152, 219, 0.2)";
      }
    });
    
    // Add focus effect
    input.addEventListener("focus", function() {
      this.parentElement.parentElement.style.transform = "scale(1.02)";
      this.parentElement.parentElement.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
    });
    
    // Remove focus effect
    input.addEventListener("blur", function() {
      this.parentElement.parentElement.style.transform = "scale(1)";
      this.parentElement.parentElement.style.boxShadow = "0 2px 5px rgba(0, 0, 0, 0.05)";
    });
  });
  
  // Add animation to evaluation sections on hover
  const sections = document.querySelectorAll(".evaluation-section");
  sections.forEach(section => {
    section.addEventListener("mouseenter", function() {
      this.style.transform = "translateY(-5px)";
      this.style.boxShadow = "0 8px 25px rgba(0, 0, 0, 0.15)";
    });
    
    section.addEventListener("mouseleave", function() {
      this.style.transform = "translateY(0)";
      this.style.boxShadow = "0 3px 10px rgba(0, 0, 0, 0.08)";
    });
  });
});

// Function to validate input values
function validateInput(input) {
  const value = parseInt(input.value) || 0;
  const min = parseInt(input.min) || 0;
  const max = parseInt(input.max) || 0;
  
  if (value < min) {
    input.value = min;
  } else if (value > max) {
    input.value = max;
  }
}

// Add ripple effect to calculate button
document.querySelector('.calculate-btn').addEventListener('click', function(e) {
  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  
  const rect = this.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;
  
  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  
  this.appendChild(ripple);
  
  setTimeout(() => {
    ripple.remove();
  }, 600);
});