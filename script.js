// Initialize Quill editor
var quill = new Quill('#editor', {
  theme: 'snow',
  placeholder: 'Describe the role, responsibilities, and perks...',
  modules: {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],        
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],     
      ['link']                                          
    ]
  }
});

// Capture job form
const jobForm = document.getElementById("jobForm");
const hiddenDescription = document.getElementById("hiddenDescription");

// Sections
const formSection = document.getElementById("formSection");
const previewSection = document.getElementById("previewSection");
const previewContent = document.getElementById("previewContent");

// Buttons
const previewBtn = document.getElementById("previewBtn");
const editBtn = document.getElementById("editJob");
const confirmBtn = document.getElementById("confirmSubmit");

// Progress bar
const inputs = document.querySelectorAll("input, select, textarea");
const progress = document.getElementById("progress");

// Update progress bar
inputs.forEach(input => {
  input.addEventListener("input", () => {
    const filled = [...inputs].filter(i => i.value.trim() !== "").length;
    const percent = Math.min(100, (filled / inputs.length) * 100);
    progress.style.width = percent + "%";
  });
});

// Show Preview
previewBtn.addEventListener("click", function () {
  hiddenDescription.value = quill.root.innerHTML;

  const formData = new FormData(jobForm);
  let jobData = {};
  formData.forEach((value, key) => jobData[key] = value);

  // Fill preview content
  previewContent.innerHTML = `
    <h3><i class="fa-solid fa-briefcase"></i> ${jobData.job_title}</h3>
    <p><i class="fa-solid fa-list-check"></i> <b>Type:</b> ${jobData.job_type}</p>
    <p><i class="fa-solid fa-industry"></i> <b>Sector:</b> ${jobData.job_sector}</p>
    
    <h4><i class="fa-solid fa-graduation-cap"></i> Requirements</h4>
    <p><i class="fa-solid fa-book"></i> Education: ${jobData.education}</p>
    <p><i class="fa-solid fa-user-tie"></i> Experience: ${jobData.experience}</p>
    <p><i class="fa-solid fa-venus-mars"></i> Gender: ${jobData.gender}</p>
    <p><i class="fa-solid fa-lightbulb"></i> Skills: ${jobData.skills || 'N/A'}</p>

    <h4><i class="fa-solid fa-dollar-sign"></i> Compensation & Location</h4>
    <p><i class="fa-solid fa-money-bill"></i> Salary: ${jobData.salary} ${jobData.currency}</p>
    <p><i class="fa-solid fa-earth-africa"></i> ${jobData.country}, ${jobData.city}</p>

    <h4><i class="fa-solid fa-file-lines"></i> Description</h4>
    <div>${jobData.description}</div>
  `;

  formSection.style.display = "none";
  previewSection.style.display = "block";
});

// Edit button → back to form
editBtn.addEventListener("click", function () {
  previewSection.style.display = "none";
  formSection.style.display = "block";
});

// Confirm Post → send data
confirmBtn.addEventListener("click", function () {
  const formData = new FormData(jobForm);
  let jobData = {};
  formData.forEach((value, key) => jobData[key] = value);

  if (window.Telegram && window.Telegram.WebApp) {
    window.Telegram.WebApp.sendData(JSON.stringify(jobData));
  } else {
    alert("Job would be posted! (Not in Telegram WebApp)");
    console.log(jobData);
  }
});

// Prevent default form submit (only used if Post button clicked directly)
jobForm.addEventListener("submit", function (e) {
  e.preventDefault();
  previewBtn.click(); // Instead of posting directly, open preview first
});
