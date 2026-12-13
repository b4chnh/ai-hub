const demo = document.querySelector("[data-demo]");
const tabList = demo.querySelector('[role="tablist"]');
const tabs = [...tabList.querySelectorAll('[role="tab"]')];

function selectTab(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}

tabList.addEventListener("click", (event) => {
  const selected = event.target.closest('[role="tab"]');
  if (selected) selectTab(selected);
});

tabList.addEventListener("keydown", (event) => {
  const current = tabs.indexOf(event.target);
  if (current === -1) return;

  let next;
  switch (event.key) {
    case "ArrowLeft":
      next = (current - 1 + tabs.length) % tabs.length;
      break;
    case "ArrowRight":
      next = (current + 1) % tabs.length;
      break;
    case "Home":
      next = 0;
      break;
    case "End":
      next = tabs.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  selectTab(tabs[next]);
  tabs[next].focus();
});

tabList.hidden = false;
