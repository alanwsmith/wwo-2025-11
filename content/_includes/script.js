function setPx(key, value) {
  document.documentElement.style.setProperty(key, `${value}px`);
}

window.Camera = class {
  init(event, el) {
    const splitWidth = Math.round(event.target.dataset.width / 2);
    const splitHeight = Math.round(event.target.dataset.height / 2);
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
  }

  //const bgX = lerpIt(0, el.naturalWidth, zoomX / this.api.clientWidth) * -1;
  //const bgY = lerpIt(0, el.naturalHeight, zoomY / this.api.clientHeight) * -1;
  //setPx(`--zoomed-bg-x`, bgX);
  //setPx(`--zoomed-bg-y`, bgY);
};
