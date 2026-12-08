(function () {
  var toggleBtn = document.getElementById('mobile-menu-btn');
  var navRail = document.getElementById('nav-rail');
  var backdrop = document.getElementById('rail-backdrop');

  function setDrawer(open) {
    if (!navRail || !toggleBtn) return;
    navRail.classList.toggle('is-open', open);
    if (backdrop) backdrop.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
  }

  if (toggleBtn && navRail) {
    toggleBtn.addEventListener('click', function () {
      var isOpen = navRail.classList.contains('is-open');
      setDrawer(!isOpen);
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', function () {
      setDrawer(false);
    });
  }

  // Professional Contact Modal
  var contactTrigger = document.getElementById('contact-trigger');
  if (contactTrigger) {
    var modalBackdrop = document.createElement('div');
    modalBackdrop.className = 'contact-modal-backdrop';
    modalBackdrop.id = 'contact-modal-backdrop';
    modalBackdrop.setAttribute('role', 'dialog');
    modalBackdrop.setAttribute('aria-modal', 'true');
    modalBackdrop.setAttribute('aria-labelledby', 'contact-modal-title');
    modalBackdrop.innerHTML =
      '<div class="contact-modal">' +
      '  <div class="contact-modal-header">' +
      '    <div>' +
      '      <span class="eyebrow" style="margin-bottom:0.25rem;">官方联络通道</span>' +
      '      <h2 id="contact-modal-title">联络我们 · 商务与技术支持</h2>' +
      '    </div>' +
      '    <button type="button" class="contact-modal-close" id="contact-modal-close" aria-label="关闭联络窗口">&times;</button>' +
      '  </div>' +
      '  <p class="contact-modal-desc">' +
      '    如需品牌收录更新、测速勘误反馈、节点评测合作或使用咨询，欢迎通过以下官方渠道直接联系 fjichang.blog 编辑团队。' +
      '  </p>' +
      '  <div class="contact-channel-list">' +
      '    <div class="contact-channel-card">' +
      '      <div class="contact-channel-info">' +
      '        <span class="contact-channel-label">Gmail 官方邮箱</span>' +
      '        <span class="contact-channel-value">xintangtang888@gmail.com</span>' +
      '      </div>' +
      '      <div class="contact-channel-actions">' +
      '        <button type="button" class="btn-sm btn-sm-ghost" data-copy="xintangtang888@gmail.com">复制</button>' +
      '        <a class="btn-sm btn-sm-primary" href="mailto:xintangtang888@gmail.com">发送邮件</a>' +
      '      </div>' +
      '    </div>' +
      '    <div class="contact-channel-card">' +
      '      <div class="contact-channel-info">' +
      '        <span class="contact-channel-label">Telegram 即时沟通</span>' +
      '        <span class="contact-channel-value">@xintangtang</span>' +
      '      </div>' +
      '      <div class="contact-channel-actions">' +
      '        <button type="button" class="btn-sm btn-sm-ghost" data-copy="@xintangtang">复制</button>' +
      '        <a class="btn-sm btn-sm-primary" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow">打开 Telegram</a>' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="contact-modal-foot">' +
      '    <span>常规响应时间：24 小时内</span>' +
      '    <span>fjichang.blog 编辑部</span>' +
      '  </div>' +
      '</div>';

    document.body.appendChild(modalBackdrop);

    var closeBtn = document.getElementById('contact-modal-close');

    function openContactModal() {
      modalBackdrop.classList.add('is-open');
      contactTrigger.setAttribute('aria-expanded', 'true');
    }

    function closeContactModal() {
      modalBackdrop.classList.remove('is-open');
      contactTrigger.setAttribute('aria-expanded', 'false');
    }

    contactTrigger.addEventListener('click', openContactModal);
    if (closeBtn) closeBtn.addEventListener('click', closeContactModal);
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeContactModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
        closeContactModal();
      }
    });

    var copyBtns = modalBackdrop.querySelectorAll('[data-copy]');
    copyBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy') || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            var old = btn.textContent;
            btn.textContent = '已复制';
            setTimeout(function () { btn.textContent = old; }, 1500);
          });
        } else {
          var ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          var old = btn.textContent;
          btn.textContent = '已复制';
          setTimeout(function () { btn.textContent = old; }, 1500);
        }
      });
    });
  }

  // Offline Local Search
  var searchForm = document.getElementById('search-form');
  var searchInput = document.getElementById('search-input');
  var statusEl = document.getElementById('search-status');
  var resultsEl = document.getElementById('search-results');

  if (searchForm && searchInput && statusEl && resultsEl && Array.isArray(window.SITE_SEARCH_INDEX)) {
    function escapeHtml(text) {
      return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function runSearch(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        statusEl.textContent = '输入关键词开始检索全站内容。';
        resultsEl.innerHTML = '';
        return;
      }

      var terms = q.split(/\s+/).filter(Boolean);
      var matched = window.SITE_SEARCH_INDEX.filter(function (item) {
        var haystack = (
          item.title + ' ' +
          item.description + ' ' +
          item.section + ' ' +
          item.category + ' ' +
          item.tags.join(' ')
        ).toLowerCase();
        return terms.every(function (t) {
          return haystack.indexOf(t) !== -1;
        });
      });

      statusEl.textContent = '共找到 ' + matched.length + ' 条与「' + query.trim() + '」相关的结果：';
      if (matched.length === 0) {
        resultsEl.innerHTML =
          '<div class="notice-box">未找到匹配内容，建议尝试更简短的关键词，或通过左侧导航树浏览各栏目。</div>';
        return;
      }

      resultsEl.innerHTML =
        '<ul class="feed-list">' +
        matched
          .map(function (item) {
            return (
              '<li class="feed-item">' +
              '<div class="feed-meta">' +
              '<span class="pill">' + escapeHtml(item.section) + '</span>' +
              '<span>' + escapeHtml(item.category) + '</span>' +
              '<span>更新于 ' + escapeHtml(item.updatedDate) + '</span>' +
              '</div>' +
              '<h3><a href="' + escapeHtml(item.url) + '">' + escapeHtml(item.title) + '</a></h3>' +
              '<p>' + escapeHtml(item.description) + '</p>' +
              '</li>'
            );
          })
          .join('') +
        '</ul>';
    }

    var params = new URLSearchParams(window.location.search);
    var initialQuery = params.get('q') || '';
    if (initialQuery) {
      searchInput.value = initialQuery;
      runSearch(initialQuery);
    }

    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = searchInput.value || '';
      if (window.location.protocol !== 'file:') {
        var nextUrl = q.trim() ? 'search.html?q=' + encodeURIComponent(q.trim()) : 'search.html';
        window.history.replaceState({}, '', nextUrl);
      }
      runSearch(q);
    });
  }
})();
