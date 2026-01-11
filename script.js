// -------------------------------------------------
// NEWSLETTER SUBSCRIBE
// -------------------------------------------------
function handleSubscribe(event) {
  event.preventDefault();
  const email = event.target.querySelector('input[type="email"]').value;
  alert(
    `Thank you for subscribing with ${email}! We'll keep you updated with our latest services and designs.`
  );
  event.target.reset();
}

// -------------------------------------------------
// SMOOTH SCROLL FOR NAV LINKS
// -------------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// -------------------------------------------------
// SCROLL TO TOP BUTTON
// -------------------------------------------------
const scrollToTopBtn = document.getElementById("scrollToTopBtn");
if (scrollToTopBtn) {
  window.addEventListener("scroll", () => {
    scrollToTopBtn.style.display = window.pageYOffset > 200 ? "flex" : "none";
  });

  scrollToTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// -------------------------------------------------
// INLINE HEADER LOGO SVG (KEEPING ORIGINAL ANIMATION)
// -------------------------------------------------
async function inlineImgSvg(imgEl) {
  if (!imgEl || imgEl.tagName !== "IMG") return null;
  const src = imgEl.getAttribute("src");
  if (!src) return null;

  try {
    const res = await fetch(src);
    const text = await res.text();
    const svgDoc = new DOMParser().parseFromString(text, "image/svg+xml");
    const svg = svgDoc.querySelector("svg");
    if (!svg) return null;

    if (imgEl.className) svg.setAttribute("class", imgEl.className);
    if (imgEl.id) svg.setAttribute("id", imgEl.id);

    imgEl.replaceWith(svg);
    return svg;
  } catch (err) {
    console.warn("inlineImgSvg failed:", err);
    return null;
  }
}

// -------------------------------------------------
// NEW HERO SVG ANIMATION — DRAW + PECK EFFECT
// -------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // ---- HEADER LOGO ANIMATION (KEEP THIS) ----
  const headerImg = document.querySelector(".logo-svg");
  if (headerImg) {
    inlineImgSvg(headerImg)
      .then((headerSvg) => {
        if (headerSvg && typeof gsap !== "undefined") {
          gsap.to(headerSvg, {
            y: -3,
            rotation: 1,
            duration: 2.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });

          headerSvg.addEventListener("mouseenter", () =>
            gsap.to(headerSvg, { scale: 1.08, duration: 0.25 })
          );
          headerSvg.addEventListener("mouseleave", () =>
            gsap.to(headerSvg, {
              scale: 1,
              duration: 0.5,
              ease: "elastic.out(1,0.4)",
            })
          );
        }
      })
      .catch((err) => console.warn("header inline failed:", err));
  }

  // ---- HERO SVG ANIMATION STARTS ----

  const svg = document.getElementById("heroLogo");
  if (
    !svg ||
    typeof gsap === "undefined" ||
    typeof DrawSVGPlugin === "undefined"
  )
    return;

  const bird = svg.querySelector("#bird");
  const birdGroup = svg.querySelector("#birdGroup");
  const letters = gsap.utils.toArray(".letter");
  const subText = svg.querySelector("#subText");

  // RESET fills
  letters.forEach((l) => l.classList.remove("filled"));

  // TIMELINE
  const tl = gsap.timeline({ delay: 0.2 });

  // 1️⃣ DRAW BIRD OUTLINE
  tl.fromTo(
    bird,
    { drawSVG: "0%" },
    { drawSVG: "100%", duration: 2, ease: "power2.inOut" }
  );

  // 2️⃣ DRAW LETTERS
  tl.fromTo(
    letters,
    { drawSVG: "0%" },
    {
      drawSVG: "100%",
      duration: 3,
      stagger: 0.15,
      ease: "power2.inOut",
    },
    "-=1"
  );

  // 4️⃣ FADE-IN SUBTEXT
  if (subText) tl.from(subText, { opacity: 0, duration: 1 }, "-=0.4");

  // FILL BIRD (animate from transparent -> filled)
  tl.fromTo(
    bird,
    { fillOpacity: 0 },
    { fillOpacity: 1, duration: 1, ease: "expo.out" },
    "-=0.6"
  );

  // 5️⃣ FILL LETTERS
  tl.fromTo(
    letters,
    { fillOpacity: 0 },
    {
      fillOpacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: "expo.out",
    },
    "-=0.6"
  );

  // Setup pecking observer after fill animations complete
  tl.add(() => {
    const heroSection = document.querySelector(".hero");
    if (heroSection) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              // Trigger pecking when hero section is visible
              gsap.to(birdGroup, {
                rotation: 25,
                duration: 0.12,
                ease: "power1.in",
                onStart: spawnChip,
              });
              gsap.to(birdGroup, {
                rotation: 0,
                duration: 0.18,
                ease: "bounce.out",
                delay: 0.12,
                onComplete: () => {
                  // Repeat pecking every 2 seconds while visible
                  const peckInterval = setInterval(() => {
                    if (!entry.target.parentElement) {
                      clearInterval(peckInterval);
                      return;
                    }
                    gsap.to(birdGroup, {
                      rotation: 25,
                      duration: 0.12,
                      ease: "power1.in",
                      onStart: spawnChip,
                    });
                    gsap.to(birdGroup, {
                      rotation: 0,
                      duration: 0.18,
                      ease: "bounce.out",
                      delay: 0.12,
                    });
                  }, 2000);
                },
              });
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(heroSection);
    }
  });

  function spawnChip(x, y) {
    // create a 3- or 4-sided polygon chip instead of a circle
    const svgNS = "http://www.w3.org/2000/svg";
    const poly = document.createElementNS(svgNS, "polygon");

    const sides = Math.random() < 0.5 ? 3 : 4;
    const size = gsap.utils.random(28, 60);
    const jitter = gsap.utils.random(0, Math.PI * 2);
    const points = [];
    for (let i = 0; i < sides; i++) {
      const angle = (i / sides) * Math.PI * 2 + jitter;
      const px = Math.cos(angle) * size;
      const py = Math.sin(angle) * size;
      points.push(`${px},${py}`);
    }

    poly.setAttribute("points", points.join(" "));
    poly.setAttribute("fill", "#8b5a36");
    poly.setAttribute("opacity", "1");
    poly.style.transformBox = "fill-box";
    poly.style.transformOrigin = "50% 50%";

    svg.appendChild(poly);

    // set initial position if provided (defaults to 0,0)
    gsap.set(poly, { x: x || 0, y: y || 0 });

    // animate to a right-biased offset from that start point
    gsap.to(poly, {
      x: (x || 0) + gsap.utils.random(20, 160),
      y: (y || 0) + gsap.utils.random(-40, -180),
      rotation: gsap.utils.random(-180, 180),
      opacity: 0,
      scale: gsap.utils.random(0.6, 1),
      duration: gsap.utils.random(0.8, 1.6),
      ease: "power2.out",
      onComplete: () => poly.remove(),
    });
  }
});
