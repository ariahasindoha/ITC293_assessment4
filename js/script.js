// Shows a welcome message when the newsletter signup page loads.
function showWelcome() {
    alert("Welcome to Doha Tech Corporation/Ltd. - Newsletter Signup");
}

// Opens the newsletter form page in a new browser tab or window.
function openNewsletter() {
    window.open("newsletter.html", "_blank");
}

// Validates the newsletter signup form before submitting.
function validateForm() {
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();

    if (firstName === "" || lastName === "") {
        alert("Please enter both your first name and last name before submitting.");
        return false;
    }

    alert("Thank you. Your newsletter signup form is ready to submit.");
    return true;
}
