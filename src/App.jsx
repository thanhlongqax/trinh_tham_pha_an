import { useEffect, useState } from 'react';
import CaseInvestigation from './CaseInvestigation.jsx';
import CaseCatalog from './CaseCatalog.jsx';
import Case02Markup from './Case02Markup.jsx';
import Case03Markup from './Case03Markup.jsx';
import Case04Markup from './Case04Markup.jsx';
import { initCase02 } from './case02Original.js';
import { initCase03 } from './case03Original.js';
import { initCase04 } from './case04Original.js';

function getRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (['ho-so-vu-an-2', 'ho-so-vu-an-02', 'case-02', 'case-2', 'ho-so-vu-an-02.html'].includes(raw)) return 'case02';
  if (['ho-so-vu-an-3', 'ho-so-vu-an-03', 'case-03', 'case-3', 'ho-so-vu-an-03.html'].includes(raw)) return 'case03';
  if (['ho-so-vu-an-4', 'ho-so-vu-an-04', 'case-04', 'case-4', 'case4', 'ho-so-vu-an-04.html'].includes(raw)) return 'case04';
  return 'catalog';
}

export default function App() {
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    if (route === 'case02') document.title = 'HỒ SƠ VỤ ÁN SỐ 02 · Bí Mật Phòng Kín Biệt Thự Đồi Thông';
    else if (route === 'case03') document.title = 'HỒ SƠ VỤ ÁN SỐ 03 · Chuyến Tàu Ma Đêm Sương Mù';
    else if (route === 'case04') document.title = 'HỒ SƠ VỤ ÁN SỐ 04 · Bóng Ma Dưới Hầm Rượu Vang Cổ';
    else document.title = 'DOSSIER · Hồ sơ vụ án';
  }, [route]);

  useEffect(() => {
    const updateRoute = () => {
      setRoute(getRoute());
      requestAnimationFrame(() => {
        document.querySelector('.dossier-catalog')?.scrollTo({ top: 0 });
      });
    };
    window.addEventListener('hashchange', updateRoute);
    return () => window.removeEventListener('hashchange', updateRoute);
  }, []);

  if (route === 'case02') return <CaseInvestigation markup={Case02Markup} initCase={initCase02} />;
  if (route === 'case03') return <CaseInvestigation markup={Case03Markup} initCase={initCase03} />;
  if (route === 'case04') return <CaseInvestigation markup={Case04Markup} initCase={initCase04} />;
  return <CaseCatalog />;
}
