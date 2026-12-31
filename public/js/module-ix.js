(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktop = () => window.matchMedia("(min-width: 992px)").matches;
  const ease = {
    outQuad: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    inOutQuint: "cubic-bezier(0.83, 0, 0.17, 1)",
    outExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
    inOutExpo: "cubic-bezier(0.87, 0, 0.13, 1)",
  };

  const animate = (el, keyframes, options) => {
    if (!el) return null;
    if (reduceMotion) {
      const last = keyframes[keyframes.length - 1];
      Object.assign(el.style, last);
      return null;
    }
    return el.animate(keyframes, { fill: "forwards", ...options });
  };

  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
  const progressInView = (el) => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    return clamp((vh - rect.top) / (vh + rect.height), 0, 1);
  };

  const bindHover = (el, onIn, onOut) => {
    if (!el) return;
    el.addEventListener("mouseenter", onIn);
    el.addEventListener("mouseleave", onOut);
  };

  const initRhythm = () => {
    document.querySelectorAll(".am-rhythm .service-link").forEach((link) => {
      const bar = link.querySelector(".service-card-hover");
      bindHover(
        link,
        () => {
          if (!desktop() || !bar) return;
          animate(bar, [{ transform: "translate3d(0, 100%, 0)" }, { transform: "translate3d(0, 0, 0)" }], {
            duration: 600,
            easing: ease.outQuad,
          });
        },
        () => {
          if (!desktop() || !bar) return;
          animate(bar, [{ transform: "translate3d(0, 0, 0)" }, { transform: "translate3d(0, 100%, 0)" }], {
            duration: 500,
            easing: ease.outQuad,
          });
        }
      );
    });

    document.querySelectorAll(".am-rhythm .underline-link, .am-rhythm .list-item").forEach((item) => {
      const fill = item.querySelector(".hover-line-fill");
      bindHover(
        item,
        () => {
          if (!fill) return;
          fill.style.display = "flex";
          animate(fill, [{ transform: "translate3d(-100%, 0, 0)" }, { transform: "translate3d(0, 0, 0)" }], {
            duration: 1000,
            easing: ease.inOutQuint,
          });
        },
        () => {
          if (!fill) return;
          const anim = animate(
            fill,
            [{ transform: "translate3d(0, 0, 0)" }, { transform: "translate3d(100%, 0, 0)" }],
            { duration: 800, easing: ease.inOutQuint }
          );
          const reset = () => {
            fill.style.display = "none";
            fill.style.transform = "translate3d(-100%, 0, 0)";
          };
          if (anim) anim.onfinish = reset;
          else reset();
        }
      );
    });

    document.querySelectorAll(".am-rhythm .solid-button").forEach((btn) => {
      const text = btn.querySelector(".button-text");
      bindHover(
        btn,
        () => {
          animate(btn, [{ transform: "scale3d(1, 1, 1)" }, { transform: "scale3d(0.95, 0.95, 1)" }], {
            duration: 500,
            easing: ease.outQuad,
          });
          if (!text) return;
          const up = animate(
            text,
            [
              { transform: "translate3d(0, 0, 0) skew(0deg, 0deg)", opacity: 1 },
              { transform: "translate3d(0, -48px, 0) skew(0deg, 7deg)", opacity: 1 },
            ],
            { duration: 500, easing: ease.outQuad }
          );
          const finish = () => {
            text.style.opacity = "0";
            text.style.transform = "translate3d(0, 48px, 0) skew(0deg, 0deg)";
            animate(
              text,
              [
                { transform: "translate3d(0, 48px, 0) skew(0deg, 0deg)", opacity: 0 },
                { transform: "translate3d(0, 0, 0) skew(0deg, 0deg)", opacity: 1 },
              ],
              { duration: 500, easing: ease.outQuad }
            );
          };
          if (up) up.onfinish = finish;
          else finish();
        },
        () => {
          animate(btn, [{ transform: "scale3d(0.95, 0.95, 1)" }, { transform: "scale3d(1, 1, 1)" }], {
            duration: 500,
            easing: ease.outQuad,
          });
          if (!text) return;
          const up = animate(
            text,
            [
              { transform: "translate3d(0, 0, 0) skew(0deg, 0deg)", opacity: 1 },
              { transform: "translate3d(0, -48px, 0) skew(0deg, 7deg)", opacity: 1 },
            ],
            { duration: 500, easing: ease.outQuad }
          );
          const finish = () => {
            text.style.opacity = "0";
            text.style.transform = "translate3d(0, 48px, 0)";
            animate(
              text,
              [
                { transform: "translate3d(0, 48px, 0)", opacity: 0 },
                { transform: "translate3d(0, 0, 0)", opacity: 1 },
              ],
              { duration: 500, easing: ease.outQuad }
            );
          };
          if (up) up.onfinish = finish;
          else finish();
        }
      );
    });

    document.querySelectorAll(".am-rhythm .projects-arrow").forEach((arrow) => {
      const circle = arrow.querySelector(".hover-slider-arrow");
      if (!circle) return;
      bindHover(
        arrow,
        () => {
          if (!desktop()) return;
          animate(
            circle,
            [
              { opacity: 0, transform: "scale3d(0, 0, 1)" },
              { opacity: 1, transform: "scale3d(1, 1, 1)" },
            ],
            { duration: 600, easing: ease.outQuad }
          );
        },
        () => {
          if (!desktop()) return;
          animate(
            circle,
            [
              { opacity: 1, transform: "scale3d(1, 1, 1)" },
              { opacity: 0, transform: "scale3d(0, 0, 1)" },
            ],
            { duration: 600, easing: ease.outQuad }
          );
        }
      );
      arrow.addEventListener("mousemove", (event) => {
        if (!desktop() || reduceMotion) return;
        const rect = arrow.getBoundingClientRect();
        const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        const y = clamp((event.clientY - rect.top) / rect.height, 0, 1);
        const moveX = -45 + x * 50;
        const moveY = -100 + y * 110;
        circle.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
      });
    });

    const slider = document.querySelector(".am-rhythm .featured-work-slider");
    if (slider) {
      const slides = [...slider.querySelectorAll(".testimonial-slide")];
      let active = slides.findIndex((slide) => slide.classList.contains("w-slide-active"));
      if (active < 0) active = 0;
      const setSlide = (index, instant) => {
        slides.forEach((slide, i) => {
          const text = slide.querySelector(".testimonial-text");
          const client = slide.querySelector(".client");
          const on = i === index;
          [text, client].forEach((el) => {
            if (!el) return;
            if (instant || reduceMotion) {
              el.style.opacity = on ? "1" : "0";
              el.style.transform = on ? "scale3d(1, 1, 1)" : "scale3d(0.85, 0.85, 1)";
              return;
            }
            if (on) {
              animate(
                el,
                [
                  { opacity: 0, transform: "scale3d(0.85, 0.85, 1)" },
                  { opacity: 1, transform: "scale3d(1, 1, 1)" },
                ],
                { duration: 1300, delay: el === client ? 1200 : 1000, easing: ease.inOutQuint }
              );
            } else {
              animate(
                el,
                [
                  { opacity: 1, transform: "scale3d(1, 1, 1)" },
                  { opacity: 0, transform: "scale3d(0.85, 0.85, 1)" },
                ],
                { duration: 1300, delay: el === text ? 200 : 0, easing: ease.inOutQuint }
              );
            }
          });
        });
      };
      setSlide(active, true);
      const sync = () => {
        const visible = slides.findIndex((slide) => slide.getAttribute("aria-hidden") !== "true");
        const marked = slides.findIndex((slide) => slide.classList.contains("w-slide-active"));
        const index = marked >= 0 ? marked : visible;
        if (index >= 0 && index !== active) {
          active = index;
          setSlide(active, false);
        }
      };
      slider.querySelectorAll(".w-slider-arrow-left, .w-slider-arrow-right, .w-slider-dot").forEach((control) => {
        control.addEventListener("click", () => setTimeout(sync, 30));
      });
      const mask = slider.querySelector(".w-slider-mask");
      if (mask) {
        new MutationObserver(sync).observe(mask, { attributes: true, subtree: true, attributeFilter: ["style", "class", "aria-hidden"] });
      }
    }
  };

  const revealImage = (root) => {
    if (!root || root.dataset.revealed === "1") return;
    root.dataset.revealed = "1";
    const image = root.matches(".module-background-image") ? root : root.querySelector(".module-background-image") || root;
    const top = root.querySelector(".background-load-top");
    const bottom = root.querySelector(".background-load-bottom");
    if (reduceMotion) {
      if (image) image.style.transform = "scale3d(1, 1, 1)";
      if (top) top.style.display = "none";
      if (bottom) bottom.style.display = "none";
      return;
    }
    if (top) {
      top.style.display = "block";
      animate(top, [{ transform: "translate3d(0, 0, 0)" }, { transform: "translate3d(0, -100%, 0)" }], {
        duration: 1300,
        easing: ease.inOutExpo,
      }).onfinish = () => {
        top.style.display = "none";
      };
    }
    if (bottom) {
      bottom.style.display = "block";
      animate(bottom, [{ transform: "translate3d(0, 0, 0)" }, { transform: "translate3d(0, 100%, 0)" }], {
        duration: 1600,
        easing: ease.inOutExpo,
      }).onfinish = () => {
        bottom.style.display = "none";
      };
    }
    if (image) {
      animate(image, [{ transform: "scale3d(1.1, 1.1, 1)" }, { transform: "scale3d(1, 1, 1)" }], {
        duration: 1600,
        delay: 300,
        easing: ease.inOutExpo,
      });
    }
  };

  const playLottie = (open) => {
    const el = document.querySelector(".am-path3 .dropdown-lottie");
    if (!el) return;
    const player = el._lottie || el.lottie || (el.firstElementChild && el.firstElementChild._lottie);
    if (player && typeof player.goToAndPlay === "function") {
      player.goToAndPlay(open ? 0 : 50, true);
      return;
    }
    const svg = el.querySelector("svg");
    if (svg) {
      svg.style.transition = "transform 400ms cubic-bezier(0.25, 0.46, 0.45, 0.94)";
      svg.style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
    }
  };

  const initPath3 = () => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target;
          if (target.matches("[data-w-id='cd8b84e2-122f-2f95-3814-e1cc5811be8c']")) {
            revealImage(target.querySelector(".benefit-intro-background"));
          }
          if (target.matches("[data-w-id='ae5c77d8-4861-99f8-102c-b4dd740cd421']")) {
            revealImage(target.querySelector(".steps-background"));
          }
          if (target.matches(".steps-card")) {
            const outline = target.querySelector(".steps-circle-outline");
            animate(
              target,
              [
                { opacity: 0, transform: "translate3d(0, 40%, 0) skew(0deg, 5deg)" },
                { opacity: 1, transform: "translate3d(0, 0, 0) skew(0deg, 0deg)" },
              ],
              { duration: 900, easing: ease.outQuad }
            );
            animate(outline, [{ transform: "scale3d(0, 0, 1)" }, { transform: "scale3d(1, 1, 1)" }], {
              duration: 1600,
              easing: ease.inOutExpo,
            });
            io.unobserve(target);
          }
        });
      },
      { threshold: 0.2 }
    );

    const benefit = document.querySelector(".am-path3 [data-w-id='cd8b84e2-122f-2f95-3814-e1cc5811be8c']");
    const stepsSticky = document.querySelector(".am-path3 [data-w-id='ae5c77d8-4861-99f8-102c-b4dd740cd421']");
    if (benefit) io.observe(benefit);
    if (stepsSticky) io.observe(stepsSticky);
    document.querySelectorAll(".am-path3 .steps-card").forEach((card) => io.observe(card));

    document.querySelectorAll(".am-path3 .button, .am-path3 .outline-button, .am-path3 .dropdown-button").forEach((btn) => {
      bindHover(
        btn,
        () => {
          animate(btn, [{ transform: "scale3d(1, 1, 1)" }, { transform: "scale3d(1.03, 1.03, 1)" }], {
            duration: 400,
            easing: ease.outQuad,
          });
        },
        () => {
          animate(btn, [{ transform: "scale3d(1.03, 1.03, 1)" }, { transform: "scale3d(1, 1, 1)" }], {
            duration: 400,
            easing: ease.outQuad,
          });
        }
      );
    });

    document.querySelectorAll(".am-path3 .location-card").forEach((card) => {
      const bg = card.querySelector(".location-card-background");
      const arrow = card.querySelector(".card-arrow-icon");
      const name = card.querySelector(".location-name");
      bindHover(
        card,
        () => {
          animate(card, [{ transform: "scale3d(1, 1, 1)" }, { transform: "scale3d(1.07, 1.07, 1)" }], {
            duration: 600,
            easing: ease.outQuad,
          });
          animate(bg, [{ opacity: 0, transform: "scale3d(1, 1, 1)" }, { opacity: 1, transform: "scale3d(1.2, 1.2, 1)" }], {
            duration: 400,
            easing: ease.outQuad,
          });
          animate(
            arrow,
            [
              { opacity: 0, transform: "translate3d(-12px, 0, 0) scale3d(0.8, 0.8, 1)" },
              { opacity: 1, transform: "translate3d(0, 0, 0) scale3d(1, 1, 1)" },
            ],
            { duration: 300, delay: 300, easing: ease.outQuad }
          );
          if (name) name.style.color = "#fff";
        },
        () => {
          animate(card, [{ transform: "scale3d(1.07, 1.07, 1)" }, { transform: "scale3d(1, 1, 1)" }], {
            duration: 300,
            easing: ease.outQuad,
          });
          animate(bg, [{ opacity: 1, transform: "scale3d(1.2, 1.2, 1)" }, { opacity: 0, transform: "scale3d(1, 1, 1)" }], {
            duration: 300,
            easing: ease.outQuad,
          });
          animate(
            arrow,
            [
              { opacity: 1, transform: "translate3d(0, 0, 0) scale3d(1, 1, 1)" },
              { opacity: 0, transform: "translate3d(-12px, 0, 0) scale3d(0.8, 0.8, 1)" },
            ],
            { duration: 300, easing: ease.outQuad }
          );
          if (name) name.style.color = "";
        }
      );
    });

    document.querySelectorAll(".am-path3 .vacations-verticle-card").forEach((card) => {
      const img = card.querySelector(".module-background-image");
      let mx = 0;
      let my = 0;
      const apply = (scale) => {
        if (!img) return;
        img.style.transform = `translate3d(${mx}px, ${my}px, 0) scale3d(${scale}, ${scale}, 1)`;
      };
      bindHover(
        card,
        () => {
          animate(card, [{ transform: "scale3d(1, 1, 1)" }, { transform: "scale3d(1.02, 1.02, 1)", backgroundColor: "#fff", borderColor: "rgba(192,192,211,0)" }], {
            duration: 700,
            easing: ease.outQuad,
          });
          apply(1.09);
        },
        () => {
          mx = 0;
          my = 0;
          animate(
            card,
            [{ transform: "scale3d(1.02, 1.02, 1)", backgroundColor: "#fff" }, { transform: "scale3d(1, 1, 1)", backgroundColor: "rgba(255,255,255,0)", borderColor: "rgba(192,192,211,0.2)" }],
            { duration: 700, easing: ease.outQuad }
          );
          apply(1);
        }
      );
      card.addEventListener("mousemove", (event) => {
        if (reduceMotion) return;
        const rect = card.getBoundingClientRect();
        mx = -6 + clamp((event.clientX - rect.left) / rect.width, 0, 1) * 12;
        my = -6 + clamp((event.clientY - rect.top) / rect.height, 0, 1) * 12;
        apply(1.09);
      });
    });

    document.querySelectorAll(".am-path3 .large-journal-post").forEach((post) => {
      const img = post.querySelector(".module-background-image");
      bindHover(
        post,
        () => {
          animate(img, [{ transform: "scale3d(1, 1, 1)" }, { transform: "scale3d(1.07, 1.07, 1)" }], {
            duration: 900,
            easing: ease.outQuad,
          });
        },
        () => {
          animate(img, [{ transform: "scale3d(1.07, 1.07, 1)" }, { transform: "scale3d(1, 1, 1)" }], {
            duration: 600,
            easing: ease.outQuad,
          });
        }
      );
    });

    document.querySelectorAll(".am-path3 .journal-list-item").forEach((item) => {
      const img = item.querySelector(".module-background-image");
      bindHover(
        item,
        () => {
          animate(item, [{ transform: "scale3d(1, 1, 1)" }, { transform: "scale3d(1.03, 1.03, 1)" }], {
            duration: 700,
            easing: ease.outQuad,
          });
          animate(img, [{ transform: "scale3d(1, 1, 1)" }, { transform: "scale3d(1.07, 1.07, 1)" }], {
            duration: 900,
            easing: ease.outQuad,
          });
        },
        () => {
          animate(item, [{ transform: "scale3d(1.03, 1.03, 1)" }, { transform: "scale3d(1, 1, 1)" }], {
            duration: 700,
            easing: ease.outQuad,
          });
          animate(img, [{ transform: "scale3d(1.07, 1.07, 1)" }, { transform: "scale3d(1, 1, 1)" }], {
            duration: 600,
            easing: ease.outQuad,
          });
        }
      );
    });

    const dropdown = document.querySelector(".am-path3 .nav-button.w-dropdown");
    const wrapper = dropdown && dropdown.querySelector(".dropdown-wrapper");
    if (dropdown && wrapper) {
      const setOpen = (open) => {
        if (open) {
          animate(
            wrapper,
            [
              { opacity: 0, transform: "translate3d(0, -24px, 0) scale3d(0.85, 0.85, 1)" },
              { opacity: 1, transform: "translate3d(0, 0, 0) scale3d(1, 1, 1)" },
            ],
            { duration: 500, easing: ease.outQuad }
          );
        } else {
          animate(
            wrapper,
            [
              { opacity: 1, transform: "translate3d(0, 0, 0) scale3d(1, 1, 1)" },
              { opacity: 0, transform: "translate3d(0, -12px, 0) scale3d(0.85, 0.85, 1)" },
            ],
            { duration: 400, easing: ease.outQuad }
          );
        }
        playLottie(open);
      };
      new MutationObserver(() => {
        setOpen(dropdown.classList.contains("w--open") || dropdown.querySelector(".w--open"));
      }).observe(dropdown, { attributes: true, subtree: true, attributeFilter: ["class"] });
    }

    const tabs = document.querySelector(".am-path3 .vacations-tabs");
    if (tabs) {
      const links = [...tabs.querySelectorAll(".vacations-tab-link")];
      const fill = document.querySelector(".am-path3 .location-indicator-fill");
      const widths = ["25%", "50%", "75%", "100%"];
      const paint = (index) => {
        links.forEach((link, i) => {
          const outline = link.querySelector(".membership-outline-circle");
          const dot = link.querySelector(".membership-dot");
          const on = i === index;
          animate(outline, [{ transform: on ? "scale3d(0, 0, 1)" : "scale3d(1, 1, 1)" }, { transform: on ? "scale3d(1, 1, 1)" : "scale3d(0, 0, 1)" }], {
            duration: on ? 2000 : 1300,
            easing: ease.outExpo,
          });
          if (outline) outline.style.borderColor = on ? "#081c3a" : "#e6e6f3";
          if (dot) {
            animate(dot, [{ backgroundColor: getComputedStyle(dot).backgroundColor }, { backgroundColor: i <= index ? "#081c3a" : "#e6e6f3" }], {
              duration: 2000,
              easing: ease.outExpo,
            });
          }
        });
        if (fill) {
          animate(fill, [{ width: fill.style.width || "25%" }, { width: widths[index] || "25%" }], {
            duration: 2000,
            easing: ease.outExpo,
          });
        }
      };
      links.forEach((link, index) => {
        link.addEventListener("click", () => paint(index));
      });
    }
  };

  const initParallax = () => {
    const rhythmItems = [
      { root: document.querySelector(".am-rhythm .about-image"), child: document.querySelector(".am-rhythm .about-background") },
      { root: document.querySelector(".am-rhythm .slider-section"), child: document.querySelector(".am-rhythm .testimonial-background") },
    ];
    const pathItems = [...document.querySelectorAll(".am-path3 .paralax-background")].map((child) => ({
      root: child.closest(".section, .am-path3-pricing, .background-cover") || child,
      child,
    }));

    const tick = () => {
      rhythmItems.forEach(({ root, child }) => {
        if (!root || !child || reduceMotion) return;
        const p = progressInView(root);
        const y = -10 + p * 20;
        const scale = 1.2 - p * 0.1;
        child.style.transform = `translate3d(0, ${y}%, 0) scale3d(${scale}, ${scale}, 1)`;
      });
      pathItems.forEach(({ root, child }) => {
        if (!root || !child || reduceMotion) return;
        const p = progressInView(root);
        const y = 24 - p * 48;
        const scale = 1.05 - p * 0.05;
        child.style.transform = `translate3d(0, ${y}px, 0) scale3d(${scale}, ${scale}, 1)`;
      });
    };
    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
  };

  const start = () => {
    initRhythm();
    initPath3();
    initParallax();
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
