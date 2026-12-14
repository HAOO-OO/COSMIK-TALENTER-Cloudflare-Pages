const wheelAreas = 'psy-store-preview .retail-zone, dolly-case .case-pane';

function selectWheelArea(area) {
  const previous = document.querySelector('[data-wheel-active]');
  if (previous === area) return;
  previous?.removeAttribute('data-wheel-active');
  area?.setAttribute('data-wheel-active', '');
}

document.addEventListener('click', event => {
  const edge = event.target.closest('psy-store-preview .retail-edge');
  const area = edge
    ? edge.parentElement.querySelector(edge.classList.contains('edge-left') ? '.retail-desktop' : '.retail-mobile')
    : event.target.closest(wheelAreas);
  selectWheelArea(area?.inert ? null : area);
}, true);
