(function() {
  if (window.__spacingActive) {
    clearSpacing();
    window.__spacingActive = false;
    return;
  }
  window.__spacingActive = true;

  const IDEAL = 16;

  // CLEAR OLD
  function clearSpacing() {
    document
      .querySelectorAll(".spacing-line, .spacing-tooltip")
      .forEach(el => el.remove());
    window.removeEventListener("scroll", updatePositions);
    window.removeEventListener("resize", updatePositions);
  }

  // DRAW LINE + TOOLTIP
  function drawLine(el, prop, value, color) {
    const line = document.createElement("div");
    const tooltip = document.createElement("div");

    line.className = `spacing-line spacing-${color}`;
    tooltip.className = "spacing-tooltip";
    const shortNames = {
  paddingTop: "PT",
  paddingBottom: "PB",
  paddingLeft: "PL",
  paddingRight: "PR",
  marginTop: "MT",
  marginBottom: "MB",
  marginLeft: "ML",
  marginRight: "MR"
};

tooltip.innerText = `${shortNames[prop]}: ${value}px`;


    // Basic styles
    Object.assign(line.style, {
      position: "absolute",
      background: color,
      zIndex: 9999,
    });
    Object.assign(tooltip.style, {
      position: "absolute",
      background: "#000",
      color: "#fff",
      fontSize: "12px",
      padding: "2px 4px",
      borderRadius: "3px",
      zIndex: 9999,
      pointerEvents: "none"
    });

    document.body.appendChild(line);
    document.body.appendChild(tooltip);

    return { el, prop, value, color, line, tooltip };
  }

  const elements = [];

  // MAIN LOGIC: all elements
  document.querySelectorAll("h1,h2,h3,p,img,button,section,div").forEach(el => {
    const style = getComputedStyle(el);
    const props = [
      "marginTop", "marginBottom", "marginLeft", "marginRight",
      "paddingTop", "paddingBottom", "paddingLeft", "paddingRight"
    ];

    props.forEach(prop => {
      const value = parseInt(style[prop]);
      if (!value || value === 0) return;

      let color = "green";
      if (value > IDEAL) color = "red";
      if (value < IDEAL) color = "yellow";

      elements.push(drawLine(el, prop, value, color));
    });
  });

  // POSITION UPDATE FUNCTION
  function updatePositions() {
    elements.forEach(item => {
      const rect = item.el.getBoundingClientRect();
      const scrollTop = window.scrollY || window.pageYOffset;
      const scrollLeft = window.scrollX || window.pageXOffset;
      const top = rect.top + scrollTop;
      const bottom = rect.bottom + scrollTop;
      const left = rect.left + scrollLeft;
      const right = rect.right + scrollLeft;
      const xCenter = left + rect.width / 2;
      const yCenter = top + rect.height / 2;

      const { prop, value, line, tooltip } = item;

      switch(prop) {
        case "marginTop":
          line.style.width = "2px";
          line.style.height = value + "px";
          line.style.left = xCenter + "px";
          line.style.top = top - value + "px";
          tooltip.style.left = xCenter + 6 + "px";
          tooltip.style.top = top - value - 16 + "px";
          break;

        case "marginBottom":
          line.style.width = "2px";
          line.style.height = value + "px";
          line.style.left = xCenter + "px";
          line.style.top = bottom + "px";
          tooltip.style.left = xCenter + 6 + "px";
          tooltip.style.top = bottom + 6 + "px";
          break;

        case "marginLeft":
          line.style.height = "2px";
          line.style.width = value + "px";
          line.style.left = left - value + "px";
          line.style.top = yCenter + "px";
          tooltip.style.left = left - value - 40 + "px";
          tooltip.style.top = yCenter - 6 + "px";
          break;

        case "marginRight":
          line.style.height = "2px";
          line.style.width = value + "px";
          line.style.left = right + "px";
          line.style.top = yCenter + "px";
          tooltip.style.left = right + 6 + "px";
          tooltip.style.top = yCenter - 6 + "px";
          break;

        case "paddingTop":
          line.style.width = "2px";
          line.style.height = value + "px";
          line.style.left = xCenter + "px";
          line.style.top = top + "px";
          tooltip.style.left = xCenter + 6 + "px";
          tooltip.style.top = top + 6 + "px";
          break;

        case "paddingBottom":
          line.style.width = "2px";
          line.style.height = value + "px";
          line.style.left = xCenter + "px";
          line.style.top = bottom - value + "px";
          tooltip.style.left = xCenter + 6 + "px";
          tooltip.style.top = bottom - value - 16 + "px";
          break;

        case "paddingLeft":
          line.style.height = "2px";
          line.style.width = value + "px";
          line.style.left = left + "px";
          line.style.top = yCenter + "px";
          tooltip.style.left = left + 6 + "px";
          tooltip.style.top = yCenter - 6 + "px";
          break;

        case "paddingRight":
          line.style.height = "2px";
          line.style.width = value + "px";
          line.style.left = right - value + "px";
          line.style.top = yCenter + "px";
          tooltip.style.left = right - value - 40 + "px";
          tooltip.style.top = yCenter - 6 + "px";
          break;
      }
    });
  }

  // INITIAL POSITION UPDATE
  updatePositions();

  // UPDATE ON SCROLL & RESIZE
  window.addEventListener("scroll", updatePositions);
  window.addEventListener("resize", updatePositions);

})();
