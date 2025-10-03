// Initialize Quill editor
var quill = new Quill('#editor', {
  theme: 'snow',
  placeholder: 'Describe the role, responsibilities, and perks...',
  modules: {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],                // headings
      ['bold', 'italic', 'underline', 'strike'],       // text styles
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],    // lists
      [{ 'align': [] }],                               // alignment
      [{ 'color': [] }, { 'background': [] }],         // colors
      ['link', 'image'],                               // links & images
      ['clean']                                        // remove formatting
    ]
  }
});

// Handle form submit
document.getElementById("jobForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Push Quill content into hidden input
  document.getElementById("hiddenDescription").value = quill.root.innerHTML;

  // Collect form data
  const formData = new FormData(this);
  const jobData = {};
  formData.forEach((value, key) => jobData[key] = value);

  // Send to Telegram bot (via WebApp API)
  if (window.Telegram && window.Telegram.WebApp) {
    window.Telegram.WebApp.sendData(JSON.stringify(jobData));
  } else {
    alert("Form submitted! (Not in Telegram)");
    console.log(jobData);
  }
});

// Progress bar updater
const inputs = document.querySelectorAll("input, select, textarea");
const progress = document.getElementById("progress");

inputs.forEach(input => {
  input.addEventListener("input", () => {
    const filled = [...inputs].filter(i => i.value.trim() !== "").length;
    const percent = Math.min(100, (filled / inputs.length) * 100);
    progress.style.width = percent + "%";
  });
});
form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Collect form data
  const formData = new FormData(this);
  const jobData = {};
  formData.forEach((value, key) => jobData[key] = value);

  // Add description from Quill
  jobData["description"] = quill.root.innerHTML;

  // Fill Preview Content with icons
  previewDetails.innerHTML = `
    <h3><i class="fa-solid fa-briefcase"></i> ${jobData.job_title}</h3>
    <p><i class="fa-solid fa-list-check"></i> <strong>Job Type:</strong> ${jobData.job_type}</p>
    <p><i class="fa-solid fa-industry"></i> <strong>Job Sector:</strong> ${jobData.job_sector}</p>
    <p><i class="fa-solid fa-graduation-cap"></i> <strong>Education:</strong> ${jobData.education}</p>
    <p><i class="fa-solid fa-user-tie"></i> <strong>Experience:</strong> ${jobData.experience}</p>
    <p><i class="fa-solid fa-venus-mars"></i> <strong>Gender:</strong> ${jobData.gender}</p>
    <p><i class="fa-solid fa-lightbulb"></i> <strong>Skills:</strong> ${jobData.skills || "N/A"}</p>
    <p class="salary"><i class="fa-solid fa-dollar-sign"></i> ${jobData.salary} ${jobData.currency}</p>
    <p><i class="fa-solid fa-earth-africa"></i> <strong>Location:</strong> ${jobData.city}, ${jobData.country}</p>
    <hr>
    <h4><i class="fa-solid fa-file-alt"></i> Job Description</h4>
    <div>${jobData.description}</div>
  `;

  // Show modal
  modal.style.display = "block";

  // Confirm & Submit
  confirmSubmit.onclick = function() {
    if (window.Telegram && window.Telegram.WebApp) {
      window.Telegram.WebApp.sendData(JSON.stringify(jobData));
    } else {
      alert("Form submitted! (Not in Telegram)");
      console.log(jobData);
    }
    modal.style.display = "none";
  };
});
form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Collect form data
  const formData = new FormData(this);
  const jobData = {};
  formData.forEach((value, key) => jobData[key] = value);

  // Add description from Quill
  jobData["description"] = quill.root.innerHTML;

  // Fill Preview Content
  previewDetails.innerHTML = `
    <h3><i class="fa-solid fa-briefcase"></i> ${jobData.job_title}</h3>
    <p><i class="fa-solid fa-list-check"></i> <strong>Job Type:</strong> ${jobData.job_type}</p>
    <p><i class="fa-solid fa-industry"></i> <strong>Job Sector:</strong> ${jobData.job_sector}</p>
    <p><i class="fa-solid fa-graduation-cap"></i> <strong>Education:</strong> ${jobData.education}</p>
    <p><i class="fa-solid fa-user-tie"></i> <strong>Experience:</strong> ${jobData.experience}</p>
    <p><i class="fa-solid fa-venus-mars"></i> <strong>Gender:</strong> ${jobData.gender}</p>
    <p><i class="fa-solid fa-lightbulb"></i> <strong>Skills:</strong> ${jobData.skills || "N/A"}</p>
    <p class="salary"><i class="fa-solid fa-dollar-sign"></i> ${jobData.salary} ${jobData.currency}</p>
    <p><i class="fa-solid fa-earth-africa"></i> <strong>Location:</strong> ${jobData.city}, ${jobData.country}</p>
    <hr>
    <h4><i class="fa-solid fa-file-alt"></i> Job Description</h4>
    <div>${jobData.description}</div>
  `;

  // Show modal
  modal.style.display = "block";

  // Handle Edit
  document.getElementById("editJob").onclick = function() {
    modal.style.display = "none"; // Close modal and go back to form
  };

  // Handle Post
  document.getElementById("confirmSubmit").onclick = function() {
    if (window.Telegram && window.Telegram.WebApp) {
      window.Telegram.WebApp.sendData(JSON.stringify(jobData));
    } else {
      alert("Form submitted! (Not in Telegram)");
      console.log(jobData);
    }
    modal.style.display = "none";
  };
});
document.getElementById("editJob").onclick = function() {
  modal.style.display = "none"; // Close modal

  // Find the first required field that is empty
  const requiredFields = document.querySelectorAll("#jobForm [required]");
  for (let field of requiredFields) {
    if (!field.value.trim()) {
      field.scrollIntoView({ behavior: "smooth", block: "center" });
      field.focus();
      return;
    }
  }

  // If all required fields are filled, scroll to top of form
  document.getElementById("jobForm").scrollIntoView({ behavior: "smooth", block: "start" });
};
