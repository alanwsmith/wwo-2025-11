function setProp(key, value) {
  document.documentElement.style.setProperty(key, value);
}

function setPx(key, value) {
  document.documentElement.style.setProperty(key, `${value}px`);
}

function lerpIt(a, b, ratio) {
  return a + ratio * (b - a);
}

window.Camera = class {
  bittyInit() {
    this.firstShotTaken = false;
  }

  init(event, el) {
    const t = event.target;
    setPx(`--frame-width`, t.dataset.width);
    setPx(`--frame-height`, t.dataset.height);
    const splitWidth = Math.round(t.dataset.width / 2);
    const splitHeight = Math.round(t.dataset.height / 2);
    document.addEventListener("mousemove", (event) => {
      const zoomX = Math.max(
        splitWidth,
        Math.min(
          event.pageX - this.api.offsetLeft,
          el.getBoundingClientRect().width - splitWidth,
        ),
      ) - splitWidth;
      setPx(`--frame-left`, zoomX);
      const zoomY = Math.max(
        splitHeight,
        Math.min(
          event.pageY - this.api.offsetTop,
          el.getBoundingClientRect().height - splitHeight,
        ),
      ) - splitHeight;
      setPx(`--frame-top`, zoomY);
    });

    document.addEventListener("click", (event) => {
      setProp(`--picture-visibility`, `visible`);
      const zoomX = Math.max(
        splitWidth,
        Math.min(
          event.pageX - this.api.offsetLeft,
          el.getBoundingClientRect().width - splitWidth,
        ),
      ) - splitWidth;
      const zoomY = Math.max(
        splitHeight,
        Math.min(
          event.pageY - this.api.offsetTop,
          el.getBoundingClientRect().height - splitHeight,
        ),
      ) - splitHeight;
      const bgX = lerpIt(0, el.naturalWidth, zoomX / el.clientWidth) * -1;
      const bgY = lerpIt(0, el.naturalHeight, zoomY / el.clientHeight) *
        -1;
      setPx(`--picture-x`, bgX);
      setPx(`--picture-y`, bgY);
    });
  }
};
