// Taxista Super App — iOS-style map-first UI

// Mode elements
const clientView = document.getElementById("clientView");
const driverView = document.getElementById("driverView");
const clientModeBtn = document.getElementById("clientModeBtn");
const driverModeBtn = document.getElementById("driverModeBtn");

// Language buttons
const langEN = document.getElementById("langEN");
const langES = document.getElementById("langES");

// Map taxi
const mapTaxi = document.getElementById("mapTaxi");
const heroEta = document.getElementById("heroEta");

// Quick action buttons
const qaCallBtn = document.getElementById("qaCallBtn");
const qaBookBtn = document.getElementById("qaBookBtn");
const qaChatBtn = document.getElementById("qaChatBtn");
const qaGameBtn = document.getElementById("qaGameBtn");

// Booking elements
const bookingPanel = document.getElementById("bookingPanel");
const clientNameInput = document.getElementById("clientName");
const clientPhoneInput = document.getElementById("clientPhone");
const pickupInput = document.getElementById("pickupInput");
const dropoffInput = document.getElementById("dropoffInput");
const rideTypeSelect = document.getElementById("rideType");
const rideDateInput = document.getElementById("rideDate");
const rideTimeInput = document.getElementById("rideTime");
const slotGrid = document.getElementById("slotGrid");
const slotButtons = Array.from(document.getElementsByClassName("slot-btn"));
const paymentMethodSelect = document.getElementById("paymentMethod");
const notesInput = document.getElementById("notesInput");
const confirmRideBtn = document.getElementById("confirmRideBtn");
const clientMessage = document.getElementById("clientMessage");

// Active ride elements
const activeRidePanel = document.getElementById("activeRidePanel");
const activeRoute = document.getElementById("activeRoute");
const activeStatusChip = document.getElementById("activeStatus");
const fareBaseEl = document.getElementById("fareBase");
const fareWaitingEl = document.getElementById("fareWaiting");
const fareTipEl = document.getElementById("fareTip");
const fareTotalEl = document.getElementById("fareTotal");
const waitingToggleBtn = document.getElementById("waitingToggleBtn");
const waitingTimerEl = document.getElementById("waitingTimer");
const completeRideBtn = document.getElementById("completeRideBtn");
const cancelRideBtn = document.getElementById("cancelRideBtn");
const tipButtons = Array.from(document.getElementsByClassName("tip-btn"));

// Chat
const chatPanel = document.getElementById("chatPanel");
const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");
const chatSendBtn = document.getElementById("chatSendBtn");

// Game
const gamePanel = document.getElementById("gamePanel");
const gameArea = document.getElementById("gameArea");
const gameTaxi = document.getElementById("gameTaxi");
const gameOb1 = document.getElementById("gameOb1");
const gameOb2 = document.getElementById("gameOb2");
const gameLeftBtn = document.getElementById("gameLeftBtn");
const gameRightBtn = document.getElementById("gameRightBtn");
const gameStartBtn = document.getElementById("gameStartBtn");
const gameScoreEl = document.getElementById("gameScore");
const gameStatusEl = document.getElementById("gameStatus");

// Driver view
const driverRidesList = document.getElementById("driverRidesList");
const driverMessage = document.getElementById("driverMessage");

// Modal for game suggestion
const gameSuggestModal = document.getElementById("gameSuggestModal");
const gameSuggestPlayBtn = document.getElementById("gameSuggestPlay");
const gameSuggestLaterBtn = document.getElementById("gameSuggestLater");

// Global state
let currentLang = "en";
let rides = [];
let activeRideId = null;

// Fare state
let baseFare = 0;
let waitingSeconds = 0;
let waitingTimerId = null;
let waitingRatePerMin = 0.5;
let tipAmount = 0;

// Game state
let taxiLane = 1; // 0,1,2
let ob1Lane = 0;
let ob2Lane = 2;
let ob1Y = -40;
let ob2Y = -120;
let gameLoopId = null;
let gameRunning = false;
let gameScore = 0;

