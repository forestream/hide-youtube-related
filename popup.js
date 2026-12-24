const DEFAULTS = {
  enabled: true,
  hideRelated: true,
  thumbMode: "grayscale",
  stopComments: true,
  stopRelated: true,
  stopFeed: false,
};

const toggles = ["hideRelated", "stopComments", "stopRelated", "stopFeed"];
const radios = document.querySelectorAll('input[name="thumbMode"]');
const power = document.getElementById("power");
const options = document.getElementById("options");

// 전원 상태 표시: 꺼지면 나머지 설정은 흐리게 하고 조작할 수 없게 함 (저장된 값은 유지)
function showPower(on) {
  power.setAttribute("aria-pressed", String(on));
  power.title = on ? "확장 프로그램 끄기" : "확장 프로그램 켜기";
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
