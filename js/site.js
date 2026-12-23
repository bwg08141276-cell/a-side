(function () {
  var papers = window.PAPERS || [];
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // 첫 화면의 논문 목록
  var list = document.getElementById("contents");
  if (list) {
    list.textContent = "";
    papers.forEach(function (p) {
      var li = el("li"), a = el("a"), mid = el("div"), src = el("div", "src");
      a.href = "papers/" + p.id + ".html";
      a.append(el("div", "yr", p.year), mid, src);
      var h = el("h3", "", p.title);
      h.lang = "en";
      mid.append(h, el("p", "ko", p.ko), el("p", "by", p.authors + ". " + p.journal), el("p", "about", p.about));
      src.append(el("b", "", p.basis), p.basisNote);
      li.append(a);
      list.append(li);
    });
    var n = document.getElementById("count");
    if (n) n.textContent = papers.length + "편";
  }

  // 문서 아래의 이전/다음 논문
  var pager = document.querySelector(".pager");
  if (pager) {
    var i = papers.findIndex(function (p) { return p.id === pager.dataset.id; });
    [[i - 1, "이전 논문"], [i + 1, "다음 논문"]].forEach(function (x) {
      var p = i < 0 ? null : papers[x[0]];
      if (!p) return;
      var a = el("a", x[0] > i ? "next" : "", x[1]);
      a.href = p.id + ".html";
      a.append(el("b", "", p.title));
      pager.append(a);
    });
  }

  // 표를 휴대폰에서 세로로 쌓을 때 쓸 항목 이름
  document.querySelectorAll("table.stack").forEach(function (t) {
    var heads = t.tHead.rows[0].cells;
    Array.prototype.forEach.call(t.tBodies[0].rows, function (r) {
      Array.prototype.forEach.call(r.cells, function (c, k) { if (k) c.dataset.l = heads[k].textContent; });
    });
  });

  // 인용 정보 복사
  document.querySelectorAll("button[data-copy]").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      var node = document.getElementById(b.dataset.copy);
      function done(t) { b.textContent = t; setTimeout(function () { b.textContent = label; }, 1800); }
      function fallback() {
        var r = document.createRange(), s = getSelection();
        r.selectNodeContents(node); s.removeAllRanges(); s.addRange(r);
        done("선택했습니다. 길게 눌러 복사하세요");
      }
      if (!navigator.clipboard) return fallback();
      navigator.clipboard.writeText(node.textContent.trim()).then(function () { done("복사했습니다"); }, fallback);
    });
  });
})();
