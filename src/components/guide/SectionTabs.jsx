// Trang gộp nhiều chủ đề: thanh tab lớn ở đầu bài, tab đang mở ghi lên địa chỉ (?tab=key) để chia sẻ link và để mục lục dựng lại theo tab.
import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { asset, onImgError } from '../../lib/img.js';

export default function SectionTabs({ tabs }) {
  const { search, hash } = useLocation();
  const nav = useNavigate();
  const bar = useRef(null);
  const key = new URLSearchParams(search).get('tab');
  const cur = Math.max(0, tabs.findIndex((t) => t.key === key));
  const Tab = tabs[cur].Comp;

  // Link từ bài khác có #muc: cuộn tới mục đó sau khi tab hiện ra.
  useEffect(() => {
    if (!hash) return;
    const id = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
    return () => clearTimeout(id);
  }, [cur, hash]);

  const go = (k) => {
    nav({ search: '?tab=' + tabs[k].key }, { replace: true });
    const top = bar.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) bar.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className='sec-tabs'>
      <div className='sec-tab-list' role='tablist' ref={bar}>
        {tabs.map((t, k) => (
          <button key={t.key} type='button' role='tab' aria-selected={k === cur} className={k === cur ? 'on' : ''} onClick={() => go(k)}>
            {t.icon && <img src={asset(t.icon)} alt='' onError={onImgError} />}
            <span>{t.label}</span>
          </button>
        ))}
      </div>
      <div className='sec-tab-panel' role='tabpanel' key={tabs[cur].key}>
        <Tab />
      </div>
    </div>
  );
}
