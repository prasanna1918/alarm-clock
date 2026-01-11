const currentTime = document.querySelector("h1");
const content = document.querySelector(".content");
const selectMenu = document.querySelectorAll("select");
const setAlarmBtn = document.querySelector("button");

let alarmTime = "";
let isAlarmSet = false;
const ringtone = new Audio("ringtone.mp3");

/* =====================
   LIVE CLOCK
===================== */
setInterval(() => {
  let date = new Date();
  let h = date.getHours();
  let m = date.getMinutes();
  let s = date.getSeconds();
  let ampm = "AM";

  if (h >= 12) {
    ampm = "PM";
    h = h > 12 ? h - 12 : h;
  }

  h = h === 0 ? 0 : h;

  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  currentTime.innerText = `${h}:${m}:${s} ${ampm}`;

  if (alarmTime === `${h}:${m}:${s} ${ampm}`) {
    ringtone.play();
    ringtone.loop = true;
  }
}, 1000);

/* =====================
   DROPDOWNS
===================== */

// Hours (00–12)
for (let i = 0; i <= 12; i++) {
  let hour = i < 10 ? "0" + i : i;
  selectMenu[0].insertAdjacentHTML(
    "beforeend",
    `<option value="${hour}">${hour}</option>`
  );
}

// Minutes (00–59)
for (let i = 0; i < 60; i++) {
  let minute = i < 10 ? "0" + i : i;
  selectMenu[1].insertAdjacentHTML(
    "beforeend",
    `<option value="${minute}">${minute}</option>`
  );
}

// Seconds (00–59)
for (let i = 0; i < 60; i++) {
  let second = i < 10 ? "0" + i : i;
  selectMenu[2].insertAdjacentHTML(
    "beforeend",
    `<option value="${second}">${second}</option>`
  );
}

// AM / PM
["AM", "PM"].forEach(period => {
  selectMenu[3].insertAdjacentHTML(
    "beforeend",
    `<option value="${period}">${period}</option>`
  );
});

/* =====================
   SET / CLEAR ALARM
===================== */
setAlarmBtn.addEventListener("click", () => {
  if (isAlarmSet) {
    alarmTime = "";
    ringtone.pause();
    content.classList.remove("disable");
    setAlarmBtn.innerText = "Set Alarm";
    isAlarmSet = false;
    return;
  }

  if (
    selectMenu[0].value === "" ||
    selectMenu[1].value === "" ||
    selectMenu[2].value === "" ||
    selectMenu[3].value === ""
  ) {
    alert("Please select a valid time!");
    return;
  }

  alarmTime = `${selectMenu[0].value}:${selectMenu[1].value}:${selectMenu[2].value} ${selectMenu[3].value}`;
  isAlarmSet = true;
  content.classList.add("disable");
  setAlarmBtn.innerText = "Clear Alarm";
});

