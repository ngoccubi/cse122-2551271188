(() => {
  const EFFECT_CLASSES = [
    "fx-gray",
    "fx-xray",
    "fx-invert",
    "fx-fliph",
    "fx-flipv",
    "fx-glow",
    "fx-shadow",
    "fx-bold-shadow",
    "fx-drop-shadow",
    "fx-blur",
    "fx-wave",
    "fx-mask",
    "fx-alpha",
  ];

  const imageEl = document.getElementById("anh-hieu-ung");
  const toolbarEl = document.querySelector(".thanh-nut");

  if (!imageEl || !toolbarEl) {
    return;
  }

  const buttons = Array.from(toolbarEl.querySelectorAll(".nut-hieu-ung"));

  const applyEffect = (targetButton) => {
    const effectName = targetButton.dataset.effect;
    if (!effectName) {
      return;
    }

    const nextClass = `fx-${effectName}`;
    if (!EFFECT_CLASSES.includes(nextClass)) {
      return;
    }

    imageEl.classList.remove(...EFFECT_CLASSES);
    imageEl.classList.add(nextClass);

    buttons.forEach((btn) => {
      const isSelected = btn === targetButton;
      btn.classList.toggle("active", isSelected);
      btn.setAttribute("aria-pressed", String(isSelected));
    });
  };

  toolbarEl.addEventListener("click", (event) => {
    const clickedButton = event.target.closest(".nut-hieu-ung");
    if (!clickedButton || !toolbarEl.contains(clickedButton)) {
      return;
    }
    applyEffect(clickedButton);
  });
})();
