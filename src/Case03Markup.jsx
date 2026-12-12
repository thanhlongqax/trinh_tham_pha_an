import EndingScreen from './EndingScreen.jsx';

export default function Case03Markup() {
  return (
    <>
      <section className="intro-screen case3-intro" id="introScreen">
        <img className="intro-bg" src="/case3/bg3_train.jpg" alt="Chuyến tàu cổ trên cầu sương mù" />
        <div className="intro-vignette"></div>
        <div className="intro-topbar">
          <div className="intro-badge">HỒ SƠ VỤ ÁN SỐ 03 · ĐÀ LẠT · CÔNG AN THÀNH PHỐ</div>
          <div className="intro-controls">
            <button className="hud-ghost-btn" id="btnTestVoiceIntro">🗣️ Thử giọng</button>
            <button className="hud-ghost-btn" id="btnSoundIntro">ÂM THANH: BẬT</button>
            <button className="hud-ghost-btn accent" id="btnSkipIntro">BỎ QUA</button>
          </div>
        </div>
        <div className="intro-body">
          {/* Phase 1 · Vào ca */}
          <div className="intro-phase-shift" id="phaseShift">
            <div className="shift-clock">23 : 45</div>
            <div className="shift-date">CHỦ NHẬT · 31/10/2025</div>
            <div className="shift-unit">TỔ ĐIỀU TRA HÌNH SỰ · TRỰC BAN ĐÊM SƯƠNG MÙ</div>
            <p className="shift-desc">
              Bạn là điều tra viên trực ban.<br />
              Ngoài trời sương mù dày, một chuyến tàu cổ dừng giữa khu vực đèo sập.
            </p>
            <button className="btn-cream-action" id="btnStartShift">VÀO CA TRỰC</button>
          </div>

          {/* Phase 2 · Cuộc gọi đến + nhấc máy */}
          <div className="intro-phase-ring" id="phaseRing">
            <div className="ring-emblem">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#ece5d5" strokeWidth="1.8" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div className="caller-name" id="callerNameDisplay">TỔ TRƯỞNG ĐIỀU TRA</div>
            <div className="caller-role">CƠ QUAN ĐIỀU TRA · HIỆN TRƯỜNG CHUYẾN TÀU LỮ KHÁCH HOÀNG GIA</div>
            <div className="caller-line">MÁY NỘI BỘ · HỒI CHUÔNG KHẨN</div>
            <button className="btn-cream-action" id="btnPickUpCall">NHẤC MÁY</button>
            <button className="btn-decline" id="btnDeclineCall">TỪ CHỐI</button>
          </div>

          {/* Phase 3 · Nghe báo án */}
          <div className="intro-phase-call case3-call-panel" id="phaseCall">
            <div className="call-stamp">CUỘC GỌI KHẨN · 23:56 · 31/10/2025</div>
            <div className="call-speaker" id="callSpeakerDisplay">TỔ TRƯỞNG ĐIỀU TRA</div>
            <h1 className="case3-intro-title">CHUYẾN TÀU MA ĐÊM SƯƠNG MÙ</h1>
            <p className="case3-intro-copy">
              Toa VIP số 01 khóa trong. Nạn nhân Lê Hoàng Minh đã tử vong. Mọi người nghe tiếng máy đánh chữ và giọng ho lúc 23:35,
              nhưng pháp y cho thấy nạn nhân đã chết trước đó. Đối chiếu hiện trường, lời khai, camera NVR-04, tin nhắn và vi vết.
            </p>
            <div className="call-transcript case3-call-transcript" id="callTranscript"></div>
            <div className="call-actions">
              <button className="btn-cream-action" id="btnEnterDesk" style={{ marginTop: 0 }}>MỞ BÀN CHUYÊN ÁN →</button>
              <button className="hud-ghost-btn" id="btnReplayVoice">🔊 NGHE LẠI GIỌNG BÁO ÁN</button>
            </div>
          </div>
        </div>
        <div className="intro-footer"><span>HS-03/2025 · ĐÊM LỄ SƯƠNG MÙ · MẤT ĐIỆN 23:10 – 23:22</span><span>4 KÊNH CAMERA · 4 NGHI PHẠM · 3 CHẶNG</span></div>
      </section>

      <div className="workspace case3-workspace">
        <header className="top-hud">
          <div>
            <div className="hud-unit-label">CÔNG AN THÀNH PHỐ ĐÀ LẠT · HỒ SƠ VỤ ÁN SỐ 03 (HS-03/2025)</div>
            <div className="hud-case-title">CHUYẾN TÀU MA ĐÊM SƯƠNG MÙ</div>
          </div>
          <div className="hud-right-group">
            <div className="score-box"><span>ĐIỂM</span><strong id="hudScore">1000</strong></div>
            <button className="hud-ghost-btn" id="btnTestVoiceHud">🗣️ Thử giọng</button>
            <button className="hud-ghost-btn" id="btnSoundHud">Âm thanh: Bật</button>
            <a className="hud-ghost-btn" href="#/" id="btnCatalog">DANH MỤC</a>
          </div>
        </header>

        <div className="stage-strip">
          <div className="stage-tabs-row">
            <div className="stage-pill active" id="pillStage1"><span>CHẶNG 1 · HIỆN TRƯỜNG & PHÁP Y</span><span id="pillState1">ĐANG ĐIỀU TRA</span></div>
            <div className="stage-pill" id="pillStage2"><span>CHẶNG 2 · CAMERA & LỜI KHAI</span><span id="pillState2">KHÓA</span></div>
            <div className="stage-pill" id="pillStage3"><span>CHẶNG 3 · VI VẾT & HUNG THỦ</span><span id="pillState3">KHÓA</span></div>
          </div>
          <div className="mission-banner">
            <div>
              <div className="mission-tag" id="missionTag">LỆNH GIAO · NHIỆM VỤ 1/3</div>
              <div className="mission-text" id="missionTitle">VÌ SAO KHOANG KÍN ĐÃ TỬ VONG TRƯỚC 23:55?</div>
            </div>
            <div className="mission-stats">
              <div>HỒ SƠ ĐÃ XEM <strong id="statSeen">0 / 4</strong></div>
              <div>MANH MỐI CÒN <strong id="statHints">3 / 3</strong></div>
              <div>HIỆN TẠI <strong>31/10 · 23:56</strong></div>
            </div>
          </div>
        </div>

        <div className="arena">
          <div className="board-viewport case3-board" id="boardViewport">
            <div className="board-world" id="boardWorld"><svg className="wire-svg" id="wireSvg" viewBox="0 0 2000 1260"></svg></div>
            <aside className="folder-dock">
              <div className="dock-head" id="dockHeader">HỒ SƠ CHẶNG 1 · CHƯA MỞ</div>
              <div className="dock-sub">Chọn tập bút lục để bóc niêm phong</div>
              <div className="dock-list" id="dockList"></div>
            </aside>
            <div className="board-zoom-bar">
              <button className="z-btn" id="btnZoomOut">−</button>
              <button className="z-btn" id="btnZoomReset">⛶</button>
              <button className="z-btn" id="btnZoomIn">+</button>
              <span className="z-val" id="zoomValText">84%</span>
              <button className="z-btn" id="btnClearWires" style={{ borderRight: 'none', borderLeft: '1px solid rgba(236,229,213,0.14)' }}>Gỡ chỉ đỏ</button>
            </div>
            <button className="btn-submit-stage" id="btnOpenVerdict">GỬI KẾT QUẢ CHẶNG 1</button>
          </div>
        </div>
      </div>

      <div className="hover-tooltip" id="hoverTooltip"></div>

      <div className="lightbox-mask" id="lightboxMask">
        <div className="lightbox-shell">
          <div className="lb-header"><div><div className="lb-title" id="lbTitle">TÀI LIỆU CHUYÊN ÁN</div><div className="lb-sub" id="lbSub">BẤM ESC HOẶC NỀN TỐI ĐỂ ĐÓNG</div></div><button className="hud-ghost-btn" id="btnCloseLightbox">ĐÓNG · ESC</button></div>
          <div className="lb-tabs" id="lbTabs"></div>
          <div className="lb-body" id="lbBody"></div>
        </div>
      </div>

      <div className="verdict-screen case3-verdict" id="verdictScreen">
        <div className="verdict-top"><button className="hud-ghost-btn" id="btnBackToBoard">‹ Quay lại hồ sơ</button><div className="score-box"><span>ĐIỂM HỒ SƠ</span><strong id="verdictScore">1000</strong></div></div>
        <div className="verdict-center">
          <div className="verdict-kicker" id="verdictKicker">TỔ TRƯỞNG ĐIỀU TRA · NHIỆM VỤ 1/3</div>
          <div className="verdict-q" id="verdictQuestion">CÂU HỎI ĐIỀU TRA</div>
          <div className="verdict-hint-sub" id="verdictSub">Đối chiếu chứng cứ đã thu thập trên bàn chuyên án.</div>
          <div id="verdictChoicesArea"></div>
        </div>
        <div className="verdict-bottom">
          <div className="verdict-action-row"><button className="btn-hint-box" id="btnUseHint"><div style={{ fontSize: '0.86rem', fontWeight: 700 }}>MANH MỐI <span id="hintRemainLabel">1/1</span></div><div style={{ fontSize: '0.66rem', color: '#fbbf24' }}>-100 điểm</div></button><button className="btn-confirm-verdict" id="btnConfirmVerdict">GỬI TỔ TRƯỞNG</button></div>
          <div className="verdict-penalty-note">Trả lời sai sẽ bị trừ 150 điểm nghiệp vụ.</div>
        </div>
      </div>

      <div className="verify-overlay" id="verifyOverlay"><div className="verify-kicker" id="verifyKicker">BÁO CÁO CHẶNG 1</div><div className="verify-big-text" id="verifyBigText">ĐANG ĐỐI CHIẾU HỒ SƠ</div><div className="verify-line-track"><div className="verify-line-fill" id="verifyLineFill"></div></div><div className="verify-result-badge" id="verifyResultBadge">✓ CHÍNH XÁC!</div></div>

      <EndingScreen
        caseCode="HS-03/2025"
        caseTitle="Chuyến Tàu Ma Đêm Sương Mù"
        culprit="Đỗ Bảo Vy"
        outcome="Đề nghị truy tố bị can · giết người để chiếm đoạt / tráo đổi tài sản"
        summary="Đỗ Bảo Vy tẩm viên nang Cyanide bọc sáp ong vào lõi tẩu ngà voi lúc 22:48. Khi nạn nhân châm lửa lúc 23:05, khí HCN được giải phóng khoảng 23:20. Tiếng máy đánh chữ và giọng ho lúc 23:35, cũng như đồng hồ dừng ở 23:55, là bẫy hẹn giờ giả."
        motive="Tráo đổi chiếc Ấn Ngọc Hoàng Triều thật bằng đồ giả trị giá 45 tỷ; nạn nhân chuẩn bị vạch trần lớp men hóa học và danh tính kẻ lừa đảo lúc 00:00."
        evidence={['Viên nang Cyanide bọc sáp trong lõi tẩu', 'Bluetooth phát âm thanh + bẫy đá khô dưới đồng hồ', 'Camera NVR-04 kênh 2 & kênh 4', 'AFIS 12/12 + sáp bảo tồn + tài liệu Zalo', 'Báo cáo X quang + lời khai mâu thuẫn']}
        kicker="PHÁ ÁN THÀNH CÔNG"
        title="KẾT THÚC VỤ ÁN SỐ 03"
        footerNote="Đã khớp pháp y · Camera · Lời khai · Hóa học · Đường vân"
      />

      <div className="lightbox-mask" id="finalReportMask">
        <div className="lightbox-shell">
          <div className="lb-header"><div><div className="lb-title">BẢN KẾT LUẬN ĐIỀU TRA ĐỀ NGHỊ TRUY TỐ · HS-03/2025</div><div className="lb-sub">CHUYẾN TÀU MA ĐÊM SƯƠNG MÙ · ĐỖ BẢO VY</div></div><div style={{ display: 'flex', gap: '8px' }}><button className="hud-ghost-btn accent" onClick={() => window.print()}>🖨️ IN HỒ SƠ A4</button><button className="hud-ghost-btn" id="btnCloseFinalReport">ĐÓNG</button></div></div>
          <div className="lb-body"><div className="doc-sheet" id="finalReportPrint"></div></div>
        </div>
      </div>
      <div className="toast-bar" id="toastBar"></div>
    </>
  );
}
