(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduce || !fine) return;

  // Hero: the 3D layers follow the pointer
  var scene = document.getElementById("scene");
  var hero = document.querySelector(".hero");
  if (scene && hero) {
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      scene.style.setProperty("--ry", (-24 + x * 30) + "deg");
      scene.style.setProperty("--rx", (12 - y * 24) + "deg");
    });
    hero.addEventListener("mouseleave", function () {
      scene.style.removeProperty("--ry");
      scene.style.removeProperty("--rx");
    });
  }

  // Cards: tilt toward the pointer
  document.querySelectorAll(".tilt").forEach(function (el) {
    el.addEventListener("mousemove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ty", (x * 10) + "deg");
      el.style.setProperty("--tx", (-y * 10) + "deg");
    });
    el.addEventListener("mouseleave", function () {
      el.style.setProperty("--ty", "0deg");
      el.style.setProperty("--tx", "0deg");
    });
  });
})();