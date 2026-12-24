const DEFAULTS = {
  enabled: true, // 전원: 꺼지면 아래 기능이 모두 멈춤
  hideRelated: true,
  thumbMode: "grayscale", // off | grayscale | box | hide
  stopComments: true,
  stopRelated: true,
  stopFeed: false,
};

let settings = { ...DEFAULTS };

// 목록 끝의 '다음 불러오기' 감지 요소 (ytd-: 데스크톱 www, ytm-: 모바일 m.youtube.com)
const CONTINUATION = "ytd-continuation-item-renderer, ytm-continuation-item-renderer";

// 감지 요소가 어느 영역에 있는지. 답글 '더보기'는 원래 버튼 방식이라 건드리지 않음.
function areaOf(el) {
  if (el.closest("ytd-comment-replies-renderer, ytm-comment-replies-renderer")) return null;
  if (el.closest('ytd-comments, [section-identifier="comment-item-section"]')) return "stopComments";
  if (el.closest('#related, .related-items-container, [section-identifier="related-items"]')) return "stopRelated";
  if (el.closest("ytd-browse, ytd-search, ytm-browse, ytm-search")) return "stopFeed";
  return null;
}

function scan() {
  // 감지 요소 옆에 '더 보기' 버튼 달기
  for (const el of document.querySelectorAll(CONTINUATION)) {
    const area = areaOf(el);
    if (!area) continue;
    el.classList.add("hyr-scope");
    const prev = el.previousElementSibling;
    const hasBtn = prev && prev.classList.contains("hyr-more");
    const want = settings.enabled && settings[area] && !el.classList.contains("hyr-allow");
    if (want && !hasBtn) {
      const btn = document.createElement("button");
      btn.className = "hyr-more";
      btn.type = "button";
      btn.textContent = chrome.i18n.getMessage("loadMore");
      btn.addEventListener("click", () => {
        el.classList.add("hyr-allow"); // 이번 한 번만 불러오기 허용
        btn.remove();
      });
      el.before(btn);
    } else if (!want && hasBtn) {
      prev.remove();
    }
  }
  // 짝을 잃은 버튼 정리
  for (const btn of document.querySelectorAll(".hyr-more")) {
    const next = btn.nextElementSibling;
    if (!next || !next.matches(CONTINUATION)) btn.remove();
  }
}

let queued = false;
function queueScan() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    scan();
  });
}

function apply(s) {
  settings = s;
  const c = document.documentElement.classList;
  const on = !!s.enabled;
  c.toggle("hyr-hide-related", on && !!s.hideRelated);
  c.toggle("hyr-thumb-grayscale", on && s.thumbMode === "grayscale");
  c.toggle("hyr-thumb-box", on && s.thumbMode === "box");
  c.toggle("hyr-thumb-hide", on && s.thumbMode === "hide");
  c.toggle("hyr-stop-comments", on && !!s.stopComments);
  c.toggle("hyr-stop-related", on && !!s.stopRelated);
  c.toggle("hyr-stop-feed", on && !!s.stopFeed);
  queueScan();
}

chrome.storage.sync.get(DEFAULTS, apply);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;
  chrome.storage.sync.get(DEFAULTS, apply);
});

new MutationObserver(queueScan).observe(document.documentElement, {
  childList: true,
  subtree: true,
});
