// ===== HERO CTA BUTTON =====
const heroBtn = document.querySelector(".hero .btn-primary");
heroBtn.addEventListener("click", () => {
  alert("Free trial coming soon. Thanks for your interest in TeamFlow!");
});

// ===== NAV GET STARTED BUTTON =====
const navBtn = document.querySelector("nav .btn-primary");
navBtn.addEventListener("click", () => {
  document
    .querySelector(".hero")
    .scrollIntoView({ behavior: "smooth" });
});

// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = this.querySelector("input[type='text']").value.trim();
  const email = this.querySelector("input[type='email']").value.trim();
  const message = this.querySelector("textarea").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before submitting.");
    return;
  }

  if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    return;
  }

  alert("Thank you! Your message has been sent successfully.");
  this.reset();
});
