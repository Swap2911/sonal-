// Renders the soundwave divider used between sections.
// Each .soundwave block gets an svg populated with bars of varying height,
// echoing the rhythm of a spoken sentence / audio waveform.
(function () {
  const svgNS = "http://www.w3.org/2000/svg";

  function seededRandom(seed) {
    let value = seed;
    return function () {
      value = (value * 9301 + 49297) % 233280;
      return value / 233280;
    };
  }

  document.querySelectorAll(".soundwave svg").forEach((svg, idx) => {
    const rand = seededRandom(idx * 97 + 13);
    const barCount = 90;
    const gap = 1000 / barCount;
    const barWidth = gap * 0.5;

    for (let i = 0; i < barCount; i++) {
      const rect = document.createElementNS(svgNS, "rect");
      const wobble = Math.sin(i * 0.35) * 0.5 + 0.5;
      const height = 6 + wobble * 26 + rand() * 6;
      const y = (40 - height) / 2;
      rect.setAttribute("x", (i * gap).toFixed(2));
      rect.setAttribute("y", y.toFixed(2));
      rect.setAttribute("width", barWidth.toFixed(2));
      rect.setAttribute("height", height.toFixed(2));
      svg.appendChild(rect);
    }
  });
})();
