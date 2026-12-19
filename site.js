/* 143km — 연도 페이지에서 참여자 목록과 사진을 그려주는 스크립트.
   이 파일은 고칠 필요 없음. 내용은 각 연도 페이지 아래쪽 PAGE 목록에서 수정. */
(function () {
  var d = window.PAGE;
  if (!d) return;

  function figure(src, caption, id) {
    var f = document.createElement('figure');
    if (id) f.id = id;
    var img = document.createElement('img');
    img.src = src;
    img.alt = caption || '';
    img.loading = 'lazy';
    img.decoding = 'async';
    f.appendChild(img);
    if (caption) {
      var c = document.createElement('figcaption');
      c.textContent = caption;
      f.appendChild(c);
    }
    return f;
  }

  var names = document.getElementById('names');
  var grid = document.getElementById('grid');

  (d.venues || []).forEach(function (v) {
    grid.appendChild(figure(v[1], v[0]));
  });

  (d.works || []).forEach(function (w, i) {
    var name = w[0], src = w[1], id = 'w' + (i + 1);
    var li = document.createElement('li');
    if (src) {
      var a = document.createElement('a');
      a.href = '#' + id;
      a.textContent = name;
      a.dataset.src = src;
      li.appendChild(a);
      grid.appendChild(figure(src, name, id));
    } else {
      li.textContent = name;
    }
    names.appendChild(li);
  });

  /* 이름에 마우스를 올리면 사진을 크게 보여줌 (마우스 있는 기기에서만) */
  if (window.matchMedia('(hover: hover)').matches) {
    var pv = document.createElement('img');
    pv.className = 'hover-preview';
    pv.alt = '';
    document.body.appendChild(pv);

    var last = null;
    function place(e) {
      if (e) last = e; else e = last;
      if (!e) return;
      var w = pv.offsetWidth, h = pv.offsetHeight, gap = 24;
      var x = e.clientX + gap, y = e.clientY + gap;
      if (x + w > window.innerWidth - 10) x = e.clientX - w - gap;
      if (y + h > window.innerHeight - 10) y = window.innerHeight - h - 10;
      pv.style.left = Math.max(10, x) + 'px';
      pv.style.top = Math.max(10, y) + 'px';
    }
    names.querySelectorAll('a[data-src]').forEach(function (a) {
      a.addEventListener('mouseenter', function (e) {
        pv.src = a.dataset.src;
        pv.classList.add('show');
        place(e);
      });
      a.addEventListener('mousemove', place);
      a.addEventListener('mouseleave', function () { pv.classList.remove('show'); });
    });
    pv.addEventListener('load', function () { place(); });
  }

  var gallery = document.getElementById('gallery');
  if (gallery) {
    (d.gallery || []).forEach(function (src) {
      gallery.appendChild(figure(src));
    });
  }
})();
