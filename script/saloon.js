const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    link.addEventListener("click", function () {
        // Remove active from all
        links.forEach(l => l.classList.remove("active"));

        // Add active to clicked
        this.classList.add("active");
    });
});



//popup login page:
const popup1 = document.getElementById("popup1");
const popup2 = document.getElementById("popup2");
const openMain = document.getElementById("openMain");
const nextPopup = document.getElementById("nextPopup");

// Open first popup
openMain.onclick = () => {
    popup1.style.display = "flex";
};

// Switch to second popup
nextPopup.onclick = () => {
    popup1.style.display = "none";   // hide first
    popup2.style.display = "flex";  // show second
};

// Optional: click outside closes all
window.onclick = (e) => {
    if (e.target === popup1 || e.target === popup2) {
        popup1.style.display = "none";
        popup2.style.display = "none";
    }
};





document.getElementById("box").addEventListener("click", function () {
    this.value = "+1 (555) 123-4567";
});



//click otp:
const inputs = document.querySelectorAll(".otp");

// When clicking first input box
document.getElementById("firstBox").addEventListener("click", function () {

    // Generate random 4 digit OTP
    let otp = Math.floor(1000 + Math.random() * 9000).toString();

    // Fill all boxes
    inputs.forEach((input, index) => {
        input.value = otp[index];
    });

});


//