// Map taxi animation
let mapTaxiDirection = 1;

// ----------------- LANGUAGE SYSTEM -----------------
const i18n = {
  en: {
    brandSub: "Private rides with a trusted driver",
    clientMode: "Client",
    driverMode: "Driver",
    heroTitle: "Need a ride right now or later?",
    heroSub:
      "Book instantly, schedule ahead, track your ride and talk to your driver like a walkie-talkie.",
    heroEtaLabel: "Typical ETA",
    qaBookTitle: "Book / schedule",
    qaBookSub: "Now or future slot",
    qaCallTitle: "Call driver",
    qaCallSub: "Tap to ring Taxista directly",
    qaChatTitle: "Walkie-talkie",
    qaChatSub: "Find each other fast",
    qaGameTitle: "Play in the ride",
    qaGameSub: "Taxi lane mini-game",

    bookTitle: "Book your ride",
    bookChip: "Now or scheduled · prepaid",
    fName: "Name",
    fPhone: "Phone",
    fPickup: "Pickup location",
    fDropoff: "Drop-off",
    fRideType: "Ride type",
    fRideNow: "Need it now",
    fRideScheduled: "Schedule ahead",
    fDate: "Date",
    fTime: "Time",
    slotTitle: "Suggested time slots",
    slotNote:
      "In a real system, your taken slots would show blocked and live-synced.",
    fPayWith: "Pay with",
    payStripe: "Card (Stripe)",
    payPaypal: "PayPal",
    fPrepayLabel: "Prepayment",
    pillSecure: "Secure your driver",
    pillNoCash: "No cash needed on pickup",
    fNotes: "Notes for your driver (optional)",

    policyTitle: "Cancellation policy",
    policyText:
      "You pay in advance to secure your ride. Full refund if you cancel 15+ minutes before a scheduled ride, or within 5 minutes for “need it now”. After that, a fair percentage may be kept because that time was reserved for you.",

    btnConfirmPay: "Confirm & simulate payment",

    activeTitle: "Active ride",
    statusPending: "Pending",
    fareBaseLabel: "Base fare",
    fareWaitLabel: "Waiting",
    fareTipLabel: "Tip",
    fareTotalLabel: "Estimated total",
    waitLabel: "Waiting meter",
    waitRate: "@ $0.50/min",
    btnStartWait: "Start waiting",
    tipLabel: "Tip your driver",
    tipNone: "No tip",
    btnCompleteRide: "Complete ride",
    btnCancelRide: "Cancel ride",

    chatTitle: "Walkie-talkie chat",
    chatChip: "Use it when you can’t find each other",
    chatSample1: "I’m outside by the main entrance in a dark sedan.",
    chatSample2: "I’m in the parking structure, level 3, wearing a red jacket.",
    chatSendBtn: "Send",
    chatHint:
      "In the real app this would be voice push-to-talk with presets, so the driver keeps hands mostly free.",

    gameTitle: "Taxi Lane Dodge",
    gameChip: "Simple mini-game while you ride",
    gameStartBtn: "Start",
    gameScoreLabel: "Score:",
    gameHint:
      "Use the arrow buttons or your keyboard arrows to dodge traffic.",

    driverTitle: "Driver dashboard",
    driverOnline: "Online & accepting rides",
    driverIntro:
      "See who prepaid, where they go, when they’re scheduled and what payment method they chose.",
    driverRidesTitle: "Today’s rides",
    driverRidesChip: "Synced from client requests (demo)",

    msgFillFields: "Please fill name, phone, pickup and drop-off.",
    msgNeedSchedule: "Please select date and time for a scheduled ride.",
    msgRideCreated:
      "Ride created and prepaid (demo). Your driver can now see this request.",
    msgRideCancelled:
      "Ride cancelled (demo). In a real system your refund/fee rules would apply.",
    msgRideCompleted:
      "Ride completed (demo). Total includes waiting time and tip.",
    driverNoRides:
      "No rides yet. When a client books a ride it will appear here.",
    gameReady: "Ready",
    gameDodging: "Dodging...",
    gameCrash: "Crash! Game over.",

    gameSuggestTitle: "Play while you ride?",
    gameSuggestText:
      "Your ride is active. Want to play a quick taxi game while we drive?",
    gameSuggestPlay: "Play now",
    gameSuggestLater: "Maybe later"
  },
  es: {
    brandSub: "Rides privados con un chofer de confianza",
    clientMode: "Cliente",
    driverMode: "Conductor",
    heroTitle: "¿Necesitas un ride ahora o más tarde?",
    heroSub:
      "Reserva al instante, deja tu ride programado, mira el avance y habla con tu chofer tipo radio.",
    heroEtaLabel: "Tiempo aprox.",
    qaBookTitle: "Reservar / programar",
    qaBookSub: "Ahora o con horario",
    qaCallTitle: "Llamar al chofer",
    qaCallSub: "Marca directo a Taxista",
    qaChatTitle: "Chat tipo radio",
    qaChatSub: "Ubíquense rápido",
    qaGameTitle: "Jugar en el ride",
    qaGameSub: "Mini-juego de carriles",

    bookTitle: "Reserva tu ride",
    bookChip: "Ahora o programado · pago adelantado",
    fName: "Nombre",
    fPhone: "Teléfono",
    fPickup: "Punto de partida",
    fDropoff: "Destino",
    fRideType: "Tipo de ride",
    fRideNow: "Lo necesito ahora",
    fRideScheduled: "Programar",
    fDate: "Fecha",
    fTime: "Hora",
    slotTitle: "Horarios sugeridos",
    slotNote:
      "En la app real, tus horarios ocupados aparecerían bloqueados y sincronizados en vivo.",
    fPayWith: "Pagar con",
    payStripe: "Tarjeta (Stripe)",
    payPaypal: "PayPal",
    fPrepayLabel: "Pago adelantado",
    pillSecure: "Asegura tu chofer",
    pillNoCash: "Sin efectivo al subir",
    fNotes: "Notas para el chofer (opcional)",

    policyTitle: "Política de cancelación",
    policyText:
      "Pagas por adelantado para asegurar tu ride. Reembolso completo si cancelas 15+ minutos antes de un ride programado o dentro de 5 minutos cuando es “lo necesito ahora”. Después de eso se puede retener un porcentaje justo porque ese tiempo ya estaba reservado para ti.",

    btnConfirmPay: "Confirmar y simular pago",

    activeTitle: "Ride activo",
    statusPending: "Pendiente",
    fareBaseLabel: "Tarifa base",
    fareWaitLabel: "Espera",
    fareTipLabel: "Propina",
    fareTotalLabel: "Total estimado",
    waitLabel: "Taxímetro de espera",
    waitRate: "@ $0.50/min",
    btnStartWait: "Iniciar espera",
    tipLabel: "Da propina al chofer",
    tipNone: "Sin propina",
    btnCompleteRide: "Finalizar ride",
    btnCancelRide: "Cancelar ride",

    chatTitle: "Chat tipo radio",
    chatChip: "Úsalo cuando no se encuentren",
    chatSample1: "Estoy afuera en la entrada principal en un sedán oscuro.",
    chatSample2: "Estoy en el estacionamiento, nivel 3, con chamarra roja.",
    chatSendBtn: "Enviar",
    chatHint:
      "En la app real sería voz tipo radio con mensajes rápidos, para que el chofer casi no use las manos.",

    gameTitle: "Taxi Lane Dodge",
    gameChip: "Mini-juego simple durante el ride",
    gameStartBtn: "Iniciar",
    gameScoreLabel: "Puntos:",
    gameHint:
      "Usa los botones de flecha o las flechas del teclado para esquivar carros.",

    driverTitle: "Panel del conductor",
    driverOnline: "En línea y aceptando rides",
    driverIntro:
      "Mira quién ya pagó, a dónde va, para cuándo está agendado y con qué método pagó.",
    driverRidesTitle: "Rides de hoy",
    driverRidesChip: "Se cargan desde las reservas del cliente (demo)",

    msgFillFields: "Llena nombre, teléfono, origen y destino.",
    msgNeedSchedule: "Elige fecha y hora para un ride programado.",
    msgRideCreated:
      "Ride creado y pagado (demo). El chofer ya puede verlo en su panel.",
    msgRideCancelled:
      "Ride cancelado (demo). En la app real aquí se aplicarían las reglas de reembolso.",
    msgRideCompleted:
      "Ride finalizado (demo). El total incluye tiempo de espera y propina.",
    driverNoRides:
      "Todavía no hay rides. Cuando un cliente reserve, aparecerá aquí.",
    gameReady: "Listo",
    gameDodging: "Esquivando...",
    gameCrash: "¡Choque! Juego terminado.",

    gameSuggestTitle: "¿Jugar mientras vas en el ride?",
    gameSuggestText:
      "Tu ride ya está activo. ¿Quieres jugar un mini-juego de taxi mientras llegamos?",
    gameSuggestPlay: "Jugar ahora",
    gameSuggestLater: "Después"
  }
};

