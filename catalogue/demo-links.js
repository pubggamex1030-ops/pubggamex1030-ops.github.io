// Live demo base URLs for /catalogue/5k and /catalogue/8k. Change ONLY these two lines when the demo address changes.
window.ARVEXA_DEMO = {
  "5k": "https://flavorful-stitch-exquisite.ngrok-free.dev",
  "8k": "https://flavorful-stitch-exquisite.ngrok-free.dev"
};
document.querySelectorAll('[data-demo]').forEach(function (a) {
  var base = (window.ARVEXA_DEMO[a.getAttribute('data-demo')] || '').replace(/\/+$/, '');
  if (base) a.href = base + '/' + (a.getAttribute('data-q') || '');
});
