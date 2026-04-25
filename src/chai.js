const COLOR_TOKENS = {
  chai: "#c8642c",
  caramel: "#f3c59d",
  mocha: "#7b5b45",
  olive: "#485d43",
  cream: "#fff9f0",
  coal: "#20150f",
  white: "#ffffff",
  black: "#000000",
  red: "#dc2626",
  blue: "#2563eb",
  green: "#16a34a",
  yellow: "#eab308",
  gray: "#6b7280",
};

const TEXT_SIZES = {
  10: "10px",
  12: "12px",
  13: "13px",
  14: "14px",
  16: "16px",
  18: "18px",
  20: "20px",
  22: "22px",
  24: "24px",
  28: "28px",
  32: "32px",
  36: "36px",
  48: "48px",
};

const RADIUS_SIZES = {
  none: "0px",
  sm: "8px",
  md: "14px",
  lg: "20px",
  xl: "28px",
  full: "9999px",
};

const SHADOWS = {
  sm: "0 8px 18px rgba(32, 21, 15, 0.10)",
  md: "0 16px 36px rgba(32, 21, 15, 0.14)",
  lg: "0 24px 48px rgba(32, 21, 15, 0.18)",
};

const DISPLAY = new Set(["block", "inline", "inline-block", "flex", "grid", "none"]);
const FLEX_DIRECTIONS = new Set(["row", "col"]);
const JUSTIFY = new Set(["start", "center", "end", "between", "around", "evenly"]);
const ALIGN = new Set(["start", "center", "end", "stretch"]);
const TEXT_ALIGN = new Set(["left", "center", "right", "justify"]);
const TEXT_TRANSFORMS = new Set(["uppercase", "lowercase", "capitalize"]);
const WEIGHT_KEYWORD = new Set(["normal", "bold"]);

function px(value) {
  return `${Number(value)}px`;
}

function readColor(token) {
  return COLOR_TOKENS[token] ?? token;
}

function setSpacing(style, type, side, value) {
  const amount = px(value);
  const spacingMap = {
    p: "padding",
    m: "margin",
  };

  const property = spacingMap[type];
  if (!property) {
    return false;
  }

  if (!side) {
    style[property] = amount;
    return true;
  }

  if (side === "x") {
    style[`${property}Left`] = amount;
    style[`${property}Right`] = amount;
    return true;
  }

  if (side === "y") {
    style[`${property}Top`] = amount;
    style[`${property}Bottom`] = amount;
    return true;
  }

  const sideMap = {
    t: "Top",
    r: "Right",
    b: "Bottom",
    l: "Left",
  };

  const cssSide = sideMap[side];
  if (!cssSide) {
    return false;
  }

  style[`${property}${cssSide}`] = amount;
  return true;
}

function applyToken(style, token) {
  const parts = token.split("-");
  const [prefix, second, third] = parts;

  if (prefix === "p" || prefix === "m") {
    const side = parts.length === 3 ? second : "";
    const value = parts.length === 3 ? third : second;
    return setSpacing(style, prefix, side, value);
  }

  if (prefix === "gap" && second) {
    style.gap = px(second);
    return true;
  }

  if (prefix === "bg" && second) {
    style.backgroundColor = readColor(second);
    return true;
  }

  if (prefix === "text" && second) {
    if (TEXT_ALIGN.has(second)) {
      style.textAlign = second;
      return true;
    }

    if (TEXT_SIZES[second]) {
      style.fontSize = TEXT_SIZES[second];
      return true;
    }

    style.color = readColor(second);
    return true;
  }

  if (prefix === "font" && second) {
    if (WEIGHT_KEYWORD.has(second)) {
      style.fontWeight = second;
      return true;
    }

    if (!Number.isNaN(Number(second))) {
      style.fontWeight = second;
      return true;
    }
  }

  if (prefix === "leading" && second) {
    style.lineHeight = px(second);
    return true;
  }

  if (TEXT_TRANSFORMS.has(prefix)) {
    style.textTransform = prefix;
    return true;
  }

  if (prefix === "rounded") {
    if (!second) {
      style.borderRadius = "12px";
      return true;
    }

    style.borderRadius = RADIUS_SIZES[second] ?? px(second);
    return true;
  }

  if (prefix === "border") {
    if (!second) {
      style.borderWidth = "1px";
      style.borderStyle = "solid";
      return true;
    }

    if (!Number.isNaN(Number(second))) {
      style.borderWidth = px(second);
      style.borderStyle = "solid";
      return true;
    }

    style.borderColor = readColor(second);
    style.borderStyle = "solid";
    return true;
  }

  if (prefix === "w" && second) {
    style.width = second === "full" ? "100%" : px(second);
    return true;
  }

  if (prefix === "h" && second) {
    style.height = second === "full" ? "100%" : px(second);
    return true;
  }

  if (prefix === "min" && second === "h" && third === "screen") {
    style.minHeight = "100vh";
    return true;
  }

  if (prefix === "max" && second === "w" && third) {
    style.maxWidth = px(third);
    return true;
  }

  if (prefix === "shadow") {
    style.boxShadow = SHADOWS[second || "md"] ?? SHADOWS.md;
    return true;
  }

  if (prefix === "opacity" && second) {
    style.opacity = `${Number(second) / 100}`;
    return true;
  }

  if (prefix === "flex") {
    style.display = "flex";

    if (!second) {
      return true;
    }

    if (FLEX_DIRECTIONS.has(second)) {
      style.flexDirection = second === "col" ? "column" : "row";
      return true;
    }

    if (second === "wrap") {
      style.flexWrap = "wrap";
      return true;
    }
  }

  if (prefix === "grid") {
    style.display = "grid";

    if (second === "cols" && third) {
      style.gridTemplateColumns = `repeat(${Number(third)}, minmax(0, 1fr))`;
      return true;
    }

    return true;
  }

  if (prefix === "justify" && second && JUSTIFY.has(second)) {
    const valueMap = {
      start: "flex-start",
      center: "center",
      end: "flex-end",
      between: "space-between",
      around: "space-around",
      evenly: "space-evenly",
    };
    style.justifyContent = valueMap[second];
    return true;
  }

  if (prefix === "items" && second && ALIGN.has(second)) {
    const valueMap = {
      start: "flex-start",
      center: "center",
      end: "flex-end",
      stretch: "stretch",
    };
    style.alignItems = valueMap[second];
    return true;
  }

  if (DISPLAY.has(prefix)) {
    style.display = prefix === "none" ? "none" : prefix;
    return true;
  }

  return false;
}

function applyUtilities(element) {
  if (!(element instanceof HTMLElement)) {
    return;
  }

  const chaiClasses = [...element.classList].filter((name) => name.startsWith("chai-"));
  if (chaiClasses.length === 0) {
    return;
  }

  const applied = [];

  chaiClasses.forEach((className) => {
    const token = className.slice(5);
    const appliedOk = applyToken(element.style, token);

    if (appliedOk) {
      applied.push(className);
      element.classList.remove(className);
    }
  });

  if (applied.length > 0) {
    element.dataset.chaiOriginal = applied.join(" ");
  }
}

function scan(root = document) {
  if (root instanceof HTMLElement) {
    applyUtilities(root);
  }

  root.querySelectorAll?.("*").forEach(applyUtilities);
}

function observe() {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === "attributes" && mutation.target instanceof HTMLElement) {
        applyUtilities(mutation.target);
      }

      mutation.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) {
          scan(node);
        }
      });
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"],
  });

  return observer;
}

export function initChaiTailwind() {
  scan(document);
  return observe();
}

export function applyChaiStyles(root) {
  scan(root);
}