function applyLanguage(lang) {
  currentLang = lang;
  const dict = i18n[lang] || i18n.en;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const value = dict[key];
    if (!value) return;
    if (key === "policyText") {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  // Update waiting button according to current state
  if (!waitingTimerId) {
    waitingToggleBtn.textContent = dict.btnStartWait;
  } else {
    waitingToggleBtn.textContent =
      lang === "es" ? "Detener espera" : "Stop waiting";
  }

  gameStatusEl.textContent = dict.gameReady;
}

// ----------------- MODE SWITCH -----------------
clientModeBtn.addEventListener("click", () => {
  clientModeBtn.classList.add("active");
  driverModeBtn.classList.remove("active");
  clientView.classList.add("active");
  driverView.classList.remove("active");
});

driverModeBtn.addEventListener("click", () => {
  driverModeBtn.classList.add("active");
  clientModeBtn.classList.remove("active");
  clientView.classList.remove("active");
  driverView.classList.add("active");
  renderDriverRides();
});

// ----------------- LANGUAGE BUTTONS -----------------
langEN.addEventListener("click", () => {
  langEN.classList.add("active");
  langES.classList.remove("active");
  applyLanguage("en");
});

langES.addEventListener("click", () => {
  langES.classList.add("active");
  langEN.classList.remove("active");
  applyLanguage("es");
});

// Helpers
function showAlertDemo() {
  alert(
    currentLang === "es"
      ? "En la app real aquí marcaría directo a tu chofer."
      : "In the real app this would dial your driver directly."
  );
}

function scrollToPanel(panel) {
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ----------------- QUICK ACTIONS -----------------
qaCallBtn.addEventListener("click", showAlertDemo);
qaBookBtn.addEventListener("click", () => scrollToPanel(bookingPanel));
qaChatBtn.addEventListener("click", () => {
  chatPanel.classList.remove("hidden");
  scrollToPanel(chatPanel);
});
qaGameBtn.addEventListener("click", () => {
  scrollToPanel(gamePanel);
});

// ----------------- BOOKING LOGIC -----------------
rideTypeSelect.addEventListener("change", () => {
  if (rideTypeSelect.value === "scheduled") {
    slotGrid.classList.remove("hidden");
  } else {
    slotGrid.classList.add("hidden");
  }
});

slotButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    slotButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const t = btn.getAttribute("data-time");
    rideTimeInput.value = t;
  });
});

