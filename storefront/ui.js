const find = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const scrollHeader = () =>
  document.body.classList.toggle("scrolled", scrollY > 30);
scrollHeader();
addEventListener("scroll", scrollHeader, { passive: true });
all("a")
  .filter((a) => a.pathname === location.pathname && !a.search && !a.hash)
  .forEach((a) => a.setAttribute("aria-current", "page"));
all("[data-open]").forEach(
  (btn) =>
    (btn.onclick = () => {
      const dialog = document.getElementById(btn.dataset.open);
      btn.closest("dialog")?.close();
      dialog.showModal();
      dialog.querySelector("input:not([type=hidden])")?.focus();
    }),
);
all("dialog").forEach((d) => {
  d.querySelector("[data-close]").onclick = () => d.close();
  d.onclick = (e) => {
    if (
      e.target === d &&
      !d.contains(
        document.elementFromPoint(e.clientX, e.clientY)?.parentElement,
      )
    ) {
      const r = d.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY > r.bottom ||
        e.clientY < r.top
      )
        d.close();
    }
  };
});
let index = 0;
const slides = all(".slide");
all("[data-campaign]").forEach(
  (btn) =>
    (btn.onclick = () => {
      index =
        (index + Number(btn.dataset.campaign) + slides.length) % slides.length;
      slides.forEach((el, i) => (el.inert = i !== index));

      find("#index").textContent = String(index + 1).padStart(2, "0");
      find("progress").value = index + 1;
    }),
);
all("[data-fragrance]").forEach(
  (btn) =>
    (btn.onclick = () => {
      const rail = find(".rail"),
        step = rail.children[1].offsetLeft - rail.children[0].offsetLeft,
        dir = Number(btn.dataset.fragrance);
      if (dir > 0 && rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2)
        rail.scrollTo(0, 0);
      else if (dir < 0 && rail.scrollLeft <= 0)
        rail.scrollTo(rail.scrollWidth, 0);
      else rail.scrollBy(step * dir, 0);
    }),
);
const track = find(".track");
function showPhoto(i) {
  track.scrollTo(track.clientWidth * i, 0);
}
all("[data-photo]").forEach(
  (b) => (b.onclick = () => showPhoto(+b.dataset.photo)),
);
if (track)
  track.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      showPhoto(
        Math.round(track.scrollLeft / track.clientWidth) +
          (e.key === "ArrowLeft" ? -1 : 1),
      );
    }
  };
all("[data-zoom]").forEach(
  (b) =>
    (b.onclick = () => {
      const zoom = find("#zoom"),
        scale = find("[data-scale]"),
        photo = b.querySelector("img").cloneNode();
      photo.removeAttribute("srcset");
      scale.replaceChildren(photo);
      scale.classList.remove("large");
      scale.onclick = () => scale.classList.toggle("large");
      zoom.showModal();
    }),
);
all("[data-request]").forEach(
  (form) =>
    (form.onsubmit = async (e) => {
      e.preventDefault();
      const out = form.querySelector("output"),
        button = form.querySelector("button");
      button.disabled = true;
      out.textContent = "Saving…";
      try {
        const res = await fetch("/api/inbox", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...Object.fromEntries(new FormData(form)),
            subject: form.dataset.request,
          }),
        });
        if (res.status === 409) {
          out.textContent = "A request for this address is already saved.";
          return;
        }
        if (!res.ok || !(await res.json()).success) throw Error();
        form.reset();
        out.textContent =
          "Request saved locally for review. No email was sent.";
      } catch {
        out.textContent =
          "Could not save your request. Check the fields and try again.";
      } finally {
        button.disabled = false;
      }
    }),
);

const narrow = window.matchMedia("(max-width:760px)");
function footerGroups() {
  all("footer details").forEach((group) => {
    group.open = !narrow.matches;
    group.querySelector("summary").tabIndex = narrow.matches ? 0 : -1;
  });
}
footerGroups();
narrow.addEventListener("change", footerGroups);
if (track) {
  const thumbs = all("[data-photo]");
  const mark = () =>
    thumbs.forEach((button, i) =>
      button.setAttribute(
        "aria-pressed",
        String(i === Math.round(track.scrollLeft / track.clientWidth)),
      ),
    );
  track.addEventListener("scroll", mark, { passive: true });
  mark();
}
if ("IntersectionObserver" in window) {
  const observer = new window.IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          observer.unobserve(entry.target);
        }
    },
    { rootMargin: "0px 0px 40px" },
  );
  all("main>section:not(:first-child)")
    .filter(
      (section) => section.getBoundingClientRect().top > window.innerHeight,
    )
    .forEach((section) => observer.observe(section));
  const purchase = find(".purchase");
  if (purchase) {
    const sticky = document.createElement("button");
    sticky.className = "sticky-action";
    sticky.textContent =
      purchase.querySelector("a")?.textContent || "View purchase options";
    sticky.hidden = true;
    sticky.onclick = () => {
      const enquiry = purchase.querySelector("a");
      if (enquiry) {
        enquiry.click();
        return;
      }
      purchase.scrollIntoView({ block: "center" });
      purchase.querySelector("a,button,select")?.focus({ preventScroll: true });
    };
    document.body.append(sticky);
    const visibility = new window.IntersectionObserver(([entry]) => {
      sticky.hidden = entry.boundingClientRect.bottom > 0;
    });
    visibility.observe(purchase);
  }
}

// Keep saved fragrances compatible with the original Signature site.
function favorites() {
  try {
    const saved = JSON.parse(window.localStorage.getItem("signature") || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}
function syncFavorites() {
  const saved = favorites();
  let count = 0;
  all("[data-save]").forEach((button) =>
    button.setAttribute("aria-pressed", String(saved.has(button.dataset.save))),
  );
  all("[data-saved]").forEach((row) => {
    row.hidden = !saved.has(row.dataset.saved);
    if (!row.hidden) count++;
  });
  find("#favorites .empty").hidden = count > 0;
  find("[data-open=favorites]").classList.toggle("has-items", count > 0);
}
all("[data-save]").forEach(
  (button) =>
    (button.onclick = () => {
      const saved = favorites(),
        slug = button.dataset.save;
      if (saved.has(slug)) saved.delete(slug);
      else saved.add(slug);
      const drawer = find("#favorites");
      try {
        window.localStorage.setItem("signature", JSON.stringify([...saved]));
        syncFavorites();
        drawer.querySelector("output").textContent = "";
        if (drawer.open) drawer.querySelector(".close").focus();
      } catch {
        if (!drawer.open) drawer.showModal();
        drawer.querySelector("output").textContent =
          "Allow browser storage to save fragrances.";
      }
    }),
);
syncFavorites();
addEventListener("storage", syncFavorites);
const hero = find(".hero");
if (hero) {
  let start;
  hero.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches[0];
    },
    { passive: true },
  );
  hero.addEventListener(
    "touchend",
    (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX,
        dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > Math.max(50, Math.abs(dy)))
        find('[data-campaign="' + (dx < 0 ? 1 : -1) + '"]').click();
      start = null;
    },
    { passive: true },
  );
}
