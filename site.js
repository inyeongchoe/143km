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
      li.appendChild(a);
      grid.appendChild(figure(src, name, id));
    } else {
      li.textContent = name;
    }
    names.appendChild(li);
  });

  var gallery = document.getElementById('gallery');
  if (gallery) {
    (d.gallery || []).forEach(function (src) {
      gallery.appendChild(figure(src));
    });
  }

  /* 사진에 마우스를 올리면 커지는데, 화면 가장자리 사진은 안쪽으로 커지게 기준점을 맞춤 */
  document.querySelectorAll('.grid img').forEach(function (img) {
    img.addEventListener('mouseenter', function () {
      var r = img.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
      var x = r.left < W * 0.25 ? 'left' : (r.right > W * 0.75 ? 'right' : 'center');
      var y = r.top < H * 0.25 ? 'top' : (r.bottom > H * 0.75 ? 'bottom' : 'center');
      img.style.transformOrigin = x + ' ' + y;
    });
  });
})();
