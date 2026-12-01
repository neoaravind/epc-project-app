
/* =========================
   BUILD FLOW LANDING PAGE
========================= */

console.log("BuildFlow landing page loaded");


/* =========================
   DEMO REQUEST MODAL
========================= */

const demoModal = document.getElementById("demoModal");

const closeModalButton = document.getElementById("closeModal");

const demoForm = document.getElementById("demoForm");


/* Open the modal */

function openDemoModal() {

    demoModal.classList.add("active");

    demoModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    // Focus the name field
    document.getElementById("leadName").focus();

}


/* Close the modal */

function closeDemoModal() {

    demoModal.classList.remove("active");

    demoModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

}


/* Connect all Request Demo buttons */

const demoButtons = document.querySelectorAll(".demo-trigger");

demoButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        openDemoModal();

    });

});


/* Close using the X button */

closeModalButton.addEventListener("click", function() {

    closeDemoModal();

});


/* Close by clicking outside the form */

demoModal.addEventListener("click", function(event) {

    if (event.target === demoModal) {

        closeDemoModal();

    }

});


/* Close using Escape key */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && demoModal.classList.contains("active")) {

        closeDemoModal();

    }

});


/* =========================
   FORM SUBMISSION
========================= */

// The form submits directly to FormSubmit.
// FormSubmit sends the lead to your email address.
// No email credentials are stored in this JavaScript file.

demoForm.addEventListener("submit", function(event) {

    const email = document.getElementById("leadEmail").value.trim();

    const mobile = document.getElementById("leadMobile").value.trim();

    if (!email || !mobile) {

        event.preventDefault();

        alert("Please enter your email address and mobile number.");

        return;

    }

    // The browser will now submit the form to FormSubmit.

});


/* =========================
   NAVIGATION
========================= */

// Close the modal if the user navigates to a section.

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        closeDemoModal();

    });

});
