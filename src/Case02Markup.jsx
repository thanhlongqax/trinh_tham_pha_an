import EndingScreen from './EndingScreen.jsx';

/* Markup tách nguyên trạng từ ho_so_vu_an_02.html để giữ layout, id và class CSS. */
export default function Case02Markup() {
  return (
    <>
      <div className="boot-loader" id="bootLoader">
        <div className="boot-box">
          <div className="boot-title">BÍ MẬT PHÒNG KÍN BIỆT THỰ ĐỒI THÔNG</div>
          <div className="boot-sub">HỒ SƠ VỤ ÁN SỐ 02 · HS-02/2025</div>
          <div className="boot-bar-wrap">
            <div className="boot-bar-fill" id="bootBarFill"></div>
          </div>
          <div className="boot-meta">
            <span id="bootStatusText">ĐANG NẠP BÚT LỤC HIỆN TRƯỜNG</span>
            <span id="bootPctText">0%</span>
          </div>
        </div>
      </div>
    
      
      <section className="intro-screen" id="introScreen">
        <img className="intro-bg" id="introBgImg" src="/case2/bg2_villa_2.png" alt="Biệt thự đồi thông đêm mưa bão" />
        <div className="intro-vignette"></div>
    
        <div className="intro-topbar">
          <div className="intro-badge">HỒ SƠ VỤ ÁN SỐ 02 · ĐỘI CẢNH SÁT HÌNH SỰ LÂM ĐỒNG</div>
          <div className="intro-controls">
            <button className="hud-ghost-btn accent" id="btnGenderIntro">Sĩ quan: Nam (Thượng úy Khoa)</button>
            <button className="hud-ghost-btn" id="btnTestVoiceIntro">🗣️ Thử giọng Việt</button>
            <button className="hud-ghost-btn" id="btnSoundIntro">ÂM THANH: BẬT</button>
            <button className="hud-ghost-btn" id="btnSkipIntro">BỎ QUA</button>
          </div>
        </div>
    
        <div className="intro-body">
          
          <div className="intro-phase-shift" id="phaseShift">
            <div className="shift-clock">23 : 45</div>
            <div className="shift-date">THỨ HAI · 21/04/2025</div>
            <div className="shift-unit">TỔ ĐIỀU TRA HÌNH SỰ · TRỰC BAN ĐÊM MƯA BÃO</div>
            <p className="shift-desc">
              Bạn là điều tra viên trực ban.<br />
              Ngoài trời mưa rừng xối xả, đường đèo sạt lở cục bộ.
            </p>
            <button className="btn-cream-action" id="btnStartShift">VÀO CA TRỰC</button>
          </div>
    
          
          <div className="intro-phase-ring" id="phaseRing">
            <div className="ring-emblem">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#ece5d5" strokeWidth="1.8">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="caller-name" id="callerNameDisplay">THƯỢNG ÚY KHOA</div>
            <div className="caller-role">TỔ TRƯỞNG ĐIỀU TRA · HIỆN TRƯỜNG BIỆT THỰ ĐỒI THÔNG</div>
            <div className="caller-line">MÁY NỘI BỘ · HỒI CHUÔNG KHẨN</div>
            <button className="btn-cream-action" id="btnPickUpCall">NHẮC MÁY</button>
            <button className="btn-decline" id="btnDeclineCall">TỪ CHỐI</button>
          </div>
    
          
          <div className="intro-phase-call" id="phaseCall">
            <div className="call-stamp">CUỘC GỌI KHẨN · 23:46</div>
            <div className="call-speaker" id="callSpeakerDisplay">THƯỢNG ÚY KHOA</div>
            <div className="call-transcript" id="callTranscript"></div>
            <div className="call-actions">
              <button className="btn-cream-action" style={{marginTop: 0}} id="btnEnterDesk">MỞ BÀN CHUYÊN ÁN →</button>
              <button className="hud-ghost-btn" id="btnReplayVoice">🔊 Nghe lại giọng báo án</button>
            </div>
          </div>
        </div>
    
        <div className="intro-footer">
          <span>🎧 NÊN ĐEO TAI NGHE ĐỂ NGHE RÕ GIỌNG BÁO ÁN & ÂM THANH HIỆN TRƯỜNG</span>
          <span>MÃ HỒ SƠ: HS-02/2025</span>
        </div>
      </section>
    
      
      <div className="workspace">
        <header className="top-hud">
          <div>
            <div className="hud-unit-label">CÔNG AN TỈNH LÂM ĐỒNG · HỒ SƠ VỤ ÁN SỐ 02 (HS-02/2025)</div>
            <div className="hud-case-title">BÍ MẬT PHÒNG KÍN BIỆT THỰ ĐỒI THÔNG</div>
          </div>
    
          <div className="hud-right-group">
            <div className="score-box">
              <span>ĐIỂM</span>
              <strong id="hudScore">1000</strong>
            </div>
            <button className="hud-ghost-btn accent" id="btnGenderHud">Sĩ quan: Nam</button>
            <button className="hud-ghost-btn" id="btnTestVoiceHud">🗣️ Thử giọng</button>
            <button className="hud-ghost-btn" id="btnSoundHud">Âm thanh: Bật</button>
            <button className="hud-ghost-btn" id="btnReopenCall">📞 Nghe lại báo án</button>
          </div>
        </header>
    
        <div className="stage-strip">
          <div className="stage-tabs-row">
            <div className="stage-pill active" id="pillStage1"><span>CHẶNG 1 · HIỆN TRƯỜNG PHÒNG KÍN</span><span id="pillState1">ĐANG ĐIỀU TRA</span></div>
            <div className="stage-pill" id="pillStage2"><span>CHẶNG 2 · CAMERA & LỜI KHAI</span><span id="pillState2">KHÓA</span></div>
            <div className="stage-pill" id="pillStage3"><span>CHẶNG 3 · VI VẾT & HUNG THỦ</span><span id="pillState3">KHÓA</span></div>
          </div>
    
          <div className="mission-banner">
            <div>
              <div className="mission-tag" id="missionTag">LỆNH GIAO · NHIỆM VỤ 1/3</div>
              <div className="mission-text" id="missionTitle">XÁC ĐỊNH NGUYÊN NHÂN TỬ VONG THẬT SỰ CỦA ÔNG ĐẶNG MINH TRIẾT TRONG THƯ PHÒNG KHÓA TRONG</div>
            </div>
    
            <div className="mission-stats">
              <div>HỒ SƠ ĐÃ XEM <strong id="statSeen">0 / 4</strong></div>
              <div>MANH MỐI CÒN <strong id="statHints">3 / 3</strong></div>
              <div>HIỆN TẠI <strong>21/04 · 23:55</strong></div>
            </div>
          </div>
        </div>
    
        <div className="arena">
          <div className="board-viewport" id="boardViewport">
            <div className="board-world" id="boardWorld">
              <svg className="wire-svg" id="wireSvg" viewBox="0 0 2000 1260"></svg>
            </div>
    
            
            <aside className="folder-dock">
              <div className="dock-head" id="dockHeader">HỒ SƠ CHƯA MỞ · 1</div>
              <div className="dock-sub">Chọn tập bút lục để bóc niêm phong</div>
              <div className="dock-list" id="dockList"></div>
            </aside>
    
            
            <div className="board-zoom-bar">
              <button className="z-btn" id="btnZoomOut">−</button>
              <button className="z-btn" id="btnZoomReset">⛶</button>
              <button className="z-btn" id="btnZoomIn">+</button>
              <span className="z-val" id="zoomValText">84%</span>
              <button className="z-btn" style={{borderRight: 'none', borderLeft: '1px solid rgba(236,229,213,0.14)'}} id="btnClearWires">Gỡ chỉ đỏ</button>
            </div>
    
            
            <button className="btn-submit-stage" id="btnOpenVerdict">GỬI KẾT QUẢ CHẶNG 1</button>
          </div>
        </div>
      </div>
    
      
      <div className="hover-tooltip" id="hoverTooltip"></div>
    
      
      <div className="lightbox-mask" id="lightboxMask">
        <div className="lightbox-shell">
          <div className="lb-header">
            <div>
              <div className="lb-title" id="lbTitle">TÀI LIỆU CHUYÊN ÁN</div>
              <div className="lb-sub" id="lbSub">BẤM ESC HOẶC NỀN TỐI ĐỂ ĐÓNG</div>
            </div>
            <button className="hud-ghost-btn" id="btnCloseLightbox">ĐÓNG · ESC</button>
          </div>
          <div className="lb-tabs" id="lbTabs"></div>
          <div className="lb-body" id="lbBody"></div>
        </div>
      </div>
    
      
      <div className="verdict-screen" id="verdictScreen">
        <div className="verdict-top">
          <button className="hud-ghost-btn" id="btnBackToBoard">‹ Quay lại hồ sơ</button>
          <div className="score-box">
            <span>ĐIỂM HỒ SƠ</span>
            <strong id="verdictScore">1000</strong>
          </div>
        </div>
    
        <div className="verdict-center">
          <div className="verdict-kicker" id="verdictKicker">THƯỢNG ÚY KHOA GỬI XUỐNG · NHIỆM VỤ 1/3</div>
          <div className="verdict-q" id="verdictQuestion">CÂU HỎI ĐIỀU TRA</div>
          <div className="verdict-hint-sub" id="verdictSub">Đối chiếu chứng cứ đã thu thập trên bảng chuyên án.</div>
          <div id="verdictChoicesArea"></div>
        </div>
    
        <div className="verdict-bottom">
          <div className="verdict-action-row">
            <button className="btn-hint-box" id="btnUseHint">
              <div style={{fontSize: '0.86rem', fontWeight: 700}}>MANH MỐI <span id="hintRemainLabel">1/1</span></div>
              <div style={{fontSize: '0.66rem', color: '#fbbf24'}}>-100 điểm</div>
            </button>
            <button className="btn-confirm-verdict" id="btnConfirmVerdict">GỬI THƯỢNG ÚY KHOA</button>
          </div>
          <div className="verdict-penalty-note" id="verdictPenaltyNote">Trả lời sai sẽ bị trừ 150 điểm nghiệp vụ.</div>
        </div>
      </div>
    
      
      <div className="verify-overlay" id="verifyOverlay">
        <div className="verify-kicker" id="verifyKicker">BÁO CÁO CHẶNG 1</div>
        <div className="verify-big-text" id="verifyBigText">ĐANG ĐỐI CHIẾU HỒ SƠ</div>
        <div className="verify-line-track">
          <div className="verify-line-fill" id="verifyLineFill"></div>
        </div>
        <div className="verify-result-badge" id="verifyResultBadge">✓ CHÍNH XÁC!</div>
      </div>
    
      
      <EndingScreen />

      <div className="lightbox-mask" id="finalReportMask">
        <div className="lightbox-shell">
          <div className="lb-header">
            <div>
              <div className="lb-title">BẢN KẾT LUẬN ĐIỀU TRA ĐỀ NGHỊ TRUY TỐ · HS-02/2025</div>
              <div className="lb-sub">HOÀN THÀNH TOÀN BỘ 3 CHẶNG PHÁ ÁN BIỆT THỰ ĐỒI THÔNG</div>
            </div>
            <div style={{display: 'flex', gap: '8px'}}>
              <button className="hud-ghost-btn accent" onClick={() => window.print()}>🖨️ IN HỒ SƠ A4</button>
              <button className="hud-ghost-btn" id="btnCloseFinalReport">ĐÓNG</button>
            </div>
          </div>
          <div className="lb-body">
            <div className="doc-sheet" id="finalReportPrint"></div>
          </div>
        </div>
      </div>
    
      <div className="toast-bar" id="toastBar"></div>
    </>
  );
}
