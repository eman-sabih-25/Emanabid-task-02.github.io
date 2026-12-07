async function loadUsers() {
  document.getElementById("loading").style.display = "block";
  document.getElementById("cards").innerHTML = "";

  // 4 users ek saath fetch karna
  let response = await fetch("https://randomuser.me/api/?results=4");
  let data = await response.json();

  data.results.forEach(user => {
    document.getElementById("cards").innerHTML += `
      <div class="card">
        <img src="${user.picture.large}" alt="User">
        <h2>${user.name.first} ${user.name.last}</h2>
        <p>${user.email}</p>
        <p>City: ${user.location.city}</p>
      </div>
    `;
  });

  document.getElementById("loading").style.display = "none";
}

loadUsers();


// 1. ELEMENTS PAKARNA
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const msgInput = document.getElementById("message");
const charCount = document.getElementById("charCount");
const sendBtn = document.getElementById("sendBtn");

// 2. PEHLE SE SAVE KIYE HUYE MESSAGES KI COUNT DIKHANA
let saved = JSON.parse(localStorage.getItem("rugMessages")) || [];
document.getElementById("msgCount").textContent = saved.length;

// 3. LIVE CHARACTER COUNTER - Jaise jaise likho ge, count barhe ga
msgInput.addEventListener("input", () => {
  charCount.textContent = msgInput.value.length + " / 200";
  if (msgInput.value.length > 180) {
    charCount.style.color = "#e53935";
  } else {
    charCount.style.color = "#00897B";
  }
});

// 4. LIVE VALIDATION - Email type karte hi check hoga
emailInput.addEventListener("input", () => {
  if (emailInput.value.includes("@") && emailInput.value.includes(".")) {
    emailInput.classList.add("input-ok");
    emailInput.classList.remove("input-error");
    document.getElementById("emailError").textContent = "✓ Looks good!";
    document.getElementById("emailError").style.color = "#00897B";
  } else {
    emailInput.classList.add("input-error");
    document.getElementById("emailError").textContent = "Please enter a valid email";
    document.getElementById("emailError").style.color = "#e53935";
  }
});

// 5. FORM SUBMIT - FULL VALIDATION + POPUP + SAVE
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Page reload rokna
  let isValid = true;

  // Name check
  if (nameInput.value.trim().length < 3) {
    document.getElementById("nameError").textContent = "Name must be at least 3 letters";
    nameInput.classList.add("input-error");
    isValid = false;
  } else {
    document.getElementById("nameError").textContent = "";
    nameInput.classList.add("input-ok");
  }

  // Email check
  if (!emailInput.value.includes("@")) {
    document.getElementById("emailError").textContent = "Please enter a valid email";
    emailInput.classList.add("input-error");
    isValid = false;
  }

  // Message check
  if (msgInput.value.trim().length < 10) {
    document.getElementById("msgError").textContent = "Message must be at least 10 characters";
    msgInput.classList.add("input-error");
    isValid = false;
  } else {
    document.getElementById("msgError").textContent = "";
  }

  if (!isValid) return; // Agar galat hai to ruk jao

  // 6. LOADING BUTTON 
  sendBtn.textContent = "Sending... Please Wait...";
  sendBtn.disabled = true;

  setTimeout(() => {
    // 7. MESSAGE KO BROWSER ME SAVE KARNA
    let newMsg = {
      name: nameInput.value,
      email: emailInput.value,
      subject: document.getElementById("subject").value,
      message: msgInput.value,
      date: new Date().toLocaleString()
    };
    saved.push(newMsg);
    localStorage.setItem("rugMessages", JSON.stringify(saved));
    document.getElementById("msgCount").textContent = saved.length;

    // 8. POPUP DIKHANA - Name ke saath!
    document.getElementById("popupName").textContent = nameInput.value.split(" ")[0];
    document.getElementById("popup").classList.remove("popup-hidden");

    // Form reset
    form.reset();
    charCount.textContent = "0 / 200";
    sendBtn.textContent = "Send Message →";
    sendBtn.disabled = false;
    nameInput.classList.remove("input-ok");
    emailInput.classList.remove("input-ok");
  }, 1000);
});

// 9. POPUP BAND KARNA
function closePopup() {
  document.getElementById("popup").classList.add("popup-hidden");
}