function estimateBaseFare() {
  const base = 6;
  const km = 5;
  const perKm = 2.1;
  return Math.round((base + km * perKm) * 100) / 100;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function updateFareUI() {
  const waitingMinutes = waitingSeconds / 60;
  const waitingFare = Math.round(waitingMinutes * waitingRatePerMin * 100) / 100;
  const total = Math.round((baseFare + waitingFare + tipAmount) * 100) / 100;

  fareBaseEl.textContent = "$" + baseFare.toFixed(2);
  fareWaitingEl.textContent = "$" + waitingFare.toFixed(2);
  fareTipEl.textContent = "$" + tipAmount.toFixed(2);
  fareTotalEl.textContent = "$" + total.toFixed(2);
}

function startWaitingTimer() {
  if (waitingTimerId) return;
  waitingTimerId = setInterval(() => {
    waitingSeconds++;
    waitingTimerEl.textContent = formatTime(waitingSeconds);
    updateFareUI();
  }, 1000);
}

function stopWaitingTimer() {
  if (!waitingTimerId) return;
  clearInterval(waitingTimerId);
  waitingTimerId = null;
}

waitingToggleBtn.addEventListener("click", () => {
  const dict = i18n[currentLang];
  if (waitingTimerId) {
    stopWaitingTimer();
    waitingToggleBtn.textContent = dict.btnStartWait;
  } else {
    startWaitingTimer();
    waitingToggleBtn.textContent =
      currentLang === "es" ? "Detener espera" : "Stop waiting";
  }
});

tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tipButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    tipAmount = Number(btn.getAttribute("data-tip")) || 0;
    updateFareUI();
  });
});

