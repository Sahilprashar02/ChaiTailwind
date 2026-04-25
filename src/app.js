import { applyChaiStyles, initChaiTailwind } from "./chai.js";

initChaiTailwind();

const playgroundBox = document.querySelector("#playground-box");
const inspectorOutput = document.querySelector("#inspector-output");

function inspectBox() {
  if (!playgroundBox || !inspectorOutput) {
    return;
  }

  const view = {
    originalUtilities: playgroundBox.dataset.chaiOriginal || "",
    backgroundColor: playgroundBox.style.backgroundColor,
    color: playgroundBox.style.color,
    padding: playgroundBox.style.padding,
    borderRadius: playgroundBox.style.borderRadius,
    borderColor: playgroundBox.style.borderColor,
    textAlign: playgroundBox.style.textAlign,
    fontSize: playgroundBox.style.fontSize,
    fontWeight: playgroundBox.style.fontWeight,
  };

  inspectorOutput.textContent = JSON.stringify(view, null, 2);
}

function remixBox(utilityClasses, label) {
  if (!playgroundBox) {
    return;
  }

  playgroundBox.textContent = label;
  playgroundBox.classList.add(...utilityClasses);
  applyChaiStyles(playgroundBox);
  inspectBox();
}

document.querySelector("#warm-theme")?.addEventListener("click", () => {
  remixBox(
    [
      "chai-bg-caramel",
      "chai-text-coal",
      "chai-p-28",
      "chai-rounded-32",
      "chai-border-1",
      "chai-border-chai",
      "chai-text-22",
    ],
    "Warm Brew theme applied",
  );
});

document.querySelector("#dark-theme")?.addEventListener("click", () => {
  remixBox(
    [
      "chai-bg-coal",
      "chai-text-cream",
      "chai-p-28",
      "chai-rounded-32",
      "chai-border-1",
      "chai-border-olive",
      "chai-text-22",
    ],
    "Midnight Roast theme applied",
  );
});

document.querySelector("#olive-theme")?.addEventListener("click", () => {
  remixBox(
    [
      "chai-bg-olive",
      "chai-text-cream",
      "chai-p-28",
      "chai-rounded-32",
      "chai-border-1",
      "chai-border-caramel",
      "chai-text-22",
    ],
    "Matcha Mode theme applied",
  );
});

inspectBox();
