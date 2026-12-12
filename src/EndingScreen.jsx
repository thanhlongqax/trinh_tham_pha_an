export default function EndingScreen({
  kicker = 'PHÁ ÁN THÀNH CÔNG',
  title = 'KẾT THÚC VỤ ÁN',
  caseCode = 'HS-02/2025',
  caseTitle = 'Bí Mật Phòng Kín Biệt Thự Đồi Thông',
  culprit = 'BS. Phạm Ngọc Bích',
  outcome = 'Đề nghị truy tố bị can',
  summary = 'BS. Phạm Ngọc Bích chuốc Zolpidem vào trà lúc 22:02; khi nạn nhân chốt cửa, đã kết nối khí CO từ máy phát điện tầng hầm vào khe thông gió. Nguyên nhân tử vong được kết luận là ngộ độc CO trong trạng thái ức chế thần kinh trung ương do Zolpidem.',
  motive = 'Lập hợp đồng khống rút ruột 6,2 tỷ đồng; chuẩn bị hủy quyền quản lý Quỹ từ thiện Đồi Thông 45 tỷ đồng.',
  evidence = ['Camera NVR-04 · Kênh 3 & Kênh 4', 'Vi vết Nitrile xanh + vân tay', 'Lọ RX 100 mg + bột trắng', 'Bản thảo di chúc + dữ liệu Zalo'],
  reportButtonLabel = 'XEM BẢN KẾT LUẬN →',
  replayButtonLabel = 'CHƠI LẠI',
  closeButtonLabel = 'ĐÓNG',
  footerNote = 'Đã đối chiếu bằng chứng · Kết luận điều tra đề nghị truy tố',
  totalStages = 3,
}) {
  return (
    <div className="verdict-screen ending-screen" id="endingScreen" aria-hidden="true">
      <div className="ending-shell">
        <header className="ending-header">
          <div className="ending-heading-group">
            <div className="ending-emblem" aria-hidden="true">
              <span>✓</span>
            </div>
            <div className="ending-heading-copy">
              <div className="verdict-kicker ending-kicker" id="endingKicker">{kicker}</div>
              <h1 className="verdict-q ending-title" id="endingTitle">{title}</h1>
              <p className="verdict-hint-sub ending-case" id="endingCase">
                <span>{caseCode}</span>
                <span aria-hidden="true">·</span>
                <span>{caseTitle}</span>
              </p>
            </div>
          </div>

          <div className="ending-header-side">
            <div className="score-box ending-score-box">
              <span>ĐIỂM HỒ SƠ</span>
              <strong id="endingScore">1000</strong>
            </div>
            <button className="hud-ghost-btn ending-close-btn" id="btnEndingClose">{closeButtonLabel}</button>
          </div>
        </header>

        <main className="ending-main">
          <section className="ending-grid" aria-label="Kết quả điều tra">
            <div className="ending-stat ending-stat-primary">
              <span>CHẶNG ĐÃ PHÁ</span>
              <strong id="endingStage">3 / {totalStages}</strong>
            </div>
            <div className="ending-stat">
              <span>BỊ CAN</span>
              <strong id="endingCulprit">{culprit}</strong>
            </div>
            <div className="ending-stat">
              <span>KẾT QUẢ</span>
              <strong id="endingOutcome">{outcome}</strong>
            </div>
            <div className="ending-stat">
              <span>MANH MỐI ĐÃ DÙNG</span>
              <strong id="endingHints">0 / 3</strong>
            </div>
          </section>

          <section className="ending-summary" id="endingSummary" aria-label="Phân tích kết luận">
            <article className="ending-card ending-card-wide">
              <div className="ending-section-label">Cơ chế & diễn biến</div>
              <p>{summary}</p>
            </article>

            <article className="ending-card">
              <div className="ending-section-label">Động cơ</div>
              <p>{motive}</p>
            </article>

            <article className="ending-card">
              <div className="ending-section-label">Chuỗi chứng cứ khóa chặt</div>
              <ul id="endingEvidence">
                {evidence.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          </section>
        </main>

        <footer className="verdict-bottom ending-bottom">
          <div className="ending-footer-note">{footerNote}</div>
          <div className="verdict-action-row ending-action-row">
            <button className="hud-ghost-btn ending-replay-btn" id="btnEndingReplay">{replayButtonLabel}</button>
            <button className="btn-confirm-verdict ending-report-btn" id="btnEndingReport">{reportButtonLabel}</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
