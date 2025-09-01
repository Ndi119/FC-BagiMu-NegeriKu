const players = [
  {no: 1, name: "Aril.Jr", position: "Kiper", img:"foto"},
  {no: 2, name: "Seteven.K.W", position: "Bek Kanan", img:""},
  {no: 3, name: "Richon Hidayat", position: "Bek Tengah", img:""},
  {no: 4, name: "Sergio", position: "Bek Kiri", img:""},
  {no: 5, name: "Gabriel.G", position: "Gelandang Bertahan", img:""},
  {no: 6, name: "Dwika", position: "Gelandang Tengah", img:""},
  {no: 7, name: "Rendy", position: "Gelandang Serang", img:""},
  {no: 8, name: "Adli", position: "Sayap Kanan", img:""},
  {no: 9, name: "Stevanus.A", position: "Penyerang", img:""},
  {no: 10, name: "Yendra.K.K", position: "Sayap Kiri", img:""},
  {no: 11, name: "Pascalis.M", position: "Penyerang Tengah", img:""}
];

const coaches = [
  {no: 99, name: "Coach Bangkit", position: "Kepala Pelatih", img:""},
  {no: 98, name: "Coach Bambang", position: "Asisten Pelatih", img:""}
];

function createCard(person, isCoach = false) {
  const card = document.createElement("article");
  card.classList.add("player-card");
  card.setAttribute("tabindex", "0");

  const borderDiv = document.createElement("div");
  borderDiv.classList.add("player-border");
  if (isCoach) {
    borderDiv.classList.add(`coach-${person.no}`);
  } else {
    borderDiv.classList.add(`player-${person.no}`);
  }
  card.appendChild(borderDiv);

  const img = document.createElement("img");
  img.src = person.img;
  img.alt = `${person.name} - ${person.position}`;
  card.appendChild(img);

  const name = document.createElement("h3");
  name.textContent = person.name;
  card.appendChild(name);

  const position = document.createElement("p");
  position.textContent = person.position;
  card.appendChild(position);

  const number = document.createElement("p");
  number.textContent = `Nomor: ${person.no}`;
  card.appendChild(number);

  return card;
}

const playersGrid = document.getElementById("playersGrid");
if (playersGrid) {
  players.forEach(p => {
    const card = createCard(p);
    playersGrid.appendChild(card);
  });
}

const coachGrid = document.getElementById("coachGrid");
if (coachGrid) {
  coaches.forEach(c => {
    const card = createCard(c, true);
    coachGrid.appendChild(card);
  });
}

const logoutBtn = document.getElementById("logoutBtn");
if(logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    alert("Anda telah logout.");
    window.location.href = "login.html";
  });
}

// Toggle lihat/sembunyi password
const togglePassword = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  togglePassword.textContent = type === "password" ? "👁" : "🙈";
});

// Validasi login sederhana
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  const validUser = "ismael.wahyudi49@smk.belajar.id";
  const validPass = "Wahyudi494!";

  if(user === validUser && pass === validPass) {
    alert("Login berhasil!");
    window.location.href = "index.html"; 
  } else {
    alert("Username atau password salah!");
  }
});

