const interactiveButtons = document.querySelectorAll(
  ".ghost-button, .secondary-button, .primary-button",
);

function setPressedState(button, isPressed) {
  button.classList.toggle("is-pressed", isPressed);
}

function setHoveredState(button, isHovered) {
  button.classList.toggle("is-hovered", isHovered);
}

interactiveButtons.forEach((button) => {
  button.addEventListener("mouseenter", () => setHoveredState(button, true));
  button.addEventListener("mouseleave", () => {
    setHoveredState(button, false);
    setPressedState(button, false);
  });

  button.addEventListener("mousedown", () => setPressedState(button, true));
  button.addEventListener("mouseup", () => setPressedState(button, false));

  button.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      setPressedState(button, true);
    }
  });
  button.addEventListener("keyup", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      setPressedState(button, false);
    }
  });
});

const logoWrap = document.querySelector(".rx-logo-wrap");

if (logoWrap) {
  const setLogoHoveredState = (isHovered) => {
    logoWrap.classList.toggle("is-hovered", isHovered);
  };

  const setLogoPressedState = (isPressed) => {
    logoWrap.classList.toggle("is-pressed", isPressed);
  };

  logoWrap.addEventListener("mouseenter", () => setLogoHoveredState(true));
  logoWrap.addEventListener("mouseleave", () => {
    setLogoHoveredState(false);
    setLogoPressedState(false);
  });
  logoWrap.addEventListener("mousedown", () => setLogoPressedState(true));
  logoWrap.addEventListener("mouseup", () => setLogoPressedState(false));
}

const courseScroller = document.getElementById("course-scroller");
const coursePrev = document.getElementById("course-nav-prev");
const courseNext = document.getElementById("course-nav-next");

function getCourseScrollStep() {
  const firstCard = courseScroller?.querySelector(".course-card");
  if (!firstCard) return 460;
  const gap = 20;
  return firstCard.getBoundingClientRect().width + gap;
}

if (courseScroller && coursePrev && courseNext) {
  coursePrev.addEventListener("click", () => {
    courseScroller.scrollBy({ left: -getCourseScrollStep(), behavior: "smooth" });
  });
  courseNext.addEventListener("click", () => {
    courseScroller.scrollBy({ left: getCourseScrollStep(), behavior: "smooth" });
  });
}
