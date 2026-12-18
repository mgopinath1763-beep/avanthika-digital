

// Avanthika Digital - WhatsApp ordering + 3D interactions

function orderNow() {
  const message = "Hi Avanthika Digital, I would like to place an order.";

  window.open(
    "https://wa.me/919150359377?text=" + encodeURIComponent(message),
    "_blank",
    "noopener"
  );
}

function orderFrame(size) {
  const message =
    "Hi Avanthika Digital! I want to order: " +
    size +
    ". Please share the next steps.";

  window.open(
    "https://wa.me/919150359377?text=" + encodeURIComponent(message),
    "_blank",
    "noopener"
  );
}

// Reveal sections as they enter the screen
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => {
  revealObserver.observe(el);
});

// 3D Tilt Animation
// Disabled for touch devices

if (
  window.matchMedia("(hover: hover) and (pointer: fine)").matches
) {
  document.querySelectorAll(".tilt").forEach((card) => {

    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();

      const x =
        (event.clientX - rect.left) / rect.width - 0.5;

      const y =
        (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform =
        `perspective(800px)
        rotateX(${-y * 5}deg)
        rotateY(${x * 5}deg)
        translateY(-5px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("transform");
    });

  });
}
