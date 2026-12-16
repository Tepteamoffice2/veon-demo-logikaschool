// Age selection shared by the hero scale, the course map, the trial form; plus small page helpers.
// Without JS: hero segments are anchors to the age groups, every group is listed, the form works as plain fields.

type Age = "7-8" | "9-11" | "12-14" | "14-17";
const LABEL: Record<Age, string> = { "7-8": "7–8", "9-11": "9–11", "12-14": "12–14", "14-17": "14–17" };
const SPAN: Record<Age, [number, number]> = { "7-8": [0, 2], "9-11": [2, 3], "12-14": [5, 3], "14-17": [8, 4] };

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const tracks = document.querySelectorAll<HTMLElement>("[data-age-track]");
const courses = document.querySelector<HTMLElement>("[data-courses]");
const band = document.querySelector<HTMLElement>("[data-band]");
const cta = document.querySelector<HTMLAnchorElement>("[data-age-cta]");
const nowLine = document.querySelector<HTMLElement>("[data-scale-now]");
const ageField = document.querySelector<HTMLSelectElement>("#trial-age");
const dirFields = document.querySelectorAll<HTMLInputElement>("input[name='direction']");
let current: Age | null = null;

function info(age: Age): string {
  const seg = document.querySelector<HTMLElement>(`.seg[data-age="${age}"] .seg__info`);
  return seg ? `${LABEL[age]} років: ${seg.textContent ?? ""}` : "";
}

function select(age: Age) {
  const first = current === null;
  current = age;
  const [s, w] = SPAN[age];
  tracks.forEach((t) => {
    t.classList.toggle("no-slide", first || reduce.matches);
    t.style.setProperty("--ind-s", String(s));
    t.style.setProperty("--ind-w", String(w));
    t.dataset.selected = age;
    t.querySelectorAll<HTMLElement>("[data-age]").forEach((el) => {
      const on = el.dataset.age === age;
      if (el.tagName === "BUTTON") el.setAttribute("aria-pressed", String(on));
      else if (on) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
  });
  if (band) {
    band.classList.toggle("no-slide", first || reduce.matches);
    band.style.setProperty("--ind-s", String(s));
    band.style.setProperty("--ind-w", String(w));
  }
  if (courses) {
    courses.dataset.selected = age;
    courses.querySelectorAll<HTMLElement>("[data-group]").forEach((g) => g.classList.toggle("is-on", g.dataset.group === age));
  }
  if (cta) cta.textContent = `Безкоштовний урок для ${LABEL[age]} років`;
  if (nowLine) nowLine.textContent = info(age);
  if (ageField) ageField.value = age;
}

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
}

// Hero segments: select, then go to the course map (anchors keep working without JS).
document.querySelectorAll<HTMLAnchorElement>("#hero .seg[data-age]").forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    select(a.dataset.age as Age);
    history.replaceState(null, "", "#courses");
    scrollToId("courses");
  });
});

// Course switch buttons
document.querySelectorAll<HTMLButtonElement>("#courses button[data-age]").forEach((b) => {
  b.addEventListener("click", () => select(b.dataset.age as Age));
});

// Course group CTA: carry the age into the form (done by select) and the IT direction.
cta?.addEventListener("click", () => setDirection("it"));
document.querySelectorAll<HTMLAnchorElement>("[data-direction]").forEach((a) => {
  a.addEventListener("click", () => setDirection(a.dataset.direction ?? ""));
});
function setDirection(v: string) {
  dirFields.forEach((f) => { f.checked = f.value === v; });
}

// The trial form never sends anything: the online request comes with the full site.
document.querySelectorAll<HTMLFormElement>("form[data-no-send]").forEach((f) => {
  f.addEventListener("submit", (e) => e.preventDefault());
});

// Mobile menu: close after choosing a section or pressing Escape.
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

// City index: filter on the client, nothing is sent anywhere.
const cityInput = document.querySelector<HTMLInputElement>("#city-search");
const cityBox = document.querySelector<HTMLElement>("[data-cities]");
const cityResult = document.querySelector<HTMLElement>("[data-city-result]");
const cityToggle = document.querySelector<HTMLButtonElement>("[data-city-toggle]");
if (cityInput && cityBox && cityResult) {
  const items = Array.from(cityBox.querySelectorAll<HTMLLIElement>("li"));
  const norm = (s: string) => s.toLocaleLowerCase("uk").replace(/[’'`ʼ]/g, "'").replace(/\s+/g, " ").trim();
  const names = items.map((li) => norm(li.textContent ?? ""));
  cityBox.classList.add("is-collapsed");
  const run = () => {
    const q = norm(cityInput.value);
    let shown = 0;
    let exact: string | null = null;
    items.forEach((li, i) => {
      const hit = !q || names[i].startsWith(q) || names[i].includes(` ${q}`) || names[i].includes(`-${q}`);
      li.hidden = !hit;
      if (hit) shown++;
      if (q && names[i] === q) exact = li.textContent;
    });
    cityBox.classList.toggle("is-filtering", q.length > 0);
    if (!q) cityResult.textContent = "";
    else if (exact) cityResult.textContent = `У місті ${exact} є школа Logika. Адресу найближчої підкаже менеджер.`;
    else if (shown > 0) cityResult.textContent = `Знайдено міст: ${shown}. Адресу школи підкаже менеджер.`;
    else cityResult.textContent = "У списку такого міста немає. Навчайтеся онлайн з будь-якого міста і країни.";
  };
  cityInput.addEventListener("input", run);
  cityToggle?.addEventListener("click", () => {
    const open = cityBox.classList.toggle("is-open");
    cityToggle.setAttribute("aria-expanded", String(open));
    cityToggle.textContent = open ? "Сховати список міст" : "Показати всі міста";
  });
}
