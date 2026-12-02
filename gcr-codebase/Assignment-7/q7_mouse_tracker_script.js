// Q7 – Log client coordinates and add a red dot on double-click.
const trackingBox = document.querySelector("#trackingBox");
const coordinates = document.querySelector("#coordinates");

trackingBox.addEventListener("mousemove", (event) => {
  coordinates.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY}`;
});

trackingBox.addEventListener("dblclick", (event) => {
  const boxRectangle = trackingBox.getBoundingClientRect();
  const redDot = document.createElement("span");
  redDot.className = "dot";

  // Convert viewport coordinates into coordinates inside the tracking box.
  redDot.style.left = `${event.clientX - boxRectangle.left}px`;
  redDot.style.top = `${event.clientY - boxRectangle.top}px`;
  trackingBox.appendChild(redDot);
});
