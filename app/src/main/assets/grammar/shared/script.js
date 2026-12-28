
function __grammarInit() {
  const chapterList = document.getElementById('chapter-list');
  const bookContent = document.getElementById('book-content');
  const landingPage = document.getElementById('landing-page');
  const readerPage = document.getElementById('reader-page');
  const sidebar = document.getElementById('sidebar');
  function loadChapters() {
    if (!chapterList || typeof bookData === 'undefined') return;
    bookData.forEach((chapter, index) => {
      const li = document.createElement('li');
      li.textContent = '📖 ' + chapter.title;
      li.addEventListener('click', () => {
        loadContent(index);
        document.querySelectorAll('#chapter-list li').forEach(l => l.classList.remove('active'));
        li.classList.add('active');
        if (window.innerWidth < 768) sidebar.classList.remove('active');
      });
      chapterList.appendChild(li);
    });
  }
  function loadContent(index) {
    const chapter = bookData[index];
    let raw = chapter.content
      .replace(/https:\/\/raw\.githubusercontent\.com\/[^\s"']*\/images\/author\.jpg/g, '../shared/images/author.jpg')
      .replace(/src=(["'])images\//g, 'src=$1../shared/images/')
      .replace(/\[Image of ([^\]]+)\]/g, (m, name) =>
        '<img src="../shared/images/' + encodeURIComponent(name.trim()) + '.jpg" alt="' + name.trim() +
        '" style="width:100%;max-height:300px;object-fit:contain;border-radius:10px;margin:15px 0;border:2px solid #eee;" onerror="this.style.display=\'none\'">');
    const cta = '<div style="margin-top:40px;text-align:center"><p style="color:#666">এমএইচ অ্যাকাডেমি / MH Academy</p>' +
      '<a href="https://mh-academy-hub.vercel.app/" target="_blank" rel="noopener" class="order-btn">🎓 MH Academy-র সব ফ্রি অ্যাপ দেখুন</a></div>';
    bookContent.innerHTML = '<div class="page-content fade-in">' + raw + cta +
      '<div style="margin-top:30px;display:flex;justify-content:space-between">' +
      (index > 0 ? '<button class="primary-btn" style="padding:10px 20px;font-size:1rem" onclick="loadChapterByIndex(' + (index-1) + ')">⬅️ আগের</button>' : '<span></span>') +
      (index < bookData.length - 1 ? '<button class="primary-btn" style="padding:10px 20px;font-size:1rem" onclick="loadChapterByIndex(' + (index+1) + ')">পরের ➡️</button>' : '<p>--- সমাপ্ত ---</p>') +
      '</div></div>';
    document.querySelector('.content-area').scrollTop = 0;
    const items = document.querySelectorAll('#chapter-list li');
    if (items[index]) { items.forEach(l => l.classList.remove('active')); items[index].classList.add('active'); }
  }
  window.loadChapterByIndex = loadContent;
  const startBtn = document.getElementById('start-reading-btn');
  if (startBtn) startBtn.addEventListener('click', () => {
    landingPage.classList.add('hidden'); readerPage.classList.remove('hidden'); loadContent(0);
  });
  const t = document.getElementById('toggle-sidebar');
  if (t) t.addEventListener('click', () => sidebar.classList.add('active'));
  const c = document.getElementById('close-sidebar');
  if (c) c.addEventListener('click', () => sidebar.classList.remove('active'));
  loadChapters();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', __grammarInit); else __grammarInit();