confirmRideBtn.addEventListener("click", () => {
  const dict = i18n[currentLang];

  clientMessage.className = "message";

  const name = clientNameInput.value.trim();
  const phone = clientPhoneInput.value.trim();
  const pickup = pickupInput.value.trim();
  const dropoff = dropoffInput.value.trim();
  const rideType = rideTypeSelect.value;
  const dateVal = rideDateInput.value;
  const timeVal = rideTimeInput.value;
  const payMethod = paymentMethodSelect.value;
  const notes = notesInput.value.trim();

  if (!name || !phone || !pickup || !dropoff) {
    clientMessage.textContent = dict.msgFillFields;
    clientMessage.classList.add("error");
    return;
  }

  if (rideType === "scheduled" && (!dateVal || !timeVal)) {
    clientMessage.textContent = dict.msgNeedSchedule;
    clientMessage.classList.add("error");
    return;
  }

  // Reset fare & timers
  baseFare = estimateBaseFare();
  waitingSeconds = 0;
  tipAmount = 0;
  waitingTimerEl.textContent = "00:00";
  stopWaitingTimer();
  waitingToggleBtn.textContent = dict.btnStartWait;
  tipButtons.forEach((b) => b.classList.remove("active"));
  updateFareUI();

  // Create ride
  const id = "ride_" + Math.random().toString(36).slice(2, 8);
  const ride = {
    id,
    clientName: name,
    phone,
    pickup,
    dropoff,
    rideType,
    date: dateVal,
    time: timeVal,
    payMethod,
    notes,
    status: "pending",
    baseFare
  };

  rides.unshift(ride);
  activeRideId = id;

  // Update UI
  heroEta.textContent = rideType === "now" ? "7–10 min" : "On time";
  activeRidePanel.classList.remove("hidden");
  activeRoute.textContent = pickup + " → " + dropoff;
  activeStatusChip.textContent = dict.statusPending;
  activeStatusChip.classList.add("pending");

  clientMessage.textContent = dict.msgRideCreated;
  clientMessage.classList.add("success");

  pickupInput.value = "";
  dropoffInput.value = "";
  notesInput.value = "";
  slotButtons.forEach((b) => b.classList.remove("active"));

  chatPanel.classList.remove("hidden");

  renderDriverRides();
  scrollToPanel(activeRidePanel);

  // Show game suggestion modal
  showGameSuggestModal();
});

