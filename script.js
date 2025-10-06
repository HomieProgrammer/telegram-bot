console.log("Telegram WebApp object:", window.Telegram?.WebApp);

document.addEventListener("DOMContentLoaded", () => {

  // Initialize Quill editor
  const quill = new Quill('#editor', {
    theme: 'snow',
    placeholder: 'Describe the role, responsibilities, and perks...',
    modules: {
      toolbar: [
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        ['link']
      ]
    }
  });

  // Elements
  const jobForm = document.getElementById("jobForm");
  const hiddenDescription = document.getElementById("hiddenDescription");
  const progress = document.getElementById("progress");
  const formSection = document.getElementById("formSection");
  const previewSection = document.getElementById("previewSection");
  const previewBtn = document.getElementById("previewBtn");
  const previewContent = document.getElementById("previewContent");
  const editJob = document.getElementById("editJob");
  const confirmSubmit = document.getElementById("confirmSubmit");

  // Progress bar update
  const inputs = document.querySelectorAll("input, select, textarea");
  inputs.forEach(input => {
    input.addEventListener("input", () => {
      const filled = [...inputs].filter(i => i.value.trim() !== "").length;
      const percent = Math.min(100, (filled / inputs.length) * 100);
      progress.style.width = percent + "%";
    });
  });

  // 🟢 Show Preview Section
  previewBtn.addEventListener("click", () => {
    hiddenDescription.value = quill.root.innerHTML;

    const formData = new FormData(jobForm);
    const jobData = {};
    formData.forEach((value, key) => jobData[key] = value);

    // Fill preview
    previewContent.innerHTML = `
      <h3><i class="fa-solid fa-briefcase"></i> ${jobData.job_title}</h3>
      <p><i class="fa-solid fa-list-check"></i> <b>Type:</b> ${jobData.job_type}</p>
      <p><i class="fa-solid fa-industry"></i> <b>Sector:</b> ${jobData.job_sector}</p>
      <hr>
      <p><b>Education:</b> ${jobData.education}</p>
      <p><b>Experience:</b> ${jobData.experience}</p>
      <p><b>Gender:</b> ${jobData.gender}</p>
      <p><b>Skills:</b> ${jobData.skills || "N/A"}</p>
      <hr>
      <p><b>Salary:</b> ${jobData.salary} ${jobData.currency}</p>
      <p><b>Location:</b> ${jobData.city}, ${jobData.country}</p>
      <hr>
      <h4><i class="fa-solid fa-file-lines"></i> Job Description</h4>
      <div>${jobData.description}</div>
    `;

    // Show preview, hide form
    formSection.style.display = "none";
    previewSection.style.display = "block";
  });

  // 🟠 Edit Job → back to form
  editJob.addEventListener("click", () => {
    previewSection.style.display = "none";
    formSection.style.display = "block";
  });

  // 🟣 Confirm post — send to Telegram WebApp
confirmSubmit.addEventListener("click", () => {
  const formData = new FormData(jobForm);
  const jobData = {};
  formData.forEach((value, key) => jobData[key] = value);

  const tg = window.Telegram?.WebApp;
  console.log("🔹 Telegram WebApp object:", tg);

  if (tg) {
    tg.ready(); // ✅ must come before sendData

    console.log("✅ Sending job data to Telegram bot:", jobData);
    tg.sendData(JSON.stringify(jobData));

    // Optional: delay close to ensure data sends
    setTimeout(() => tg.close(), 500);
  } else {
    alert("⚠️ Telegram WebApp not active. Please open this form through the bot.");
  }
});
  // 🧩 Prevent form’s default submit
  jobForm.addEventListener("submit", e => {
    e.preventDefault();
    previewBtn.click(); // Show preview instead of posting
  });
});
