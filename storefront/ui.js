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
      document.body.classList.toggle("dark", index === 1);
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
