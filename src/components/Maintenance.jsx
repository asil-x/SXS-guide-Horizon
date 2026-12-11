// Thông báo "đang cập nhật lại hướng dẫn" (trang chủ và các bài đang tạm ẩn).
import { Link } from 'react-router-dom';
import { useT } from '../i18n/index.jsx';
import { useGuides } from '../lib/site.js';

export default function Maintenance({ home = false, title }) {
  const t = useT();
  const { guidesIn } = useGuides();
  const tools = guidesIn('tool');
  return (
    <section className={'maint' + (home ? '' : ' maint-page')}>
      <h2>{t('mt.title')}</h2>
      <p>{title ? t('mt.page', { x: title }) : t('mt.text')}</p>
      {!home && (
        <div className='maint-actions'>
          {tools.map((g) => <Link key={g.slug} className='btn' to={'/guides/' + g.slug}>{g.short || g.title}</Link>)}
          <Link className='btn primary' to='/'>{t('mt.home')}</Link>
        </div>
      )}
    </section>
  );
}
