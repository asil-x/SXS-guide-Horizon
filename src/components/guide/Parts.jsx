// Bài dài (bài build class) chia thành các phần: cột bong bóng dọc bên trái (dính khi cuộn),
// toàn bộ nội dung hiện đủ bên phải; bấm bong bóng để cuộn tới phần đó.
//   <Parts>
//     <Part id="builds" title="Build theo tier" desc="Meta, PvP từng tier" icon="...">...</Part>
//   </Parts>
import { Children, isValidElement, useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n/index.jsx';
import { asset, onImgError } from '../../lib/img.js';

export function Parts({ children }) {
  const t = useT();
  const parts = Children.toArray(children).filter(isValidElement);
  const [cur, setCur] = useState(parts[0]?.props.id);
  const nav = useRef(null);

  // Đánh dấu phần đang đọc khi cuộn.
  useEffect(() => {
    const els = parts.map((p) => document.getElementById(p.props.id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (vis[0]) setCur(vis[0].target.id);
    }, { rootMargin: '-90px 0px -60% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  // Điện thoại: giữ bong bóng đang chọn trong vùng nhìn thấy của thanh cuộn ngang.
  useEffect(() => {
    const b = nav.current?.querySelector('.on');
    const n = nav.current;
    if (b && n && n.scrollWidth > n.clientWidth) n.scrollTo({ left: b.offsetLeft - n.clientWidth / 2 + b.clientWidth / 2, behavior: 'smooth' });
  }, [cur]);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(history.state, '', location.pathname + location.search + '#' + id);
  };

  return (
    <div className='parts'>
      <aside className='parts-side'>
        <div className='parts-label'>{t('parts.pick')}</div>
        <nav className='part-hub' ref={nav}>
          {parts.map((p) => (
            <button key={p.props.id} type='button' className={'part-bubble' + (p.props.id === cur ? ' on' : '')} onClick={() => go(p.props.id)}>
              <span className='pb-icon'>{p.props.icon && <img src={asset(p.props.icon)} alt='' loading='lazy' onError={onImgError} />}</span>
              <span className='pb-text'>
                <b>{p.props.title}</b>
                {p.props.desc && <small>{p.props.desc}</small>}
              </span>
            </button>
          ))}
        </nav>
      </aside>
      <div className='parts-body'>
        {parts.map((p) => (
          <section key={p.props.id} id={p.props.id} className='part-panel'>
            <h2 className='part-title'>
              {p.props.icon && <img src={asset(p.props.icon)} alt='' onError={onImgError} />}
              {p.props.title}
            </h2>
            {p.props.children}
          </section>
        ))}
      </div>
    </div>
  );
}

export function Part({ children }) {
  return <>{children}</>;
}
