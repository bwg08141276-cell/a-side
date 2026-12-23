/* 글(#source)을 읽어 종이 크기에 맞게 여러 쪽으로 나눕니다. */
(function () {
  var main = document.getElementById("pages"), source = document.getElementById("source");
  var blocks = Array.prototype.slice.call(source.querySelector(".text").children);
  var note = source.querySelector(".foot1");
  var text, count, width;

  function make(tag, cls, str) {
    var e = document.createElement(tag);
    e.className = cls;
    if (str != null) e.textContent = str;
    return e;
  }
  function newPage() {
    count++;
    var page = make("section", "page " + (count === 1 ? "first " : "") + (count % 2 ? "odd" : "even"));
    page.setAttribute("aria-label", count + "쪽");
    if (count > 1) page.append(make("div", "head", count % 2 ? main.dataset.right : main.dataset.left));
    text = make("div", "text");
    page.append(text);
    if (count === 1) page.append(note.cloneNode(true));
    page.append(make("div", "num", count));
    main.append(page);
  }
  function fits(spare) {
    var last = text.lastElementChild;
    return !last || last.getBoundingClientRect().bottom <= text.getBoundingClientRect().bottom + 0.5 - (spare || 0);
  }
  function isHead(e) { return e && (/^H[23]$/.test(e.tagName) || /abstitle|entitle/.test(e.className)); }

  // 문단 p 의 앞 n 글자(front) 또는 나머지를 복제
  function part(p, n, front) {
    var r = document.createRange(), w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), t, left = n;
    r.selectNodeContents(p);
    while ((t = w.nextNode())) {
      if (left <= t.length) { front ? r.setEnd(t, left) : r.setStart(t, left); break; }
      left -= t.length;
    }
    var c = p.cloneNode(false);
    c.append(r.cloneContents());
    if (front) c.classList.add("cut");
    else { c.classList.add("cont"); c.removeAttribute("id"); }
    return c;
  }
  function split(p, spare) {
    var s = p.textContent, lo = 0, hi = s.length, mid, c;
    while (lo < hi) {
      mid = (lo + hi + 1) >> 1;
      c = part(p, mid, true);
      text.append(c);
      if (fits(spare)) lo = mid; else hi = mid - 1;
      c.remove();
    }
    // 영어 단어나 숫자, 문장부호 앞에서 끊기지 않게 뒤로 물림
    while (lo > 0 && (/[A-Za-z0-9.,(\u2060-]/.test(s[lo - 1]) && /[A-Za-z0-9.,)\u2060-]/.test(s[lo]) || /[.,)\u2060]/.test(s[lo]) || s[lo - 1] === "(")) lo--;
    // 다음 쪽에 한 줄만 남으면 한 줄을 더 넘기고, 이 쪽에 두 줄도 안 남으면 통째로 넘김
    if (s.length - lo < 36 && !spare) return split(p, parseFloat(getComputedStyle(document.body).lineHeight));
    if (lo < 45) return null;
    return [part(p, lo, true), part(p, lo, false)];
  }
  function place(b) {
    text.append(b);
    if (fits()) return;
    b.remove();
    var two = b.tagName === "P" && !/ref|end|kw|title/.test(b.className) ? split(b) : null;
    if (two) {
      text.append(two[0]);
      newPage();
      place(two[1]);
      return;
    }
    // 제목이 쪽 끝에 홀로 남지 않도록 함께 넘김
    var carry = [];
    while (isHead(text.lastElementChild)) { carry.unshift(text.lastElementChild); text.lastElementChild.remove(); }
    if (!text.children.length) { carry.concat(b).forEach(function (e) { text.append(e); }); return; }
    newPage();
    carry.forEach(function (e) { text.append(e); });
    text.append(b);
    if (!fits() && b.tagName === "P" && !/ref|end|kw|title/.test(b.className)) { b.remove(); place(b); }
  }
  function build() {
    var ratio = scrollY / Math.max(1, document.documentElement.scrollHeight);
    width = main.getBoundingClientRect().width;
    main.textContent = "";
    count = 0;
    newPage();
    blocks.forEach(function (b) { place(b.cloneNode(true)); });
    if (isHead(text.lastElementChild)) text.lastElementChild.remove();
    scrollTo(0, ratio * document.documentElement.scrollHeight);
  }

  function start() {
    build();
    var t = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (t) t.scrollIntoView({ block: "center" });
    var timer;
    addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (Math.abs(main.getBoundingClientRect().width - width) > 1) build();
      }, 150);
    });
  }
  // 글꼴이 준비된 뒤에 나눠야 줄 수가 맞음. 늦으면 먼저 나누고 다시 맞춤
  var ready = Promise.all(["400 16px 'ASide Batang'", "700 16px 'ASide Batang'", "400 16px 'ASide Dotum'"].map(function (f) {
    return document.fonts.load(f, "가");
  })).catch(function () {}).then(function () { return document.fonts.ready; });
  var started = false;
  function go() { if (!started) { started = true; start(); } else build(); }
  var wait = setTimeout(go, 2500);
  ready.then(function () { clearTimeout(wait); go(); });

  // 인용을 누르면 해당 참고문헌이 화면 가운데에 오게 함
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#r-"]');
    if (!a) return;
    var t = document.getElementById(a.hash.slice(1));
    if (t) setTimeout(function () { t.scrollIntoView({ block: "center" }); }, 0);
  });
})();
