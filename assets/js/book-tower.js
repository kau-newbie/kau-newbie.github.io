// 홈 히어로 책 탑 애니메이션
// 페이지가 열리면 Python이 먼저 떨어지고, 스크롤을 STEP px 내릴 때마다 다음 책이 떨어진다.
// 다 쌓이면 스크롤 감지를 끄고 그대로 멈춘다. 새로고침해야 다시 실행된다.
(function () {
  'use strict';
  var tower = document.querySelector('.book-tower');
  if (!tower) return;

  var books = Array.prototype.slice.call(tower.querySelectorAll('.book'));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { tower.classList.remove('is-armed'); return; }

  var STEP = 70;   // 책 한 권당 필요한 스크롤 거리(px)
  var GAP = 230;   // 책이 연달아 떨어질 때 최소 간격(ms)
  var want = 0;
  var dropped = 0;
  var busy = false;

  function pump() {
    if (busy || dropped >= want) return;
    busy = true;
    books[dropped].classList.add('is-dropped');
    dropped++;
    setTimeout(function () { busy = false; pump(); }, GAP);
  }

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var target = Math.min(books.length, 1 + Math.floor(y / STEP));
    if (target > want) { want = target; pump(); }
    if (want >= books.length) window.removeEventListener('scroll', onScroll);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  setTimeout(onScroll, 350);
})();
