import EndingScreen from './EndingScreen.jsx';

export default function Case04Markup() {
  return (
    <>
      <section className="intro-screen case4-intro" id="introScreen">
        <img className="intro-bg" src="/case4/bg4_winery.png" alt="Điền trang rượu vang và hầm ngầm Château B'Lao" />
        <div className="intro-vignette"></div>
        <div className="intro-topbar">
          <div className="intro-badge">HỒ SƠ VỤ ÁN SỐ 04 · HS-04/2025 · PC02 · LÂM ĐỒNG</div>
          <div className="intro-controls"><button className="hud-ghost-btn" id="btnTestVoiceIntro">🗣️ Thử giọng</button><button className="hud-ghost-btn" id="btnSoundIntro">ÂM THANH: BẬT</button><button className="hud-ghost-btn accent" id="btnSkipIntro">BỎ QUA</button></div>
        </div>
        <div className="intro-body">
          <div className="intro-phase-shift" id="phaseShift"><div className="shift-clock">00 : 10</div><div className="shift-date">CHỦ NHẬT · 15/11/2025</div><div className="shift-unit">TỔ ĐIỀU TRA HÌNH SỰ · ĐÊM KHUI RƯỢU VANG 50 NĂM</div><p className="shift-desc">Bạn trực ban hiện trường.<br />Sương mù trên đồi nho, hầm sinh trắc khóa trong, còi O₂ báo động.</p><button className="btn-cream-action" id="btnStartShift">VÀO CA TRỰC</button></div>
          <div className="intro-phase-ring" id="phaseRing"><div className="ring-emblem"><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#ece5d5" strokeWidth="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg></div><div className="caller-name" id="callerNameDisplay">TỔ TRƯỞNG ĐIỀU TRA</div><div className="caller-role">PHÒNG CẢNH SÁT HÌNH SỰ · CHÂTEAU B'LAO</div><div className="caller-line">MÁY NỘI BỘ · HỒI CHUÔNG KHẨN</div><button className="btn-cream-action" id="btnPickUpCall">NHẤC MÁY</button><button className="btn-decline" id="btnDeclineCall">TỪ CHỐI</button></div>
          <div className="intro-phase-call case4-call-panel" id="phaseCall"><div className="call-stamp">CUỘC GỌI KHẨN · 00:10 · 15/11/2025</div><div className="call-speaker" id="callSpeakerDisplay">TỔ TRƯỞNG ĐIỀU TRA</div><h1 className="case4-intro-title">BÓNG MA DƯỚI HẦM RƯỢU VANG CỔ</h1><div className="call-transcript" id="callTranscript"></div><div className="call-actions"><button className="btn-cream-action" id="btnEnterDesk" style={{ marginTop: 0 }}>MỞ BÀN CHUYÊN ÁN →</button><button className="hud-ghost-btn" id="btnReplayVoice">🔊 NGHE LẠI GIỌNG BÁO ÁN</button></div></div>
        </div>
        <div className="intro-footer"><span>HS-04/2025 · HẦM SỐ 03 · KHÍ NITƠ N₂ + O₂ THẤP + KẺ THẾ THÂN</span><span>4 KÊNH CAMERA · 4 NGHI PHẠM · 5 CHẶNG</span></div>
      </section>

      <div className="workspace case4-workspace">
        <header className="top-hud"><div><div className="hud-unit-label">CÔNG AN TỈNH LÂM ĐỒNG · PC02 · HỒ SƠ VỤ ÁN SỐ 04 (HS-04/2025)</div><div className="hud-case-title">BÓNG MA DƯỚI HẦM RƯỢU VANG CỔ</div></div><div className="hud-right-group"><div className="score-box"><span>ĐIỂM</span><strong id="hudScore">1000</strong></div><button className="hud-ghost-btn" id="btnTestVoiceHud">🗣️ Thử giọng</button><button className="hud-ghost-btn" id="btnSoundHud">Âm thanh: Bật</button><a className="hud-ghost-btn" href="#/" id="btnCatalog">DANH MỤC</a></div></header>
        <div className="stage-strip"><div className="stage-tabs-row case4-stage-tabs"><div className="stage-pill active" id="pillStage1"><span>CHẶNG 1 · THUỐC + PHÁP Y</span><span id="pillState1">ĐANG ĐIỀU TRA</span></div><div className="stage-pill" id="pillStage2"><span>CHẶNG 2 · KHÍ + VAN</span><span id="pillState2">KHÓA</span></div><div className="stage-pill" id="pillStage3"><span>CHẶNG 3 · CAMERA</span><span id="pillState3">KHÓA</span></div><div className="stage-pill" id="pillStage4"><span>CHẶNG 4 · TIN NHẮN</span><span id="pillState4">KHÓA</span></div><div className="stage-pill" id="pillStage5"><span>CHẶNG 5 · VI VẾT</span><span id="pillState5">KHÓA</span></div></div><div className="mission-banner"><div><div className="mission-tag" id="missionTag">LỆNH GIAO · NHIỆM VỤ 1/5</div><div className="mission-text" id="missionTitle">VẠCH TRẦN CÚ LỪA THUỐC ĐỘC</div></div><div className="mission-stats"><div>HỒ SƠ ĐÃ XEM <strong id="statSeen">0 / 4</strong></div><div>MANH MỐI CÒN <strong id="statHints">5 / 5</strong></div><div>HIỆN TẠI <strong>15/11 · 00:15</strong></div></div></div></div>
        <div className="arena"><div className="board-viewport case4-board" id="boardViewport"><div className="board-world" id="boardWorld"><svg className="wire-svg" id="wireSvg" viewBox="0 0 2000 1260"></svg></div><aside className="folder-dock"><div className="dock-head" id="dockHeader">HỒ SƠ CHẶNG 1 · CHƯA MỞ</div><div className="dock-sub">Chọn tập bút lục để bóc niêm phong</div><div className="dock-list" id="dockList"></div></aside><div className="board-zoom-bar"><button className="z-btn" id="btnZoomOut">−</button><button className="z-btn" id="btnZoomReset">⛶</button><button className="z-btn" id="btnZoomIn">+</button><span className="z-val" id="zoomValText">84%</span><button className="z-btn" id="btnClearWires" style={{ borderRight: 'none', borderLeft: '1px solid rgba(236,229,213,0.14)' }}>Gỡ chỉ đỏ</button></div><button className="btn-submit-stage" id="btnOpenVerdict">GỬI KẾT QUẢ CHẶNG 1</button></div></div>
      </div>

      <div className="hover-tooltip" id="hoverTooltip"></div>
      <div className="lightbox-mask" id="lightboxMask"><div className="lightbox-shell"><div className="lb-header"><div><div className="lb-title" id="lbTitle">TÀI LIỆU CHUYÊN ÁN</div><div className="lb-sub" id="lbSub">BẤM ESC HOẶC NỀN TỐI ĐỂ ĐÓNG</div></div><button className="hud-ghost-btn" id="btnCloseLightbox">ĐÓNG · ESC</button></div><div className="lb-tabs" id="lbTabs"></div><div className="lb-body" id="lbBody"></div></div></div>
      <div className="verdict-screen case4-verdict" id="verdictScreen"><div className="verdict-top"><button className="hud-ghost-btn" id="btnBackToBoard">‹ Quay lại hồ sơ</button><div className="score-box"><span>ĐIỂM HỒ SƠ</span><strong id="verdictScore">1000</strong></div></div><div className="verdict-center"><div className="verdict-kicker" id="verdictKicker">TỔ TRƯỞNG ĐIỀU TRA · NHIỆM VỤ 1/5</div><div className="verdict-q" id="verdictQuestion">CÂU HỎI ĐIỀU TRA</div><div className="verdict-hint-sub" id="verdictSub">Đối chiếu chứng cứ.</div><div id="verdictChoicesArea"></div></div><div className="verdict-bottom"><div className="verdict-action-row"><button className="btn-hint-box" id="btnUseHint"><div style={{ fontSize: '0.86rem', fontWeight: 700 }}>MANH MỐI <span id="hintRemainLabel">1/1</span></div><div style={{ fontSize: '0.66rem', color: '#fbbf24' }}>-100 điểm</div></button><button className="btn-confirm-verdict" id="btnConfirmVerdict">GỬI TỔ TRƯỞNG</button></div><div className="verdict-penalty-note">Trả lời sai sẽ bị trừ 150 điểm nghiệp vụ.</div></div></div>
      <div className="verify-overlay" id="verifyOverlay"><div className="verify-kicker" id="verifyKicker">BÁO CÁO CHẶNG 1</div><div className="verify-big-text" id="verifyBigText">ĐANG ĐỐI CHIẾU HỒ SƠ</div><div className="verify-line-track"><div className="verify-line-fill" id="verifyLineFill"></div></div><div className="verify-result-badge" id="verifyResultBadge">✓ CHÍNH XÁC!</div></div>

      <EndingScreen
        caseCode="HS-04/2025"
        caseTitle="Bóng Ma Dưới Hầm Rượu Vang Cổ"
        culprit="Vũ Minh Khuê"
        outcome="Đề nghị truy tố chủ mưu + kẻ thế thân liên quan"
        summary="Vũ Minh Khuê lợi dụng âm mưu hạ độc không thành của Hoàng Quốc Việt làm bình phong. Khuê tiếp cận phòng kỹ thuật lúc 23:47, mở van xả Nitơ N₂ + khóa hồi lưu; O₂ tụt còn 4,2%; nạn nhân tử vong ~00:08."
        motive="Đánh cắp chủng men rượu vang độc quyền Saccharomyces B'Lao-75, bán trái phép cho tập đoàn nước ngoài; nạn nhân sắp nộp kết quả giải trình tự gen chứng minh rò rỉ."
        evidence={['Thuốc Sodium Fluoroacetate không đủ gây chết; nguyên nhân chết N₂', 'Camera Kênh 3 + van xả Bypass Override + van hồi lưu khóa', 'Sợi lụa xanh ngọc + găng Nitrile dính dầu + AFIS 12/12', 'Khuê tin nhắn gài Hoàng Quốc Việt làm kẻ thế thân', 'Chủng men Saccharomyces B\'Lao-75 + tin nhắn bán trái phép', 'ẢNH 01–05 + BL-01–BL-06 + lời khai từng người']}
        totalStages={5}
        kicker="PHÁ ÁN THÀNH CÔNG"
        title="KẾT THÚC VỤ ÁN SỐ 04"
        footerNote="5 chặng hoàn tất · Án lồng án · Kẻ thế thân + hung thủ kép"
      />
      <div className="lightbox-mask" id="finalReportMask"><div className="lightbox-shell"><div className="lb-header"><div><div className="lb-title">BẢN KẾT LUẬN ĐIỀU TRA ĐỀ NGHỊ TRUY TỐ · HS-04/2025</div><div className="lb-sub">BÓNG MA DƯỚI HẦM RƯỢU VANG CỔ · VŨ MINH KHUÊ</div></div><div style={{ display: 'flex', gap: '8px' }}><button className="hud-ghost-btn accent" onClick={() => window.print()}>🖨️ IN HỒ SƠ A4</button><button className="hud-ghost-btn" id="btnCloseFinalReport">ĐÓNG</button></div></div><div className="lb-body"><div className="doc-sheet" id="finalReportPrint"></div></div></div></div>
      <div className="toast-bar" id="toastBar"></div>
    </>
  );
}
