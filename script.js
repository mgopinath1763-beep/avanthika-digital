
// AVANTHIKA DIGITAL - 3D GLASS WEBSITE

// WhatsApp Order
function orderNow() {
  const message =
    "Hi Avanthika Digital, I would like to place an order.";

  window.open(
    "https://wa.me/919150359377?text=" +
    encodeURIComponent(message),
    "_blank"
  );
}

// Frame Order
function orderFrame(size) {
  const message =
    "Hi Avanthika Digital! I want to order: " +
    size +
    ". Please share the next steps.";

  window.open(
    "https://wa.me/919150359377?text=" +
    encodeURIComponent(message),
    "_blank"
  );
}

// Wait until HTML is ready
document.addEventListener("DOMContentLoaded", function () {

  // Reveal animation
  const revealElements =
    document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }

        });

      },
      { threshold: 0.05 }
    );

    revealElements.forEach(function (element) {
      observer.observe(element);
    });

  } else {

    revealElements.forEach(function (element) {
      element.classList.add("visible");
    });

  }

  // 3D Tilt Effect for mouse devices
  if (
    window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches
  ) {

    document.querySelectorAll(".tilt").forEach(function (card) {

      card.addEventListener("pointermove", function (event) {

        const rect = card.getBoundingClientRect();

        const x =
          (event.clientX - rect.left) / rect.width - 0.5;

        const y =
          (event.clientY - rect.top) / rect.height - 0.5;

        card.style.transform =
          "perspective(800px) rotateX(" +
          (-y * 5) +
          "deg) rotateY(" +
          (x * 5) +
          "deg) translateY(-5px)";

      });

      card.addEventListener("pointerleave", function () {
        card.style.removeProperty("transform");
      });

    });

  }

});
