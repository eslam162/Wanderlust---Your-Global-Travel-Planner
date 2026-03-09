const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll("[id$='-view']");

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const view = item.dataset.view;

    navItems.forEach((i) => i.classList.remove("active"));
    item.classList.add("active");

    showView(view);
  });
});

function showView(view) {
  views.forEach((v) => v.classList.add("hidden"));
  const el = document.getElementById(view + "-view");
  if (el) el.classList.remove("hidden");

  if (view === "weather") loadWeather();
  if (view === "holidays") loadHolidays();
  if (view === "events") loadEvents();
  if (view === "long-weekends") loadLongWeekends();
  if (view === "currency") loadCurrency();
  if (view === "sun-times") loadSunTimes();
  if (view === "my-plans") loadPlans();
}

async function loadWeather() {
  const container = document.getElementById("weather-content");
  container.innerHTML = "Loading...";

  const res = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.23&current_weather=true",
  );
  const data = await res.json();

  container.innerHTML = `
    <div class="card">
      <h3>Current Weather</h3>
      <p>Temperature: ${data.current_weather.temperature} °C</p>
      <p>Wind Speed: ${data.current_weather.windspeed} km/h</p>
    </div>
  `;
}

async function loadHolidays() {
  const container = document.getElementById("holidays-content");
  container.innerHTML = "Loading...";

  const year = new Date().getFullYear();
  const res = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${year}/US`,
  );
  const data = await res.json();

  container.innerHTML = data
    .slice(0, 10)
    .map(
      (h) => `
    <div class="card">
      <h4>${h.localName}</h4>
      <p>${h.date}</p>
    </div>
  `,
    )
    .join("");
}

async function loadEvents() {
  const container = document.getElementById("events-content");
  container.innerHTML = `
    <div class="card">
      <h3>Events</h3>
      <p>Connect TicketMaster API for real events.</p>
    </div>
  `;
}

async function loadLongWeekends() {
  const container = document.getElementById("lw-content");
  container.innerHTML = "Loading...";

  const year = new Date().getFullYear();
  const res = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/US/${year}`,
  );
  const data = await res.json();

  container.innerHTML = data
    .map(
      (w) => `
    <div class="card">
      <h4>${w.startDate}</h4>
      <p>End: ${w.endDate}</p>
      <p>Days: ${w.dayCount}</p>
    </div>
  `,
    )
    .join("");
}

async function loadCurrency() {
  const container = document.getElementById("currency-view");
  const res = await fetch("https://open.er-api.com/v6/latest/USD");
  const data = await res.json();

  Swal.fire({
    title: "USD Exchange",
    html: `1 USD = ${data.rates.EGP} EGP`,
  });
}

async function loadSunTimes() {
  const container = document.getElementById("sun-times-content");
  container.innerHTML = "Loading...";

  const res = await fetch(
    "https://api.sunrise-sunset.org/json?lat=30.0444&lng=31.2357&formatted=0",
  );
  const data = await res.json();

  const sunrise = new Date(data.results.sunrise).toLocaleTimeString();
  const sunset = new Date(data.results.sunset).toLocaleTimeString();

  container.innerHTML = `
    <div class="card">
      <h3>Sun Times</h3>
      <p>Sunrise: ${sunrise}</p>
      <p>Sunset: ${sunset}</p>
    </div>
  `;
}

function loadPlans() {
  const container = document.getElementById("plans-content");
  const plans = JSON.parse(localStorage.getItem("plans") || "[]");

  if (plans.length === 0) {
    container.innerHTML = "<p>No saved plans yet.</p>";
    return;
  }

  container.innerHTML = plans
    .map(
      (p) => `
    <div class="card">
      <h4>${p}</h4>
    </div>
  `,
    )
    .join("");
}