cancelRideBtn.addEventListener("click", () => {
  if (!activeRideId) return;
  const dict = i18n[currentLang];
  const ride = rides.find((r) => r.id === activeRideId);
  if (!ride) return;
  ride.status = "cancelled";

  activeStatusChip.textContent = dict.btnCancelRide;
  activeStatusChip.classList.remove("pending");
  activeStatusChip.classList.add("cancelled");
  activeStatusChip.style.borderColor = "#fecaca";
  activeStatusChip.style.backgroundColor = "#fef2f2";

  stopWaitingTimer();
  updateFareUI();

  clientMessage.textContent = dict.msgRideCancelled;
  clientMessage.className = "message success";

  renderDriverRides();
});

completeRideBtn.addEventListener("click", () => {
  if (!activeRideId) return;
  const dict = i18n[currentLang];
  const ride = rides.find((r) => r.id === activeRideId);
  if (!ride) return;
  ride.status = "completed";

  activeStatusChip.textContent = dict.btnCompleteRide;
  activeStatusChip.classList.remove("pending");
  activeStatusChip.classList.add("completed");
  activeStatusChip.style.borderColor = "#bbf7d0";
  activeStatusChip.style.backgroundColor = "#dcfce7";

  stopWaitingTimer();
  updateFareUI();

  clientMessage.textContent = dict.msgRideCompleted;
  clientMessage.className = "message success";

  renderDriverRides();
});

// ----------------- DRIVER RIDE LIST -----------------
function renderDriverRides() {
  driverRidesList.innerHTML = "";
  const dict = i18n[currentLang];

  if (!rides.length) {
    const p = document.createElement("p");
    p.className = "message";
    p.textContent = dict.driverNoRides;
    driverRidesList.appendChild(p);
    return;
  }

  rides.forEach((ride) => {
    const item = document.createElement("div");
    item.className = "ride-item";

    const topRow = document.createElement("div");
    topRow.className = "ride-row";

    const nameSpan = document.createElement("span");
    nameSpan.className = "ride-name";
    nameSpan.textContent = ride.clientName || "Client";

    const statusSpan = document.createElement("span");
    statusSpan.className = "ride-status";
    statusSpan.textContent = ride.status;
    statusSpan.classList.add(ride.status);

    topRow.appendChild(nameSpan);
    topRow.appendChild(statusSpan);

    const routeDiv = document.createElement("div");
    routeDiv.className = "ride-route";
    routeDiv.textContent = ride.pickup + " → " + ride.dropoff;

    const metaDiv = document.createElement("div");
    metaDiv.className = "ride-meta";
    const when =
      ride.rideType === "now"
        ? currentLang === "es"
          ? "Ahora"
          : "Now"
        : (currentLang === "es" ? "Programado" : "Scheduled") +
          " " +
          (ride.date || "") +
          " " +
          (ride.time || "");
    metaDiv.textContent =
      when +
      " · " +
      ride.payMethod.toUpperCase() +
      " · $" +
      ride.baseFare.toFixed(2);

    item.appendChild(topRow);
    item.appendChild(routeDiv);
    item.appendChild(metaDiv);
    driverRidesList.appendChild(item);
  });
}

// ----------------- CHAT -----------------
chatSendBtn.addEventListener("click", () => {
  const text = chatInput.value.trim();
  if (!text) return;
  const bubble = document.createElement("div");
  bubble.className = "chat-bubble client";
  bubble.textContent = text;
  chatBox.appendChild(bubble);
  chatInput.value = "";
  chatBox.scrollTop = chatBox.scrollHeight;
});

// ----------------- MINI GAME -----------------
function setTaxiLane(lane) {
  taxiLane = Math.max(0, Math.min(2, lane));
  const areaWidth = gameArea.clientWidth || 150;
  const laneWidth = areaWidth / 3;
  const x = laneWidth * (taxiLane + 0.5) - 13;
  gameTaxi.style.left = x + "px";
}

function randomLane() {
  return Math.floor(Math.random() * 3);
}

function resetObstacle(ob, which) {
  const lane = randomLane();
  const areaWidth = gameArea.clientWidth || 150;
  const laneWidth = areaWidth / 3;
  const x = laneWidth * (lane + 0.5) - 11;
  ob.style.left = x + "px";
  ob.style.top = (which === 1 ? -40 : -120) + "px";

  if (which === 1) ob1Lane = lane;
  if (which === 2) ob2Lane = lane;
}

