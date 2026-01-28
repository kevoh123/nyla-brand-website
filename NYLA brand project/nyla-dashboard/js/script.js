// LocalStorage based dummy login
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = e.target[0].value;
  const role = email.includes("admin") ? "admin" : "client";
  localStorage.setItem("userRole", role);
  window.location.href = role === "admin" ? "admin/admin-dashboard.html" : "client/client-dashboard.html";
});

// Admin: Add services
document.getElementById("addServiceForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("serviceTitle").value;
  const price = document.getElementById("servicePrice").value;
  const services = JSON.parse(localStorage.getItem("services") || "[]");
  services.push({ title, price });
  localStorage.setItem("services", JSON.stringify(services));
  loadServices();
});

function loadServices() {
  const services = JSON.parse(localStorage.getItem("services") || "[]");
  const serviceList = document.getElementById("serviceList");
  if (!serviceList) return;

  serviceList.innerHTML = "";
  services.forEach((s, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${s.title} - KES ${s.price}/hr <button onclick="deleteService(${index})">Delete</button>`;
    serviceList.appendChild(li);
  });
}

function deleteService(index) {
  const services = JSON.parse(localStorage.getItem("services") || "[]");
  services.splice(index, 1);
  localStorage.setItem("services", JSON.stringify(services));
  loadServices();
}

// Client: Load available services
function loadAvailableServices() {
  const services = JSON.parse(localStorage.getItem("services") || "[]");
  const serviceSelect = document.getElementById("serviceSelect");
  const availableList = document.getElementById("availableServices");

  if (serviceSelect) {
    serviceSelect.innerHTML = "";
    services.forEach(s => {
      const option = document.createElement("option");
      option.textContent = `${s.title} - KES ${s.price}/hr`;
      option.value = s.title;
      serviceSelect.appendChild(option);
    });
  }

  if (availableList) {
    availableList.innerHTML = "";
    services.forEach(s => {
      const li = document.createElement("li");
      li.innerHTML = `${s.title} - KES ${s.price}/hr`;
      availableList.appendChild(li);
    });
  }
}

// Client: Book a service
document.getElementById("bookingForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const service = document.getElementById("serviceSelect").value;
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;
  const location = document.getElementById("bookingLocation").value;

  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  bookings.push({ service, date, time, location });
  localStorage.setItem("bookings", JSON.stringify(bookings));
  loadClientBookings();
});

// Client: Load bookings
function loadClientBookings() {
  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");
  const clientBookings = document.getElementById("clientBookings");
  if (!clientBookings) return;

  clientBookings.innerHTML = "";
  bookings.forEach(b => {
    const li = document.createElement("li");
    li.textContent = `${b.service} on ${b.date} at ${b.time} in ${b.location}`;
    clientBookings.appendChild(li);
  });
}

// Logout
function logout() {
  localStorage.clear();
  window.location.href = "../login.html";
}

// Initial loads
window.onload = () => {
  loadServices();
  loadAvailableServices();
  loadClientBookings();
};
