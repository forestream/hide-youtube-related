const DEFAULTS = {
  hideRelated: true,
  thumbMode: "grayscale",
  stopComments: true,
  stopRelated: true,
  stopFeed: false,
};

const toggles = ["hideRelated", "stopComments", "stopRelated", "stopFeed"];
const radios = document.querySelectorAll('input[name="thumbMode"]');

chrome.storage.sync.get(DEFAULTS, (s) => {
  for (const id of toggles) document.getElementById(id).checked = s[id];
  radios.forEach((r) => (r.checked = r.value === s.thumbMode));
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