function moveObstacles() {
  const areaHeight = gameArea.clientHeight || 160;

  ob1Y += 4;
  ob2Y += 4;

  if (ob1Y > areaHeight + 40) {
    ob1Y = -40;
    resetObstacle(gameOb1, 1);
    gameScore++;
  }
  if (ob2Y > areaHeight + 40) {
    ob2Y = -40;
    resetObstacle(gameOb2, 2);
    gameScore++;
  }

  gameOb1.style.top = ob1Y + "px";
  gameOb2.style.top = ob2Y + "px";
  gameScoreEl.textContent = String(gameScore);

  const taxiY = areaHeight - 20;
  const hitZoneTop = taxiY - 32;
  const hitZoneBottom = taxiY + 8;

  const dict = i18n[currentLang];

  const hitOb1 =
    ob1Y > hitZoneTop && ob1Y < hitZoneBottom && ob1Lane === taxiLane;
  const hitOb2 =
    ob2Y > hitZoneTop && ob2Y < hitZoneBottom && ob2Lane === taxiLane;

  if (hitOb1 || hitOb2) {
    endGame(dict.gameCrash);
  }
}

function gameLoop() {
  moveObstacles();
}

function startGame() {
  if (gameRunning) return;
  const dict = i18n[currentLang];
  gameRunning = true;
  gameScore = 0;
  gameScoreEl.textContent = "0";
  gameStatusEl.textContent = dict.gameDodging;

  ob1Y = -40;
  ob2Y = -120;
  resetObstacle(gameOb1, 1);
  resetObstacle(gameOb2, 2);
  setTaxiLane(1);

  gameLoopId = setInterval(gameLoop, 70);
}

function endGame(msg) {
  if (!gameRunning) return;
  gameRunning = false;
  clearInterval(gameLoopId);
  gameStatusEl.textContent = msg;
}

gameStartBtn.addEventListener("click", () => {
  startGame();
});

gameLeftBtn.addEventListener("click", () => {
  setTaxiLane(taxiLane - 1);
});

gameRightBtn.addEventListener("click", () => {
  setTaxiLane(taxiLane + 1);
});

document.addEventListener("keydown", (e) => {
  if (gamePanel.classList.contains("hidden")) return;
  if (e.key === "ArrowLeft") setTaxiLane(taxiLane - 1);
  if (e.key === "ArrowRight") setTaxiLane(taxiLane + 1);
});

// ----------------- GAME SUGGEST MODAL -----------------
function showGameSuggestModal() {
  gameSuggestModal.classList.remove("hidden");
}

gameSuggestPlayBtn.addEventListener("click", () => {
  gameSuggestModal.classList.add("hidden");
  scrollToPanel(gamePanel);
});

gameSuggestLaterBtn.addEventListener("click", () => {
  gameSuggestModal.classList.add("hidden");
});

// ----------------- MAP TAXI ANIMATION (simple loop) -----------------
function startMapAnimation() {
  setInterval(() => {
    if (!mapTaxi) return;
    const parent = mapTaxi.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const width = rect.width || 200;
    const currentLeft = parseFloat(mapTaxi.style.left || "55%");
    let newLeft = currentLeft + mapTaxiDirection * 1.2;
    if (newLeft > 75) {
      newLeft = 75;
      mapTaxiDirection = -1;
    } else if (newLeft < 25) {
      newLeft = 25;
      mapTaxiDirection = 1;
    }
    mapTaxi.style.left = newLeft + "%";
  }, 120);
}

// ----------------- INIT -----------------
(function init() {
  const today = new Date();
  const iso = today.toISOString().slice(0, 10);
  rideDateInput.value = iso;
  applyLanguage("en");
  setTimeout(() => setTaxiLane(1), 60);
  startMapAnimation();
})();