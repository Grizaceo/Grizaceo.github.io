document.querySelectorAll(".copy").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var el = document.getElementById(btn.getAttribute("data-copy"));
    var text = el.textContent.trim();
    function selectIt() {
      var r = document.createRange(); r.selectNodeContents(el);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r);
      btn.textContent = "Selected";
    }
    try {
      navigator.clipboard.writeText(text).then(function () { btn.textContent = "Copied"; }, selectIt);
    } catch (e) { selectIt(); }
    setTimeout(function () { btn.textContent = "Copy"; }, 2000);
  });
});
