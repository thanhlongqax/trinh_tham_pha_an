const cases = [
  {
    id: 'ho-so-vu-an-2',
    number: 'Hồ sơ 02',
    code: 'HS-02/2025',
    place: 'Đà Lạt · Lâm Đồng',
    title: 'Bí Mật Phòng Kín Biệt Thự Đồi Thông',
    excerpt: 'Ông Đặng Minh Triết tử vong trong thư phòng khóa trong. CO, thuốc ngủ, camera NVR-04 và bản di chúc chỉ ra BS. Phạm Ngọc Bích.',
    image: '/case2/bg2_villa.png',
    imageAlt: 'Biệt thự đồi thông đêm mưa bão',
    stages: '3 chặng điều tra',
    evidence: 'Hồ sơ · Camera · Tin nhắn · Vi vết',
    status: 'Đang mở',
    href: '#/ho-so-vu-an-2',
  },
  {
    id: 'ho-so-vu-an-3',
    number: 'Hồ sơ 03',
    code: 'HS-03/2025',
    place: 'Đà Lạt · Chuyến tàu cổ',
    title: 'Chuyến Tàu Ma Đêm Sương Mù',
    excerpt: 'Trên toa VIP khóa trong, ông Lê Hoàng Minh tử vong. Cyanide phản ứng chậm, bẫy âm thanh và mất điện dẫn tới bị can Đỗ Bảo Vy.',
    image: '/case3/bg3_train.jpg',
    imageAlt: 'Chuyến tàu cổ trên cầu sương mù',
    stages: '3 chặng điều tra',
    evidence: 'Hiện trường · Lời khai · NVR-04 · Hóa - vật lý',
    status: 'Mới',
    href: '#/ho-so-vu-an-3',
  },
  {
    id: 'ho-so-vu-an-4',
    number: 'Hồ sơ 04',
    code: 'HS-04/2025',
    place: 'Bảo Lộc · Lâm Đồng',
    title: 'Bóng Ma Dưới Hầm Rượu Vang Cổ',
    excerpt: 'Tại Château B’Lao, ông Trần Đại Nghĩa tử vong trong hầm khóa sinh trắc. Thuốc diệt chuột không giết được; khí Nitơ hạ Oxy; kẻ thế thân + hung thủ kép là Vũ Minh Khuê.',
    image: '/case4/bg4_winery.png',
    imageAlt: 'Điền trang rượu vang và hầm ngầm Château B’Lao trong sương mù',
    stages: '5 chặng điều tra',
    evidence: '5 tập hồ sơ · Camera · Tin nhắn · Hóa học · AFIS',
    status: 'SIÊU KHÓ · MỚI',
    href: '#/ho-so-vu-an-4',
  },
];

function CaseCard({ item }) {
  return (
    <a className="dossier-card" id={item.id} href={item.href} aria-label={`Mở ${item.number}: ${item.title}`}>
      <div className="dossier-card-media">
        <img src={item.image} alt={item.imageAlt} />
        <span className="dossier-card-status">{item.status}</span>
        <span className="dossier-card-number">{item.code}</span>
      </div>
      <div className="dossier-card-body">
        <div className="dossier-card-kicker">{item.number} · {item.place}</div>
        <h3>{item.title}</h3>
        <p>{item.excerpt}</p>
        <div className="dossier-card-meta">
          <span>1 người chơi</span>
          <span>{item.stages}</span>
          <span>Miễn phí</span>
        </div>
        <div className="dossier-card-tags">{item.evidence}</div>
        <div className="dossier-card-action">MỞ HỒ SƠ <span aria-hidden="true">→</span></div>
      </div>
    </a>
  );
}

