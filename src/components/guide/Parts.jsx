// Chia một bài dài (bài build class) thành các "bong bóng": người xem chọn phần mình quan tâm,
// chỉ phần đó hiện ra thay vì cả trang chữ.
//   <Parts>
//     <Part id="builds" title="Build theo tier" desc="Meta, PvP từng tier" icon="..." main>...</Part>
//   </Parts>
// Mọi phần vẫn nằm trong trang (ẩn bằng hidden), nên link #id tới phần hay tiêu đề con bên trong vẫn mở đúng.
import { Children, isValidElement, useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n/index.jsx';
import { asset, onImgError } from '../../lib/img.js';

export function Parts({ children }) {
  const t = useT();
  const parts = Children.toArray(children).filter(isValidElement);
  const start = Math.max(0, parts.findIndex((p) => p.props.main));
  const [cur, setCur] = useState(start);
  const hub = useRef(null);
  const box = useRef(null);

  // Mở theo #id trên địa chỉ: id của một phần, hoặc id của tiêu đề nằm trong phần đó.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const k = parts.findIndex((p) => p.props.id === id);
    const el = k < 0 && document.getElementById(id);
    const owner = el && el.closest('[data-part]');
    const n = k >= 0 ? k : owner ? parts.findIndex((p) => p.props.id === owner.dataset.part) : -1;
    if (n < 0) return;
    setCur(n);
    const tm = setTimeout(() => (k >= 0 ? box.current : document.getElementById(id))?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250);
    return () => clearTimeout(tm);
  }, []);

  const pick = (k, scroll = true) => {
    setCur(k);
    history.replaceState(history.state, '', location.pathname + location.search + '#' + parts[k].props.id);
    if (!scroll) return;
    // Chỉ cuộn khi phần vừa mở nằm khuất dưới màn hình (điện thoại) hoặc đang ở quá xa phía dưới.
    requestAnimationFrame(() => {
      const top = box.current?.getBoundingClientRect().top ?? 0;
      if (top > window.innerHeight * 0.6 || top < 0) box.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };
  const toHub = () => hub.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const prev = parts[cur - 1];
  const next = parts[cur + 1];

  return (
    <div className='parts'>
      <div className='parts-label' ref={hub}>{t('parts.pick')}</div>
      <nav className='part-hub'>
        {parts.map((p, k) => (
          <button key={p.props.id} type='button' className={'part-bubble' + (k === cur ? ' on' : '')} aria-pressed={k === cur} onClick={() => pick(k)}>
            <span className='pb-icon'>{p.props.icon && <img src={asset(p.props.icon)} alt='' loading='lazy' onError={onImgError} />}</span>
            <span className='pb-text'>
              <b>{p.props.title}</b>
              {p.props.desc && <small>{p.props.desc}</small>}
            </span>
          </button>
        ))}
      </nav>
      <div className='part-box' ref={box}>
        {parts.map((p, k) => (
          <section key={p.props.id} id={p.props.id} data-part={p.props.id} className='part-panel' hidden={k !== cur}>
            <h2 className='part-title'>
              {p.props.icon && <img src={asset(p.props.icon)} alt='' onError={onImgError} />}
              {p.props.title}
            </h2>
            {p.props.children}
          </section>
        ))}
        <div className='part-foot'>
          {prev ? <button type='button' onClick={() => pick(cur - 1)}>← {prev.props.title}</button> : <span />}
          <button type='button' className='part-up' onClick={toHub}>{t('parts.top')}</button>
          {next ? <button type='button' onClick={() => pick(cur + 1)}>{next.props.title} →</button> : <span />}
        </div>
      </div>
    </div>
  );
}

export function Part({ children }) {
  return <>{children}</>;
}
