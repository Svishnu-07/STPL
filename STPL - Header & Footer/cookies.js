const popup = document.getElementById("cookie-popup");
const acceptBtn = document.getElementById("accept");
const rejectBtn = document.getElementById("reject");

// Close popup on Accept / Reject
acceptBtn.addEventListener("click", () => {
  popup.style.display = "none";
  localStorage.setItem("cookies", "accepted");
});

rejectBtn.addEventListener("click", () => {
  popup.style.display = "none";
  localStorage.setItem("cookies", "rejected");
});

// Close when clicking outside the box
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

// Show popup only if not set before
window.onload = () => {
  if (!localStorage.getItem("cookies")) {
    popup.style.display = "flex";
  } else {
    popup.style.display = "none";
  }
};