export default function CaseCatalog() {
  return (
    <div className="dossier-catalog">
      <header className="catalog-topbar">
        <a className="catalog-brand" href="#/" aria-label="DOSSIER trang chủ">
          <span className="catalog-brand-mark">D</span>
          <strong>DOSSIER</strong>
        </a>
        <nav className="catalog-nav" aria-label="Điều hướng">
          <a href="#cach-choi">Hướng dẫn</a>
          <a href="#ho-so">Hồ sơ</a>
          <a href="#ben-trong">Chứng cứ</a>
          <a href="#/ho-so-vu-an-4">Mới nhất</a>
        </nav>
        <a className="catalog-start" href="#/ho-so-vu-an-4">Bắt đầu điều tra <span aria-hidden="true">→</span></a>
      </header>

      <main>
        <section className="catalog-hero">
          <div className="catalog-hero-copy">
            <div className="catalog-kicker">HỆ THỐNG HỒ SƠ ĐIỀU TRA</div>
            <h1>Sự thật luôn ở đó.<br />Chỉ là bạn chưa nhìn thấy.</h1>
            <p>
              Tiếp cận hồ sơ, phân tích chứng cứ, đối chiếu lời khai và tự mình giải mã những vụ án bí ẩn.
              Mỗi hồ sơ là một trải nghiệm điều tra riêng, có dữ kiện hiện trường, tài liệu pháp lý, camera, tin nhắn và vi vết khoa học.
            </p>
            <div className="catalog-hero-actions">
              <a className="catalog-primary" href="#/ho-so-vu-an-4">Mở hồ sơ số 04 →</a>
              <a className="catalog-secondary" href="#cach-choi">Xem cách chơi</a>
            </div>
            <div className="catalog-hero-facts" aria-label="Đặc điểm">
              <span>Miễn phí</span><span>Chơi trên trình duyệt</span><span>1 người chơi</span><span>Nên đeo tai nghe</span>
            </div>
          </div>
          <div className="catalog-hero-art" aria-hidden="true">
            <img src="/case4/bg4_winery.png" alt="" />
            <div className="catalog-hero-stamp">SIÊU KHÓ · HỒ SƠ 04</div>
          </div>
        </section>

        <section className="catalog-section" id="cach-choi">
          <div className="catalog-section-head">
            <span>Cách chơi</span>
            <h2>3 bước. Một cuộc điều tra.</h2>
            <p>Không có hướng dẫn trong hồ sơ. Những chi tiết nhỏ, lời khai mâu thuẫn và kết quả khoa học sẽ dẫn đến sự thật.</p>
          </div>
          <div className="catalog-steps">
            <article><span>01</span><h3>Tiếp cận hồ sơ</h3><p>Bắt đầu với hiện trường, thông tin nhân vật và dữ kiện ban đầu. Mọi chi tiết đều có thể là chìa khóa.</p></article>
            <article><span>02</span><h3>Truy tìm manh mối</h3><p>Phân tích chứng cứ, đối chiếu lời khai, kết nối dữ kiện và phát hiện những điểm bất thường.</p></article>
            <article><span>03</span><h3>Khép lại vụ án</h3><p>Tổng hợp bằng chứng, xác định diễn biến và đưa ra kết luận. Bạn có tìm đúng sự thật?</p></article>
          </div>
        </section>

        <section className="catalog-section" id="ho-so">
          <div className="catalog-section-head">
            <span>Hồ sơ</span>
            <h2>Danh sách hồ sơ vụ án của tôi</h2>
            <p>Hồ sơ số 2, số 3 và số 4 đã sẵn sàng. Mỗi hồ sơ mở trải nghiệm điều tra riêng, không trộn dữ liệu giữa các vụ án.</p>
          </div>
          <div className="dossier-grid">
            {cases.map((item) => <CaseCard key={item.id} item={item} />)}
          </div>
        </section>

        <section className="catalog-section" id="ben-trong">
          <div className="catalog-section-head">
            <span>Kho chứng cứ</span>
            <h2>Mỗi tài liệu. Một mảnh ghép sự thật.</h2>
            <p>Biên bản khám nghiệm, kết luận pháp y, lời khai từng người, hình ảnh hiện trường, camera hồng ngoại, trích xuất Zalo/Messenger, kết quả hóa học và đường vân AFIS.</p>
          </div>
        </section>
      </main>

      <footer className="catalog-footer">
        <a className="catalog-brand" href="#/"><span className="catalog-brand-mark">D</span><strong>DOSSIER</strong></a>
        <span>Hồ sơ · HS-02/2025 · HS-03/2025 · HS-04/2025</span>
        <a href="#ho-so">Tất cả hồ sơ</a>
      </footer>
    </div>
  );
}
