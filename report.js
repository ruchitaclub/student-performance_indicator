// Function to get URL parameters
function getUrlParameter(name) {
  name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
  var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
  var results = regex.exec(window.location.search);
  return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Function to calculate percentage
function calculatePercentage(value, max) {
  return Math.round((value / max) * 100);
}

// Function to update progress bar
function updateProgressBar(elementId, percentage) {
  const progressBar = document.getElementById(elementId);
  progressBar.style.width = percentage + '%';
  
  // Set color based on percentage
  if (percentage >= 80) {
    progressBar.style.backgroundColor = '#28a745'; // Green
  } else if (percentage >= 60) {
    progressBar.style.backgroundColor = '#20c997'; // Teal
  } else if (percentage >= 50) {
    progressBar.style.backgroundColor = '#ffc107'; // Yellow
  } else {
    progressBar.style.backgroundColor = '#dc3545'; // Red
  }
}

// Function to populate report data
function populateReport() {
  // Get data from URL parameters
  const name = getUrlParameter('name') || 'Not provided';
  const roll = getUrlParameter('roll') || 'Not provided';
  const branch = getUrlParameter('branch') || 'Not provided';
  
  // Set student information
  document.getElementById('reportName').textContent = name;
  document.getElementById('reportRoll').textContent = roll;
  document.getElementById('reportBranch').textContent = branch;
  
  // Set current date
  const today = new Date();
  const date = today.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  document.getElementById('reportDate').textContent = date;
  
  // Get scores from URL parameters
  const apt1 = parseInt(getUrlParameter('apt1')) || 0;
  const apt2 = parseInt(getUrlParameter('apt2')) || 0;
  const apt3 = parseInt(getUrlParameter('apt3')) || 0;
  const tech1 = parseInt(getUrlParameter('tech1')) || 0;
  const tech2 = parseInt(getUrlParameter('tech2')) || 0;
  const tech3 = parseInt(getUrlParameter('tech3')) || 0;
  const soft1 = parseInt(getUrlParameter('soft1')) || 0;
  const soft2 = parseInt(getUrlParameter('soft2')) || 0;
  const soft3 = parseInt(getUrlParameter('soft3')) || 0;
  const soft4 = parseInt(getUrlParameter('soft4')) || 0;
  const gd1 = parseInt(getUrlParameter('gd1')) || 0;
  const gd2 = parseInt(getUrlParameter('gd2')) || 0;
  const gd3 = parseInt(getUrlParameter('gd3')) || 0;
  const pi1 = parseInt(getUrlParameter('pi1')) || 0;
  const pi2 = parseInt(getUrlParameter('pi2')) || 0;
  
  // Calculate totals
  const aptTotal = apt1 + apt2 + apt3;
  const techTotal = tech1 + tech2 + tech3;
  const softTotal = soft1 + soft2 + soft3 + soft4;
  const gdTotal = gd1 + gd2 + gd3;
  const piTotal = pi1 + pi2;
  const grandTotal = aptTotal + techTotal + softTotal + gdTotal + piTotal;
  
  // Update summary scores
  document.getElementById('aptitudeScore').textContent = `${aptTotal}/30`;
  document.getElementById('technicalScore').textContent = `${techTotal}/30`;
  document.getElementById('softSkillsScore').textContent = `${softTotal}/20`;
  document.getElementById('gdScore').textContent = `${gdTotal}/10`;
  document.getElementById('piScore').textContent = `${piTotal}/10`;
  document.getElementById('grandTotalScore').textContent = grandTotal;
  
  // Update progress bars
  updateProgressBar('aptitudeProgress', calculatePercentage(aptTotal, 30));
  updateProgressBar('technicalProgress', calculatePercentage(techTotal, 30));
  updateProgressBar('softSkillsProgress', calculatePercentage(softTotal, 20));
  updateProgressBar('gdProgress', calculatePercentage(gdTotal, 10));
  updateProgressBar('piProgress', calculatePercentage(piTotal, 10));
  
  // Update detailed breakdown
  document.getElementById('apt1Detail').textContent = apt1;
  document.getElementById('apt2Detail').textContent = apt2;
  document.getElementById('apt3Detail').textContent = apt3;
  document.getElementById('aptTotalDetail').textContent = aptTotal;
  document.getElementById('apt1Percent').textContent = calculatePercentage(apt1, 10) + '%';
  document.getElementById('apt2Percent').textContent = calculatePercentage(apt2, 10) + '%';
  document.getElementById('apt3Percent').textContent = calculatePercentage(apt3, 10) + '%';
  document.getElementById('aptPercentDetail').textContent = calculatePercentage(aptTotal, 30) + '%';
  updateProgressBar('apt1Progress', calculatePercentage(apt1, 10));
  updateProgressBar('apt2Progress', calculatePercentage(apt2, 10));
  updateProgressBar('apt3Progress', calculatePercentage(apt3, 10));
  
  document.getElementById('tech1Detail').textContent = tech1;
  document.getElementById('tech2Detail').textContent = tech2;
  document.getElementById('tech3Detail').textContent = tech3;
  document.getElementById('techTotalDetail').textContent = techTotal;
  document.getElementById('tech1Percent').textContent = calculatePercentage(tech1, 10) + '%';
  document.getElementById('tech2Percent').textContent = calculatePercentage(tech2, 10) + '%';
  document.getElementById('tech3Percent').textContent = calculatePercentage(tech3, 10) + '%';
  document.getElementById('techPercentDetail').textContent = calculatePercentage(techTotal, 30) + '%';
  updateProgressBar('tech1Progress', calculatePercentage(tech1, 10));
  updateProgressBar('tech2Progress', calculatePercentage(tech2, 10));
  updateProgressBar('tech3Progress', calculatePercentage(tech3, 10));
  
  document.getElementById('soft1Detail').textContent = soft1;
  document.getElementById('soft2Detail').textContent = soft2;
  document.getElementById('soft3Detail').textContent = soft3;
  document.getElementById('soft4Detail').textContent = soft4;
  document.getElementById('softTotalDetail').textContent = softTotal;
  document.getElementById('soft1Percent').textContent = calculatePercentage(soft1, 5) + '%';
  document.getElementById('soft2Percent').textContent = calculatePercentage(soft2, 5) + '%';
  document.getElementById('soft3Percent').textContent = calculatePercentage(soft3, 5) + '%';
  document.getElementById('soft4Percent').textContent = calculatePercentage(soft4, 5) + '%';
  document.getElementById('softPercentDetail').textContent = calculatePercentage(softTotal, 20) + '%';
  updateProgressBar('soft1Progress', calculatePercentage(soft1, 5));
  updateProgressBar('soft2Progress', calculatePercentage(soft2, 5));
  updateProgressBar('soft3Progress', calculatePercentage(soft3, 5));
  updateProgressBar('soft4Progress', calculatePercentage(soft4, 5));
  
  document.getElementById('gd1Detail').textContent = gd1;
  document.getElementById('gd2Detail').textContent = gd2;
  document.getElementById('gd3Detail').textContent = gd3;
  document.getElementById('gdTotalDetail').textContent = gdTotal;
  document.getElementById('gd1Percent').textContent = calculatePercentage(gd1, 4) + '%';
  document.getElementById('gd2Percent').textContent = calculatePercentage(gd2, 3) + '%';
  document.getElementById('gd3Percent').textContent = calculatePercentage(gd3, 3) + '%';
  document.getElementById('gdPercentDetail').textContent = calculatePercentage(gdTotal, 10) + '%';
  updateProgressBar('gd1Progress', calculatePercentage(gd1, 4));
  updateProgressBar('gd2Progress', calculatePercentage(gd2, 3));
  updateProgressBar('gd3Progress', calculatePercentage(gd3, 3));
  
  document.getElementById('pi1Detail').textContent = pi1;
  document.getElementById('pi2Detail').textContent = pi2;
  document.getElementById('piTotalDetail').textContent = piTotal;
  document.getElementById('pi1Percent').textContent = calculatePercentage(pi1, 5) + '%';
  document.getElementById('pi2Percent').textContent = calculatePercentage(pi2, 5) + '%';
  document.getElementById('piPercentDetail').textContent = calculatePercentage(piTotal, 10) + '%';
  updateProgressBar('pi1Progress', calculatePercentage(pi1, 5));
  updateProgressBar('pi2Progress', calculatePercentage(pi2, 5));
  
  // Determine readiness level
  let readinessLevel, readinessClass;
  if (grandTotal >= 85) {
    readinessLevel = "Excellent";
    readinessClass = "excellent";
  } else if (grandTotal >= 70) {
    readinessLevel = "Good";
    readinessClass = "good";
  } else if (grandTotal >= 50) {
    readinessLevel = "Average";
    readinessClass = "average";
  } else {
    readinessLevel = "Needs Improvement";
    readinessClass = "needs-improvement";
  }
  
  // Update readiness indicator
  const readinessElement = document.getElementById('readinessIndicator');
  readinessElement.textContent = readinessLevel;
  readinessElement.className = 'readiness-value ' + readinessClass;
  
  // Get feedback from URL parameters
  const strengths = getUrlParameter('strengths') || 'No feedback provided';
  const improvements = getUrlParameter('improvements') || 'No feedback provided';
  const actionPlan = getUrlParameter('actionPlan') || 'No feedback provided';
  
  // Update feedback section
  document.getElementById('strengthsReport').textContent = strengths;
  document.getElementById('improvementsReport').textContent = improvements;
  document.getElementById('actionPlanReport').textContent = actionPlan;
}

// Initialize report when page loads
document.addEventListener('DOMContentLoaded', function() {
  populateReport();
});