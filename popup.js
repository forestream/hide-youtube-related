const DEFAULTS = {
  enabled: true,
  hideRelated: true,
  thumbMode: "grayscale",
  stopComments: true,
  stopRelated: true,
  stopFeed: false,
};

const t = (key) => chrome.i18n.getMessage(key);
document.documentElement.lang = chrome.i18n.getUILanguage();
document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nLabel)));

// 데스크톱 모양은 그대로 두고 Android에서만 모바일 스타일 적용
chrome.runtime.getPlatformInfo((info) => {
  document.documentElement.classList.toggle("android", info.os === "android");
});

const toggles = ["hideRelated", "stopComments", "stopRelated", "stopFeed"];
const radios = document.querySelectorAll('input[name="thumbMode"]');
const power = document.getElementById("power");
const options = document.getElementById("options");

// 전원 상태 표시: 꺼지면 나머지 설정은 흐리게 하고 조작할 수 없게 함 (저장된 값은 유지)
function showPower(on) {
  power.setAttribute("aria-pressed", String(on));
  power.title = t(on ? "powerOff" : "powerOn");
  options.disabled = !on;
}

chrome.storage.sync.get(DEFAULTS, (s) => {
  for (const id of toggles) document.getElementById(id).checked = s[id];
  radios.forEach((r) => (r.checked = r.value === s.thumbMode));
  showPower(s.enabled);
});

power.addEventListener("click", () => {
  const on = power.getAttribute("aria-pressed") !== "true";
  showPower(on);
  chrome.storage.sync.set({ enabled: on });
});

for (const id of toggles) {
  const el = document.getElementById(id);
  el.addEventListener("change", () => chrome.storage.sync.set({ [id]: el.checked }));
}

radios.forEach((r) =>
  r.addEventListener("change", () => {
    if (r.checked) chrome.storage.sync.set({ thumbMode: r.value });
  })
);
