export function initCase02() {
  
      /* ================= IMAGE RESOLVER WITH SMART FALLBACKS ================= */
      const IMAGE_SOURCES = {
        bg_villa: ["/case2/bg2_villa_2.png", "/case2/bg2_villa.png"],
        char_triet: ["/case2/char2_triet_2.png", "/case2/char2_triet.png"],
        char_nam: ["/case2/char2_nam_2.png", "/case2/char2_nam.png"],
        char_thao: ["/case2/char2_thao_2.png", "/case2/char2_thao.png"],
        char_bao: ["/case2/char2_bao_2.png", "/case2/char2_bao.png"],
        char_bich: ["/case2/char2_bich_2.png", "/case2/char2_bich.png"],
        cam_hallway: ["/case2/cam2_hallway_2.png", "/case2/cam2_hallway.png"],
        cam_basement: ["/case2/cam2_basement_2.png", "/case2/cam2_basement.png"],
        cam_stairs: ["/case2/cam2_stairs_bich_2.png", "/case2/cam2_stairs_bich.png"],
        cam_tea: ["/case2/cam2_tea_bich_2.png", "/case2/cam2_tea_bich.png"],
        photo_study: ["/case2/photo2_study.png"],
        photo_generator: ["/case2/photo2_generator.png"],
        photo_vial: ["/case2/photo2_vial.png"],
        photo_vent: ["/case2/photo2_vent.png", "/case2/photo2_study.png"],
        photo_will: ["/case2/photo2_will.png", "/case2/photo2_study.png"]
      };
  
      function makeFallbackDataURI(label, sub) {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">
          <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e242b"/><stop offset="100%" stop-color="#0f1216"/></linearGradient></defs>
          <rect width="640" height="420" fill="url(#g)"/>
          <rect x="24" y="24" width="592" height="372" fill="none" stroke="#c93428" stroke-width="2" stroke-dasharray="8 6"/>
          <text x="320" y="196" fill="#ece5d5" font-family="monospace" font-size="20" font-weight="bold" text-anchor="middle">${label}</text>
          <text x="320" y="230" fill="#a69e8e" font-family="monospace" font-size="14" text-anchor="middle">${sub}</text>
        </svg>`;
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      }
  
      function bindImgFallback(imgEl, key, label, sub) {
        const candidates = IMAGE_SOURCES[key] || [];
        let idx = 0;
        imgEl.src = candidates[0] || makeFallbackDataURI(label, sub);
        imgEl.onerror = () => {
          idx += 1;
          if (idx < candidates.length) {
            imgEl.src = candidates[idx];
          } else {
            imgEl.onerror = null;
            imgEl.src = makeFallbackDataURI(label, sub);
          }
        };
      }
  
      /* ================= VIETNAMESE VOICE & FOLEY AUDIO ENGINE ================= */
      const SoundEngine = {
        ctx: null,
        enabled: true,
        gender: "male", // "male" | "female"
        ringTimer: null,
        ttsAudio: null,
        ttsQueueToken: 0,
        musicAudio: null,
        sfxAudio: null,
        musicScene: null,
        musicBaseVolume: 0.55,
        musicDuckVolume: 0.16,
        musicDucked: false,
  
        ensureCtx() {
          if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) this.ctx = new AudioContext();
          }
          if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {});
          }
        },
  
        setGender(g) {
          this.gender = g;
          const officer = g === "male" ? "THƯỢNG ÚY KHOA" : "THƯỢNG ÚY MAI LINH";
          const shortLabel = g === "male" ? "Sĩ quan: Nam (Thượng úy Khoa)" : "Sĩ quan: Nữ (Thượng úy Mai Linh)";
          const hudLabel = g === "male" ? "Sĩ quan: Nam" : "Sĩ quan: Nữ";
          document.getElementById("btnGenderIntro").textContent = shortLabel;
          document.getElementById("btnGenderHud").textContent = hudLabel;
          document.getElementById("callerNameDisplay").textContent = officer;
          document.getElementById("callSpeakerDisplay").textContent = officer;
          updateStageUI();
        },
  
        normalizeVietnamese(raw) {
          return raw
            .replace(/NVR-04/g, "đầu ghi camera N V R không bốn")
            .replace(/AFIS/g, "hệ thống vân tay A F I S")
            .replace(/HbCO/g, "nồng độ khí C O trong máu")
            .replace(/\bCO\b/g, "khí các-bon mô-nô-xít")
            .replace(/RX 100 mg/g, "R X một trăm mi-li-gam")
            .replace(/22:02:14/g, "hai mươi hai giờ không hai phút")
            .replace(/22:36:45/g, "hai mươi hai giờ ba mươi sáu phút")
            .replace(/22:40/g, "hai mươi hai giờ bốn mươi phút")
            .replace(/23:45/g, "hai mươi ba giờ bốn mươi lăm phút")
            .replace(/21\/04\/2025/g, "hai mươi mốt tháng tư năm hai nghìn không trăm hai mươi lăm")
            .replace(/HS-02\/2025/g, "hồ sơ không hai năm hai nghìn không trăm hai mươi lăm")
            .replace(/[·•]/g, ", ")
            .toLowerCase();
        },
  
        stopVoice() {
          this.ttsQueueToken += 1;
          if ("speechSynthesis" in window) {
            try { window.speechSynthesis.cancel(); } catch {}
          }
          if (this.ttsAudio) {
            try {
              this.ttsAudio.pause();
              this.ttsAudio.src = "";
            } catch {}
            this.ttsAudio = null;
          }
          this.duckMusic(false);
        },
  
        pickNativeVietnameseVoice() {
          if (!("speechSynthesis" in window)) return null;
          const voices = window.speechSynthesis.getVoices() || [];
          const viVoices = voices.filter(v => {
            const name = v.name || "";
            const lang = (v.lang || "").toLowerCase();
            return lang.startsWith("vi") ||
              /vietnam|vietnamese|tiếng việt|vietnam/i.test(name);
          });
          if (!viVoices.length) return null;

          if (this.gender === "male") {
            return viVoices.find(v => /\bnam\b|\bmale\b|microsoft nam/i.test(v.name || "")) ||
              viVoices.find(v => /\bminh\b/i.test(v.name || "")) ||
              viVoices[0];
          }
          return viVoices.find(v => /\b(mai|linh|hoai|female|nu)\b|nữ|microsoft an/i.test(v.name || "")) ||
            viVoices.find(v => /\ban\b/i.test(v.name || "")) ||
            viVoices[0];
        },
  
        speakVietnamese(text) {
          this.stopVoice();
          if (!this.enabled) return;
          const token = this.ttsQueueToken;
          const clean = this.normalizeVietnamese(text);
          const chunks = clean
            .split(/(?<=[.?!,;])\s+/)
            .map(s => s.trim())
            .filter(Boolean);
          if (!chunks.length) return;

          this.duckMusic(true);
          this.resumeMusic();
          const nativeVoice = this.pickNativeVietnameseVoice();
          if (nativeVoice) {
            let i = 0;
            const speakNextNative = () => {
              if (token !== this.ttsQueueToken) return;
              if (i >= chunks.length) {
                this.duckMusic(false);
                return;
              }
              const utter = new SpeechSynthesisUtterance(chunks[i]);
              utter.voice = nativeVoice;
              utter.lang = "vi-VN";
              utter.rate = 0.98;
              utter.pitch = this.gender === "male" ? 0.88 : 1.15;
              utter.onend = () => {
                i += 1;
                speakNextNative();
              };
              utter.onerror = () => {
                if (token === this.ttsQueueToken) this.playCloudVietnameseChunks(chunks.slice(i), token);
              };
              window.speechSynthesis.speak(utter);
            };
            speakNextNative();
          } else {
            this.playCloudVietnameseChunks(chunks, token);
          }
        },
  
        playCloudVietnameseChunks(chunks, token) {
          let idx = 0;
          const nextAudio = () => {
            if (token !== this.ttsQueueToken) return;
            if (idx >= chunks.length) {
              this.duckMusic(false);
              return;
            }

            const part = chunks[idx].slice(0, 180);
            const query = new URLSearchParams({ q: part, gender: this.gender });
            const audio = new Audio(`/api/vietnamese-tts?${query.toString()}`);
            audio.setAttribute("lang", "vi-VN");
            audio.referrerPolicy = "no-referrer";
            audio.playbackRate = this.gender === "male" ? 0.93 : 1.04;
            audio.preservesPitch = true;
            this.ttsAudio = audio;

            let finished = false;
            const advance = () => {
              if (finished) return;
              finished = true;
              if (this.ttsAudio === audio) this.ttsAudio = null;
              if (token !== this.ttsQueueToken) return;
              idx += 1;
              nextAudio();
            };
            audio.onended = advance;
            audio.onerror = advance;
            audio.play().catch(advance);
          };
          nextAudio();
        },

        duckMusic(ducked) {
          this.musicDucked = ducked;
          if (!this.musicAudio) return;
          const target = ducked ? this.musicDuckVolume : this.musicBaseVolume;
          try { this.musicAudio.volume = Math.max(0, Math.min(1, target)); } catch {}
        },
  
        startRinging() {
          this.stopRinging();
          if (!this.enabled) return;
          this.ensureCtx();
          const ringBurst = () => {
            if (!this.enabled || !this.ctx) return;
            const now = this.ctx.currentTime;
            [425, 450].forEach(freq => {
              const osc = this.ctx.createOscillator();
              const gain = this.ctx.createGain();
              osc.type = "sine";
              osc.frequency.setValueAtTime(freq, now);
              gain.gain.setValueAtTime(0.001, now);
              gain.gain.linearRampToValueAtTime(0.09, now + 0.04);
              gain.gain.setValueAtTime(0.09, now + 0.9);
              gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
              osc.connect(gain);
              gain.connect(this.ctx.destination);
              osc.start(now);
              osc.stop(now + 1.02);
            });
          };
          ringBurst();
          this.ringTimer = setInterval(ringBurst, 2400);
        },
  
        stopRinging() {
          if (this.ringTimer) {
            clearInterval(this.ringTimer);
            this.ringTimer = null;
          }
        },
  
        playFoley(type) {
          if (!this.enabled) return;
          this.ensureCtx();
          if (!this.ctx) return;
          const now = this.ctx.currentTime;
          if (type === "paper") {
            const len = Math.floor(this.ctx.sampleRate * 0.16);
            const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < len; i++) {
              data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.34));
            }
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const filter = this.ctx.createBiquadFilter();
            filter.type = "bandpass";
            filter.frequency.setValueAtTime(1400, now);
            const gain = this.ctx.createGain();
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
            src.connect(filter);
            filter.connect(gain);
            gain.connect(this.ctx.destination);
            src.start(now);
          } else if (type === "pin") {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(880, now);
            osc.frequency.exponentialRampToValueAtTime(340, now + 0.055);
            gain.gain.setValueAtTime(0.11, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.06);
          } else if (type === "stamp") {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(140, now);
            osc.frequency.exponentialRampToValueAtTime(38, now + 0.16);
            gain.gain.setValueAtTime(0.24, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.17);
          }
        },
  
        startMusic(scene = "investigation") {
          this.stopMusic();
          if (!this.enabled) return;

          const scenes = {
            intro: { src: "/music/bgm_intro.mp3", volume: 0.55, duckVolume: 0.16, loop: true },
            investigation: { src: "/music/bgm_investigation.mp3", volume: 0.38, duckVolume: 0.15, loop: true },
            answer: { src: "/music/bgm_verdict.mp3", volume: 0.50, duckVolume: 0.19, loop: true },
            ending: { src: "/music/bgm_ending.mp3", volume: 0.55, duckVolume: 0.21, loop: true }
          };
          const config = scenes[scene] || scenes.investigation;
          const audio = new Audio(config.src);
          audio.loop = config.loop;
          audio.preload = "auto";
          audio.volume = this.musicDucked ? config.duckVolume : config.volume;
          audio.setAttribute("aria-label", `Music ${scene}`);

          this.musicAudio = audio;
          this.musicScene = scene;
          this.musicBaseVolume = config.volume;
          this.musicDuckVolume = config.duckVolume;
          audio.play().catch(() => {});
        },

        resumeMusic() {
          if (!this.enabled || !this.musicAudio) return;
          this.musicAudio.play().catch(() => {});
        },

        stopMusic() {
          if (this.musicAudio) {
            try {
              this.musicAudio.pause();
              this.musicAudio.currentTime = 0;
              this.musicAudio.src = "";
            } catch {}
            this.musicAudio = null;
          }
          this.musicScene = null;
          this.musicDucked = false;
        },

        startIntroMusic() { return this.startMusic("intro"); },
        startEndingMusic() { return this.startMusic("ending"); },

        startTensionAmbience() {
          return this.startMusic("answer");
        },

        startInvestigationMusic() {
          return this.startMusic("investigation");
        },

        startAnswerMusic() {
          return this.startMusic("answer");
        },

        stopTensionAmbience() {
          return this.stopMusic();
        },

        playMusicStinger(kind = "correct") {
          if (!this.enabled) return;
          this.stopSfx();

          const correct = kind === "correct";
          const sfx = new Audio(correct ? "/music/sfx_stage_clear.mp3" : "/music/sfx_stage_fail.mp3");
          sfx.preload = "auto";
          sfx.loop = false;
          sfx.volume = 0.85;
          this.sfxAudio = sfx;
          sfx.onended = () => { if (this.sfxAudio === sfx) this.sfxAudio = null; };
          sfx.onerror = () => { if (this.sfxAudio === sfx) this.sfxAudio = null; };
          sfx.play().catch(() => { if (this.sfxAudio === sfx) this.sfxAudio = null; });
        },

        stopSfx() {
          if (!this.sfxAudio) return;
          try {
            this.sfxAudio.pause();
            this.sfxAudio.currentTime = 0;
            this.sfxAudio.src = "";
          } catch {}
          this.sfxAudio = null;
        }
      };
  
      if ("speechSynthesis" in window) {
        window.speechSynthesis.onvoiceschanged = () => {};
      }
  
      /* ================= CASE 02 DATA MODEL ================= */
      const SUSPECTS = [
        {
          id: "char_triet",
          num: "NẠN NHÂN",
          name: "Đặng Minh Triết",
          shortLabel: "Ông Triết · Nạn nhân",
          role: "Chủ biệt thự · 64 tuổi",
          isVictim: true,
          x: 90, y: 64, rot: -1.8,
          cccd: "068061002914",
          job: "Doanh nhân ngành gỗ & bất động sản nghỉ dưỡng",
          bio: "Tử vong trong thư phòng tầng 2 biệt thự đồi thông số 18 lúc 22:40 đêm 21/04/2025, cửa gỗ chốt trong. Mặt kính đồng hồ để bàn vỡ kẹt kim ở 22:40. Trà tử sa nóng lúc 22:05; nội dung bản thảo di chúc và các khoản lỗ kiểm tra trong ngày đang được đối chiếu."
        },
        {
          id: "char_nam",
          num: "N°01",
          name: "Đặng Hoàng Nam",
          shortLabel: "Hoàng Nam · Con trai",
          role: "Con trai duy nhất · 36 tuổi",
          isVictim: false,
          x: 272, y: 58, rot: 1.4,
          cccd: "068089004127",
          job: "Giám đốc điều hành công ty nội thất",
          bio: "23:15 gõ cửa thư phòng gọi bố xuống ăn khuya nhưng không thấy trả lời nên cùng mọi người phá khóa cửa gỗ. Trước đó có mâu thuẫn với bố về khoản lỗ đầu tư chứng khoán 6,2 tỷ đồng."
        },
        {
          id: "char_thao",
          num: "N°02",
          name: "Vũ Thanh Thảo",
          shortLabel: "Thanh Thảo · Con dâu",
          role: "Con dâu · 33 tuổi",
          isVictim: false,
          x: 454, y: 66, rot: -1.2,
          cccd: "068192006381",
          job: "Kiến trúc sư nội thất",
          bio: "Có mặt tại phòng ăn tầng 1 từ 21:40 đến 23:10 chuẩn bị bữa khuya và trò chuyện qua Messenger với chồng. Không có mặt tại khu vực tầng hầm hay thư phòng tầng 2."
        },
        {
          id: "char_bao",
          num: "N°03",
          name: "Trần Gia Bảo",
          shortLabel: "Gia Bảo · Quản gia",
          role: "Quản gia kiêm kỹ thuật · 45 tuổi",
          isVictim: false,
          x: 636, y: 60, rot: 1.6,
          cccd: "068080001855",
          job: "Quản gia biệt thự 12 năm",
          bio: "21:48 xuống tầng hầm châm dầu cho máy phát điện dự phòng khi điện lưới chập chờn do mưa bão, rời hầm lúc 21:54; sau đó ở phòng bảo vệ ngoài sân ngủ."
        },
        {
          id: "char_bich",
          num: "N°04",
          name: "BS. Phạm Ngọc Bích",
          shortLabel: "BS. Bích · Bác sĩ riêng",
          role: "Bác sĩ điều trị riêng · 48 tuổi",
          isVictim: false,
          x: 818, y: 66, rot: -1.5,
          cccd: "068177009402",
          job: "Bác sĩ nội khoa · Phụ trách sức khỏe ông Triết",
          bio: "Được ông Triết ủy quyền quản lý Quỹ từ thiện Đồi Thông trị giá 45 tỷ đồng. Đêm 21/04 ở lại biệt thự theo dõi huyết áp; trực tiếp pha trà lúc 22:02 và mang ống dẫn khí xuống hầm lúc 22:36."
        }
      ];
  
      const FOLDERS_BY_STAGE = {
        1: [
          {
            id: "hs01",
            code: "HS-01",
            title: "Hiện trường & Giám định pháp y",
            countLabel: "3 tài liệu",
            evidence: [
              {
                id: "ev_bb_scene",
                code: "BL-01",
                title: "Biên bản khám nghiệm thư phòng",
                kind: "doc",
                x: 96, y: 295, rot: -1.4,
                tooltip: "BL-01 · Thư phòng khóa trong lúc 22:12, đồng hồ vỡ mặt kính chỉ 22:40",
                renderModal: () => renderLegalDoc({
                  org1: "CÔNG AN TỈNH LÂM ĐỒNG",
                  org2: "PHÒNG CẢNH SÁT HÌNH SỰ",
                  title: "BIÊN BẢN KHÁM NGHIỆM HIỆN TRƯỜNG THƯ PHÒNG TẦNG 2",
                  ref: "Số: 2104/BB-KTHS · Lập hồi 00:25 ngày 22/04/2025",
                  bodyHTML: `
                    <p><strong>1. Đặc điểm phòng kín:</strong> Thư phòng tầng 2 biệt thự số 18 có 01 cửa gỗ lim chốt trong nguyên vẹn, 02 cửa sổ kính khóa cài từ bên trong. Không phát hiện dấu vết cạy phá đột nhập.</p>
                    <p><strong>2. Dấu vết trên bàn làm việc:</strong> Nạn nhân Đặng Minh Triết gục trên ghế bành, tay phải va làm đổ vỡ mặt kính chiếc đồng hồ để bàn khiến kim kẹt tại mốc <strong>22:40</strong>. Trên bàn có 01 ấm trà tử sa còn ấm, 01 chén trà uống dở và bản thảo di chúc.</p>
                    <p><strong>3. Khe thông gió kỹ thuật:</strong> Tại góc tường gỗ sau kệ sách phát hiện khe thông gió nối thẳng trục kỹ thuật xuống phòng máy phát điện tầng hầm, quanh viền khe còn dính dải keo băng dính y tế trắng và muội khói đen hình tròn.</p>
                  `,
                  sig1Role: "Cán bộ kỹ thuật hình sự",
                  sig1Name: "Đại úy Nguyễn Thành Long",
                  sig2Role: "Điều tra viên chủ trì",
                  sig2Name: "Thượng úy Lê Đăng Khoa"
                })
              },
              {
                id: "ev_photo_study",
                code: "ẢNH 01",
                title: "Ảnh 1: Bàn làm việc thư phòng",
                kind: "photo",
                imgKey: "photo_study",
                x: 286, y: 302, rot: 1.2,
                tooltip: "Ảnh 1 · Bàn làm việc thư phòng: ấm trà tử sa, đồng hồ vỡ 22:40 & bản di chúc",
                caption: "Bản ảnh hiện trường số 01: Bàn làm việc thư phòng tầng 2 với ấm trà tử sa, đồng hồ để bàn vỡ mặt kính dừng ở 22:40 và tài liệu di chúc."
              },
              {
                id: "ev_forensic_co",
                code: "BL-02",
                title: "Kết luận giám định Pháp y & Độc chất",
                kind: "doc",
                x: 478, y: 294, rot: -1.1,
                tooltip: "BL-02 · Tử vong do ngộ độc khí CO (HbCO 68%) kết hợp thuốc ngủ an thần liều cao",
                renderModal: () => renderLegalDoc({
                  org1: "TRUNG TÂM PHÁP Y LÂM ĐỒNG",
                  org2: "KHOA ĐỘC CHẤT & GIẢI PHẪU",
                  title: "KẾT LUẬN GIÁM ĐỊNH NGUYÊN NHÂN TỬ VONG",
                  ref: "Số: 118/KLGĐ-PY · Ngày 22/04/2025",
                  bodyHTML: `
                    <p><strong>Kết luận nguyên nhân chết:</strong> Nạn nhân Đặng Minh Triết tử vong do <strong>ngộ độc khí Carbon Monoxide (CO) cấp tính</strong> (nồng độ Carboxyhemoglobin HbCO trong máu đạt <strong>68,4%</strong>) trong trạng thái bị ức chế thần kinh trung ương bởi thuốc an thần gây ngủ liều cao.</p>
                    <table class="doc-table">
                      <thead><tr><th>Mẫu vật giám định</th><th>Kết quả phân tích sắc ký (GC-MS)</th></tr></thead>
                      <tbody>
                        <tr><td>Mẫu máu & dịch dạ dày nạn nhân</td><td>Dương tính <strong>Zolpidem (thuốc ngủ kê đơn)</strong> nồng độ cao gấp 4 lần liều điều trị + <strong>HbCO 68,4%</strong></td></tr>
                        <tr><td>Nước trà trong ấm tử sa & chén sứ</td><td>Dương tính hoạt chất thuốc ngủ tán mịn hòa tan trong nước trà nóng</td></tr>
                        <tr><td>Không khí & muội bám khe thông gió</td><td>Chứa khí thải động cơ Diesel giàu CO trùng khớp khí xả máy phát điện tầng hầm</td></tr>
                      </tbody>
                    </table>
                    <p><strong>Cơ chế gây án:</strong> Nạn nhân uống trà pha thuốc ngủ lúc 22:05, cảm thấy buồn ngủ dữ dội nên tự tay chốt cửa thư phòng lúc 22:12 để chợp mắt, tạo điều kiện cho hung thủ bơm khí CO từ hầm lên gây ngạt trong phòng kín.</p>
                  `,
                  sig1Role: "Giám định viên pháp y",
                  sig1Name: "BS.CKII Trần Quang Huy",
                  sig2Role: "Trưởng phòng KTHS",
                  sig2Name: "Thượng tá Vũ Đình Khôi"
                })
              },
              {
                id: "ev_photo_gen",
                code: "ẢNH 02",
                title: "Ảnh 2: Cổ xả máy phát điện hầm",
                kind: "photo",
                imgKey: "photo_generator",
                x: 670, y: 304, rot: 1.5,
                tooltip: "Ảnh 2 · Cổ xả máy phát điện dính băng dính y tế trắng & vụn găng tay Nitrile xanh",
                caption: "Bản ảnh hiện trường số 02: Cổ ống xả máy phát điện tầng hầm còn dính dải băng dính y tế chống thấm màu trắng và mẩu găng tay Nitrile xanh cháy xém bên thước tỷ lệ."
              }
            ]
          }
        ],
        2: [
          {
            id: "hs02",
            code: "HS-02",
            title: "Biên bản lấy lời khai",
            countLabel: "4 tài liệu",
            evidence: [
              {
                id: "ev_stmt_bich",
                code: "BL-03",
                title: "Lời khai BS. Phạm Ngọc Bích",
                kind: "doc",
                x: 862, y: 296, rot: -1.3,
                tooltip: "BL-03 · Biên bản riêng của BS. Bích; khai không xuống hầm và chỉ pha trà thường (Có điểm mâu thuẫn)",
                renderModal: () => renderStatementBich()
              },
              {
                id: "ev_stmt_bao",
                code: "BL-04",
                title: "Lời khai Trần Gia Bảo",
                kind: "doc",
                x: 930, y: 302, rot: 0.8,
                tooltip: "BL-04 · Biên bản riêng của quản gia Bảo; không thấy ai nối ống hoặc dán băng trên cổ xả",
                renderModal: () => renderLegalDoc({
                  org1: "CÔNG AN TỈNH LÂM ĐỒNG",
                  org2: "TỔ ĐIỀU TRA HÌNH SỰ",
                  title: "BIÊN BẢN GHI LỜI KHAI",
                  ref: "Số: 04/BB-LK · Lập hồi 01:05 ngày 22/04/2025 · Người khai riêng: Trần Gia Bảo",
                  bodyHTML: `
                    <p><strong>Người khai:</strong> Trần Gia Bảo · 45 tuổi · Quản gia kiêm kỹ thuật.</p>
                    <p>"Khoảng 21:48 điện lưới chập chờn do mưa bão nên tôi xuống hầm châm thêm dầu vào máy phát điện dự phòng, bật chế độ chờ rồi khóa cửa hầm ra phòng bảo vệ ngoài sân ngủ. Tôi rời hầm lúc 21:54. Tôi không hề nối ống hay dán băng keo lên cổ xả."</p>
                  `,
                  sig1Role: "Người khai",
                  sig1Name: "Trần Gia Bảo",
                  sig2Role: "Điều tra viên ghi biên bản",
                  sig2Name: "Thượng úy Lê Đăng Khoa"
                })
              },
              {
                id: "ev_stmt_nam",
                code: "BL-05",
                title: "Lời khai Đặng Hoàng Nam",
                kind: "doc",
                x: 1080, y: 302, rot: -0.9,
                tooltip: "BL-05 · Biên bản riêng của Hoàng Nam; nhà bếp, phòng ăn và thư phòng tầng 2",
                renderModal: () => renderLegalDoc({
                  org1: "CÔNG AN TỈNH LÂM ĐỒNG",
                  org2: "TỔ ĐIỀU TRA HÌNH SỰ",
                  title: "BIÊN BẢN GHI LỜI KHAI",
                  ref: "Số: 05/BB-LK · Lập hồi 01:10 ngày 22/04/2025 · Người khai riêng: Đặng Hoàng Nam",
                  bodyHTML: `
                    <p><strong>Người khai:</strong> Đặng Hoàng Nam · 36 tuổi · Con trai duy nhất.</p>
                    <p>"22:00 tôi lên phòng ngủ tầng 2 lấy tài liệu rồi xuống phòng ăn tầng 1 với vợ. Tới 23:15 tôi quay lên gõ cửa thư phòng mời bố ăn khuya nhưng không ai thưa; tôi nhìn qua khe cửa thấy khói mờ nên hô hoán phá khóa."</p>
                  `,
                  sig1Role: "Người khai",
                  sig1Name: "Đặng Hoàng Nam",
                  sig2Role: "Điều tra viên ghi biên bản",
                  sig2Name: "Thượng úy Lê Đăng Khoa"
                })
              },
              {
                id: "ev_stmt_thao",
                code: "BL-06",
                title: "Lời khai Vũ Thanh Thảo",
                kind: "doc",
                x: 1230, y: 302, rot: 1.1,
                tooltip: "BL-06 · Biên bản riêng của Thanh Thảo; phòng trà lúc 22:02 và BS. Bích đi xuống hầm lúc 22:36",
                renderModal: () => renderLegalDoc({
                  org1: "CÔNG AN TỈNH LÂM ĐỒNG",
                  org2: "TỔ ĐIỀU TRA HÌNH SỰ",
                  title: "BIÊN BẢN GHI LỜI KHAI",
                  ref: "Số: 06/BB-LK · Lập hồi 01:15 ngày 22/04/2025 · Người khai riêng: Vũ Thanh Thảo",
                  bodyHTML: `
                    <p><strong>Người khai:</strong> Vũ Thanh Thảo · 33 tuổi · Con dâu.</p>
                    <p>"Từ 21:40 đến 23:10 tôi ở dưới bếp và phòng ăn tầng 1. Tôi thấy bác sĩ Bích xách túi y tế đến phòng trà lúc 22:00; khoảng 22:02 bác sĩ Bích vào phòng trà pha trà. Khoảng 22:36 bác sĩ Bích đi về phía cầu thang xuống hầm."</p>
                  `,
                  sig1Role: "Người khai",
                  sig1Name: "Vũ Thanh Thảo",
                  sig2Role: "Điều tra viên ghi biên bản",
                  sig2Name: "Thượng úy Lê Đăng Khoa"
                })
              }
            ]
          },
          {
            id: "hs03",
            code: "HS-03",
            title: "Camera NVR-04 & Zalo / Facebook Messenger",
            countLabel: "2 hệ thống",
            evidence: [
              {
                id: "ev_nvr_cctv",
                code: "NVR-04",
                title: "Nhật ký đầu ghi Camera NVR-04",
                kind: "nvr",
                imgKey: "cam_stairs",
                x: 1246, y: 296, rot: -1.0,
                tooltip: "NVR-04 · 4 kênh hồng ngoại: ghi hình ảnh & nhật ký hoạt động; đối chiếu hình ảnh lúc 22:02 và 22:36, không tự nhận diện tên",
                renderModal: () => renderNVRViewer("grid")
              },
              {
                id: "ev_social_chat",
                code: "UFED-02",
                title: "Tin nhắn Zalo & Facebook Messenger",
                kind: "social",
                x: 1438, y: 304, rot: 1.4,
                tooltip: "UFED-02 · Trích xuất tin nhắn; chỉ hiển thị tên Zalo/Facebook nickname, không khẳng định danh tính từ nội dung chat",
                renderModal: () => renderSocialViewer(0)
              }
            ]
          }
        ],
        3: [
          {
            id: "hs04",
            code: "HS-04",
            title: "Vi vết phòng thí nghiệm & Di chúc mật",
            countLabel: "3 tài liệu",
            evidence: [
              {
                id: "ev_photo_vial",
                code: "ẢNH 03",
                title: "Ảnh 3: Lọ thuốc RX 100 mg & bột trắng",
                kind: "photo",
                imgKey: "photo_vial",
                x: 200, y: 548, rot: -1.2,
                tooltip: "Ảnh 3 · Lọ thuốc kê đơn RX 100 mg bị xé nhãn tên thuốc & cốc bột trắng thu trong túi y tế BS. Bích",
                caption: "Bản ảnh vật chứng số 03: Lọ thuốc kê đơn RX 100 mg bị xé rách phần nhãn tên thuốc đặt cạnh cốc thủy tinh chứa cặn bột trắng thu giữ trong ngăn bí mật túi y tế của BS. Phạm Ngọc Bích."
              },
              {
                id: "ev_lab_trace",
                code: "BL-07",
                title: "Giám định vi vết găng tay & AFIS",
                kind: "doc",
                x: 410, y: 544, rot: 1.1,
                tooltip: "BL-07 · Mảnh găng tay Nitrile xanh & vân tay BS. Bích trên cổ xả máy phát điện và lọ thuốc",
                renderModal: () => renderLegalDoc({
                  org1: "VIỆN KHOA HỌC HÌNH SỰ",
                  org2: "PHÒNG GIÁM ĐỊNH HÓA - SINH & ĐƯỜNG VÂN",
                  title: "KẾT LUẬN GIÁM ĐỊNH VI VẾT VẬT CHẤT & ĐƯỜNG VÂN AFIS",
                  ref: "Số: 312/KLGĐ-VV · Ngày 22/04/2025",
                  bodyHTML: `
                    <table class="doc-table">
                      <thead><tr><th>Vật chứng thu giữ</th><th>Kết quả truy nguyên khoa học</th></tr></thead>
                      <tbody>
                        <tr><td>Dải băng dính y tế trắng & vụn găng tay Nitrile xanh cháy xém trên cổ xả máy phát điện</td><td>Trùng khớp 100% loại băng dính y tế cuộn và găng tay phẫu thuật Nitrile xanh trong túi y tế của <strong>BS. Phạm Ngọc Bích</strong>; trên mặt keo băng dính lưu lại dấu vân tay ngón cái phải của BS. Bích.</td></tr>
                        <tr><td>Lọ thuốc kê đơn nhãn <strong>RX 100 mg</strong> bị xé nhãn</td><td>Bột trắng còn sót trùng khớp hoạt chất gây ngủ trong ấm trà tử sa; mặt trong nắp lọ có đường vân của <strong>BS. Phạm Ngọc Bích</strong>.</td></tr>
                        <tr><td>Ống dẫn khí nhôm bạc 4m thu giữ trong cốp xe BS. Bích</td><td>Bên trong lòng ống bám dày muội khói Diesel máy phát điện hầm biệt thự; đầu ống còn dính sợi keo băng dính y tế trắng.</td></tr>
                      </tbody>
                    </table>
                  `,
                  sig1Role: "Giám định viên hóa - đường vân",
                  sig1Name: "ThS. Đặng Quốc Bảo",
                  sig2Role: "Phó Viện trưởng",
                  sig2Name: "Đại tá Hoàng Minh Tuấn"
                })
              },
              {
                id: "ev_secret_will",
                code: "BL-08",
                title: "Bản thảo Di chúc & Động cơ 45 tỷ",
                kind: "doc",
                x: 620, y: 550, rot: -1.4,
                tooltip: "BL-08 · Ông Triết chuẩn bị ký di chúc tước quyền quản lý Quỹ 45 tỷ của BS. Bích vào sáng 22/04",
                renderModal: () => renderLegalDoc({
                  org1: "VĂN PHÒNG LUẬT SƯ ĐÀ LẠT",
                  org2: "TRÍCH LỤC TÀI LIỆU THU GIỮ TẠI THƯ PHÒNG",
                  title: "BẢN THẢO DI CHÚC SỬA ĐỔI & SAO KÊ QUỸ TỪ THIỆN 45 TỶ",
                  ref: "Tài liệu thu giữ trên bàn làm việc thư phòng · Ngày 22/04/2025",
                  bodyHTML: `
                    <p><strong>1. Nội dung bản thảo di chúc ngày 21/04/2025:</strong> Ông Đặng Minh Triết soạn sẵn văn bản hủy bỏ giấy ủy quyền điều hành Quỹ từ thiện Đồi Thông (số dư <strong>45.000.000.000 đồng</strong>) của BS. Phạm Ngọc Bích do phát hiện dấu hiệu rút ruột 6,2 tỷ đồng qua các hợp đồng thiết bị y tế khống, dự kiến công chứng lúc 08:00 sáng 22/04/2025.</p>
                    <p><strong>2. Tin nhắn đe dọa bị xóa trên Zalo:</strong> Lúc 19:40 ngày 21/04, ông Triết nhắn tin yêu cầu BS. Bích bàn giao toàn bộ sổ sách quỹ vào sáng hôm sau. Đây chính là động cơ khiến BS. Bích ra tay sát hại nạn nhân ngay trong đêm mưa bão để phi tang chứng cứ biển thủ.</p>
                  `,
                  sig1Role: "Đại diện Văn phòng Luật sư",
                  sig1Name: "Luật sư Trịnh Văn Hòa",
                  sig2Role: "Điều tra viên thụ lý",
                  sig2Name: "Thượng úy Lê Đăng Khoa"
                })
              }
            ]
          }
        ]
      };
  
      const STAGES = {
        1: {
          missionTag: "LỆNH GIAO · NHIỆM VỤ 1/3",
          missionTitle: "XÁC ĐỊNH NGUYÊN NHÂN TỬ VONG THẬT SỰ CỦA ÔNG ĐẶNG MINH TRIẾT TRONG THƯ PHÒNG KHÓA TRONG",
          kickerSuffix: "GỬI XUỐNG · NHIỆM VỤ 1/3",
          question: "NẠN NHÂN ĐẶNG MINH TRIẾT TỬ VONG VÌ NGUYÊN NHÂN GÌ?",
          sub: "Đối chiếu biên bản khám nghiệm thư phòng, đồng hồ vỡ 22:40 và kết luận giám định pháp y.",
          type: "mcq",
          options: [
            { key: "A", value: "stroke", text: "Đột quỵ nhồi máu cơ tim do làm việc khuya dưới thời tiết lạnh" },
            { key: "B", value: "co_sedative", text: "Ngộ độc khí CO dẫn từ hầm qua khe thông gió sau khi bị chuốc thuốc ngủ liều cao" },
            { key: "C", value: "suicide", text: "Tự sát bằng thuốc ngủ kê đơn RX 100 mg trong phòng khóa kín" },
            { key: "D", value: "tea_poison", text: "Ngộ độc Xyanua pha trực tiếp trong ấm trà tử sa" }
          ],
          correct: "co_sedative",
          hint: "Kiểm tra BL-02 (Kết luận giám định Pháp y): nồng độ HbCO trong máu nạn nhân lên tới 68,4% kết hợp thuốc ngủ Zolpidem hòa tan trong ấm trà nóng.",
          unlockMsg: "CHÍNH XÁC! Đã giải mã cơ chế phòng kín: nạn nhân uống trà pha thuốc ngủ, tự chốt cửa rồi bị bơm khí CO từ tầng hầm lên. Mở khóa Chặng 2!"
        },
        2: {
          missionTag: "LỆNH GIAO · NHIỆM VỤ 2/3",
          missionTitle: "ĐỐI CHIẾU CAMERA HỒNG NGOẠI NVR-04 & ZALO ĐỂ XÁC ĐỊNH AI ĐÃ DẪN KHÍ ĐỘC VÀO THƯ PHÒNG",
          kickerSuffix: "GỬI XUỐNG · NHIỆM VỤ 2/3",
          question: "HÌNH ẢNH CAMERA NVR-04 PHÁT HIỆN AI MANG ỐNG DẪN KHÍ XUỐNG TẦNG HẦM LÚC 22:36?",
          sub: "Bóc niêm phong HS-02 và HS-03, kiểm tra 4 kênh hồng ngoại đầu ghi NVR-04.",
          type: "mcq",
          options: [
            { key: "A", value: "bao_gen", text: "Quản gia Trần Gia Bảo xuống châm dầu máy phát điện lúc 21:48" },
            { key: "B", value: "nam_door", text: "Con trai Đặng Hoàng Nam đứng trước cửa thư phòng tầng 2 lúc 23:15" },
            { key: "C", value: "bich_pipe", text: "BS. Phạm Ngọc Bích pha thuốc vào ấm trà (22:02) và ôm ống dẫn khí nhôm bạc xuống cầu thang hầm (22:36)" },
            { key: "D", value: "thao_kitchen", text: "Con dâu Vũ Thanh Thảo đi ngang hành lang tầng 1 lúc 22:10" }
          ],
          correct: "bich_pipe",
          hint: "Mở hồ sơ HS-03 → Đầu ghi Camera NVR-04: kiểm tra Kênh 3 (Cầu thang hầm 22:36:45) và Kênh 4 (Phòng trà 22:02:14).",
          unlockMsg: "CHÍNH XÁC! Camera NVR-04 đã bóc trần toàn bộ lời khai gian dối của BS. Phạm Ngọc Bích. Mở khóa Chặng 3!"
        },
        3: {
          missionTag: "LỆNH GIAO · NHIỆM VỤ 3/3",
          missionTitle: "CHỈ ĐÍCH DANH HUNG THỦ CHỦ MƯU SÁT HẠI ÔNG ĐẶNG MINH TRIẾT",
          kickerSuffix: "GỬI XUỐNG · NHIỆM VỤ 3/3",
          question: "AI LÀ HUNG THỦ ĐÃ CHUỐC THUỐC NGỦ VÀ BƠM KHÍ CO SÁT HẠI ÔNG TRIẾT?",
          sub: "Chọn một nghi phạm sau khi đối chiếu vi vết găng tay Nitrile xanh, lọ thuốc RX 100 mg và di chúc 45 tỷ.",
          type: "lineup",
          correct: "char_bich",
          hint: "Đối chiếu Ảnh 2, Ảnh 3 và BL-07: dải băng dính y tế trắng, vụn găng tay Nitrile xanh cháy xém trên cổ xả máy phát điện và lọ thuốc RX 100 mg đều lưu vân tay của BS. Phạm Ngọc Bích.",
          unlockMsg: "PHÁ ÁN THÀNH CÔNG! Toàn bộ chuỗi chứng cứ vật chất, camera NVR-04 và động cơ biển thủ Quỹ 45 tỷ đã khóa chặt bị can BS. Phạm Ngọc Bích!"
        }
      };
  
      /* ================= GAME STATE ================= */
      const state = {
        stage: 1,
        score: 1000,
        unsealedFolders: new Set(),
        viewedEvidence: new Set(),
        spawnedEvidence: [],
        wires: [],
        itemPositions: {},
        bustedClaims: new Set(),
        hintsUsed: { 1: false, 2: false, 3: false },
        selectedAnswer: null
      };
  
      /* ================= BOOT SEQUENCE ================= */
      function runBootLoader() {
        const fill = document.getElementById("bootBarFill");
        const pct = document.getElementById("bootPctText");
        const status = document.getElementById("bootStatusText");
        const steps = [
          { p: 24, t: "ĐANG NẠP BÚT LỤC HIỆN TRƯỜNG" },
          { p: 56, t: "KẾT NỐI ĐẦU GHI CAMERA NVR-04" },
          { p: 84, t: "ĐỒNG BỘ GIỌNG BÁO ÁN TIẾNG VIỆT" },
          { p: 100, t: "SẴN SÀNG" }
        ];
        let idx = 0;
        const timer = setInterval(() => {
          if (idx >= steps.length) {
            clearInterval(timer);
            setTimeout(() => {
              document.getElementById("bootLoader").classList.add("hidden");
            }, 260);
            return;
          }
          fill.style.width = steps[idx].p + "%";
          pct.textContent = steps[idx].p + "%";
          status.textContent = steps[idx].t;
          idx += 1;
        }, 240);
      }
  
      /* ================= INTRO FLOW ================= */
      bindImgFallback(document.getElementById("introBgImg"), "bg_villa", "BIỆT THỰ ĐỒI THÔNG SỐ 18", "ĐÊM MƯA BÃO · 21/04/2025");
  
      function getDispatchScript() {
        const name = SoundEngine.gender === "male" ? "Thượng úy Khoa" : "Thượng úy Mai Linh";
        return `Alô. ${name} đây. Anh chị nghe cho kỹ giùm tôi. Tôi đang ở hiện trường biệt thự gỗ trên đồi thông số 18. Ông Đặng Minh Triết, sáu mươi tư tuổi, vừa được phát hiện tử vong trong thư phòng tầng hai, cửa gỗ chốt chặt từ bên trong, ngoài trời mưa bão không có dấu vết cạy phá. Nhưng kết quả khám nghiệm hiện trường có nhiều điểm rất bất thường. Toàn bộ bút lục, ảnh pháp y và dữ liệu đầu ghi camera NVR-04 đã được chuyển thẳng về bàn chuyên án. Anh chị mở hồ sơ điều tra ngay!`;
      }
  
      let typewriterTimer = null;
      function playCallDialogue() {
        const fullText = getDispatchScript();
        const box = document.getElementById("callTranscript");
        box.textContent = "";
        clearInterval(typewriterTimer);
        let i = 0;
        typewriterTimer = setInterval(() => {
          box.textContent += fullText.charAt(i);
          i += 1;
          if (i >= fullText.length) clearInterval(typewriterTimer);
        }, 28);
        SoundEngine.speakVietnamese(fullText);
      }
  
      document.getElementById("btnStartShift").addEventListener("click", () => {
        SoundEngine.ensureCtx();
        SoundEngine.resumeMusic();
        document.getElementById("phaseShift").style.display = "none";
        document.getElementById("phaseRing").style.display = "flex";
        document.getElementById("introScreen").classList.add("ringing");
        SoundEngine.startRinging();
      });
  
      document.getElementById("btnPickUpCall").addEventListener("click", () => {
        SoundEngine.stopRinging();
        SoundEngine.playFoley("pin");
        document.getElementById("introScreen").classList.remove("ringing");
        document.getElementById("phaseRing").style.display = "none";
        document.getElementById("phaseCall").style.display = "block";
        playCallDialogue();
      });
  
      document.getElementById("btnDeclineCall").addEventListener("click", () => {
        SoundEngine.stopRinging();
        SoundEngine.stopVoice();
        document.getElementById("introScreen").classList.add("hidden");
        centerBoard();
        SoundEngine.startInvestigationMusic();
      });
  
      document.getElementById("btnReplayVoice").addEventListener("click", () => {
        playCallDialogue();
      });
  
      document.getElementById("btnEnterDesk").addEventListener("click", () => {
        SoundEngine.stopVoice();
        SoundEngine.playFoley("paper");
        document.getElementById("introScreen").classList.add("hidden");
        centerBoard();
        SoundEngine.startInvestigationMusic();
      });
  
      document.getElementById("btnSkipIntro").addEventListener("click", () => {
        SoundEngine.stopRinging();
        SoundEngine.stopVoice();
        document.getElementById("introScreen").classList.add("hidden");
        centerBoard();
        SoundEngine.startInvestigationMusic();
      });
  
      document.getElementById("btnReopenCall").addEventListener("click", () => {
        document.getElementById("introScreen").classList.remove("hidden", "ringing");
        document.getElementById("phaseShift").style.display = "none";
        document.getElementById("phaseRing").style.display = "none";
        document.getElementById("phaseCall").style.display = "block";
        SoundEngine.startIntroMusic();
        playCallDialogue();
      });
  
      function toggleOfficerGender() {
        SoundEngine.setGender(SoundEngine.gender === "male" ? "female" : "male");
        showToast(`Đã chuyển giọng chỉ huy: ${SoundEngine.gender === "male" ? "Nam (Thượng úy Khoa)" : "Nữ (Thượng úy Mai Linh)"}`);
      }
  
      document.getElementById("btnGenderIntro").addEventListener("click", toggleOfficerGender);
      document.getElementById("btnGenderHud").addEventListener("click", toggleOfficerGender);
  
      function testVietnameseVoice() {
        const sample = SoundEngine.gender === "male"
          ? "Alô, Thượng úy Khoa báo cáo. Hệ thống giọng đọc tiếng Việt đã sẵn sàng phục vụ điều tra."
          : "Alô, Thượng úy Mai Linh báo cáo. Hệ thống giọng đọc tiếng Việt đã sẵn sàng phục vụ điều tra.";
        SoundEngine.speakVietnamese(sample);
        showToast("Đang phát thử giọng đọc tiếng Việt chuẩn");
      }
  
      document.getElementById("btnTestVoiceIntro").addEventListener("click", testVietnameseVoice);
      document.getElementById("btnTestVoiceHud").addEventListener("click", testVietnameseVoice);
  
      function toggleSound() {
        SoundEngine.enabled = !SoundEngine.enabled;
        if (!SoundEngine.enabled) {
          SoundEngine.stopRinging();
          SoundEngine.stopVoice();
          SoundEngine.stopTensionAmbience();
          SoundEngine.stopSfx();
        } else if (document.getElementById("verdictScreen").classList.contains("open")) {
          SoundEngine.startAnswerMusic();
        } else if (document.getElementById("introScreen").classList.contains("hidden")) {
          if (document.getElementById("finalReportMask").classList.contains("open") || document.getElementById("endingScreen").classList.contains("open")) {
            SoundEngine.startEndingMusic();
          } else {
            SoundEngine.startInvestigationMusic();
          }
        } else {
          SoundEngine.startIntroMusic();
        }
        document.getElementById("btnSoundIntro").textContent = `ÂM THANH: ${SoundEngine.enabled ? "BẬT" : "TẮT"}`;
        document.getElementById("btnSoundHud").textContent = `Âm thanh: ${SoundEngine.enabled ? "Bật" : "Tắt"}`;
      }
  
      document.getElementById("btnSoundIntro").addEventListener("click", toggleSound);
      document.getElementById("btnSoundHud").addEventListener("click", toggleSound);
  
      /* ================= CORKBOARD PAN / ZOOM & YARN WIRING ================= */
      const boardViewport = document.getElementById("boardViewport");
      const boardWorld = document.getElementById("boardWorld");
      const wireSvg = document.getElementById("wireSvg");
      const hoverTooltip = document.getElementById("hoverTooltip");
  
      const WORLD_W = 2000;
      const WORLD_H = 1260;
      let view = { x: 20, y: 12, scale: 0.84 };
      let panning = false;
      let panOrigin = { x: 0, y: 0 };
  
      let draggingCard = null;
      let dragOffset = { x: 0, y: 0 };
      let dragMoved = false;
  
      let wireStartId = null;
      let draftLine = null;
  
      function applyBoardTransform() {
        boardWorld.style.transform = `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`;
        document.getElementById("zoomValText").textContent = `${Math.round(view.scale * 100)}%`;
      }
  
      function centerBoard() {
        const r = boardViewport.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const fit = Math.min((r.width - 280) / 1450, (r.height - 60) / 860);
        view.scale = Math.max(0.55, Math.min(1.0, fit));
        view.x = 24;
        view.y = 14;
        applyBoardTransform();
      }
  
      function zoomBoard(factor, cx, cy) {
        const next = Math.max(0.45, Math.min(1.5, view.scale * factor));
        view.x = cx - (cx - view.x) * (next / view.scale);
        view.y = cy - (cy - view.y) * (next / view.scale);
        view.scale = next;
        applyBoardTransform();
      }
  
      function getPinCenter(itemId) {
        const el = document.querySelector(`.desk-item[data-id="${itemId}"]`);
        if (!el) return { x: 0, y: 0 };
        return {
          x: parseFloat(el.style.left) + el.offsetWidth / 2,
          y: parseFloat(el.style.top) + 1
        };
      }
  
      function renderWires() {
        wireSvg.innerHTML = "";
        state.wires.forEach((w, idx) => {
          const p1 = getPinCenter(w.from);
          const p2 = getPinCenter(w.to);
          const mx = (p1.x + p2.x) / 2;
          const sag = Math.min(68, Math.hypot(p2.x - p1.x, p2.y - p1.y) * 0.14);
          const my = (p1.y + p2.y) / 2 + sag;
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", `M ${p1.x} ${p1.y} Q ${mx} ${my} ${p2.x} ${p2.y}`);
          path.setAttribute("class", "yarn-line");
          path.addEventListener("pointerdown", e => e.stopPropagation());
          path.addEventListener("click", e => {
            e.stopPropagation();
            state.wires.splice(idx, 1);
            renderWires();
            SoundEngine.playFoley("pin");
            showToast("Đã gỡ dây chỉ đỏ");
          });
          wireSvg.appendChild(path);
        });
      }
  
      function attachBoardCardEvents(el, tooltipText, onOpenFn) {
        const pin = el.querySelector(".red-pin");
  
        el.addEventListener("pointerenter", () => {
          if (!tooltipText) return;
          hoverTooltip.textContent = tooltipText;
          hoverTooltip.style.display = "block";
        });
  
        el.addEventListener("pointermove", e => {
          if (hoverTooltip.style.display === "block") {
            hoverTooltip.style.left = `${Math.min(window.innerWidth - 330, e.clientX + 14)}px`;
            hoverTooltip.style.top = `${Math.max(10, e.clientY - 38)}px`;
          }
        });
  
        el.addEventListener("pointerleave", () => {
          hoverTooltip.style.display = "none";
        });
  
        pin.addEventListener("pointerdown", e => {
          e.stopPropagation();
          wireStartId = el.dataset.id;
          pin.classList.add("active-pin");
          const p = getPinCenter(wireStartId);
          draftLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
          draftLine.setAttribute("x1", p.x);
          draftLine.setAttribute("y1", p.y);
          draftLine.setAttribute("x2", p.x);
          draftLine.setAttribute("y2", p.y);
          draftLine.setAttribute("class", "yarn-draft");
          wireSvg.appendChild(draftLine);
          SoundEngine.playFoley("pin");
        });
  
        pin.addEventListener("pointerup", e => {
          e.stopPropagation();
          const targetId = el.dataset.id;
          if (wireStartId && wireStartId !== targetId) {
            const exists = state.wires.some(
              w => (w.from === wireStartId && w.to === targetId) || (w.from === targetId && w.to === wireStartId)
            );
            if (!exists) {
              state.wires.push({ from: wireStartId, to: targetId });
              SoundEngine.playFoley("pin");
              showToast("Đã nối chỉ đỏ liên kết chứng cứ");
            }
          }
          clearDraftWire();
          renderWires();
        });
  
        el.addEventListener("pointerdown", e => {
          if (e.target.classList.contains("red-pin")) return;
          e.stopPropagation();
          draggingCard = el;
          dragMoved = false;
          el.classList.add("dragging");
          const rect = boardViewport.getBoundingClientRect();
          const wx = (e.clientX - rect.left - view.x) / view.scale;
          const wy = (e.clientY - rect.top - view.y) / view.scale;
          dragOffset.x = wx - parseFloat(el.style.left);
          dragOffset.y = wy - parseFloat(el.style.top);
        });
  
        el.addEventListener("click", e => {
          if (e.target.classList.contains("red-pin")) return;
          hoverTooltip.style.display = "none";
          if (!dragMoved && onOpenFn) onOpenFn();
        });
      }
  
      function clearDraftWire() {
        document.querySelectorAll(".active-pin").forEach(p => p.classList.remove("active-pin"));
        if (draftLine) {
          draftLine.remove();
          draftLine = null;
        }
        wireStartId = null;
      }
  
      boardViewport.addEventListener("pointerdown", e => {
        if (e.target.closest(".folder-dock") || e.target.closest(".board-zoom-bar") || e.target.closest(".btn-submit-stage")) return;
        panning = true;
        panOrigin.x = e.clientX - view.x;
        panOrigin.y = e.clientY - view.y;
      });
  
      window.addEventListener("pointermove", e => {
        if (wireStartId && draftLine) {
          const rect = boardViewport.getBoundingClientRect();
          const wx = (e.clientX - rect.left - view.x) / view.scale;
          const wy = (e.clientY - rect.top - view.y) / view.scale;
          draftLine.setAttribute("x2", wx);
          draftLine.setAttribute("y2", wy);
          return;
        }
        if (draggingCard) {
          const rect = boardViewport.getBoundingClientRect();
          const wx = (e.clientX - rect.left - view.x) / view.scale - dragOffset.x;
          const wy = (e.clientY - rect.top - view.y) / view.scale - dragOffset.y;
          const oldX = parseFloat(draggingCard.style.left);
          const oldY = parseFloat(draggingCard.style.top);
          if (Math.hypot(wx - oldX, wy - oldY) > 6) dragMoved = true;
          if (dragMoved) {
            const cx = Math.max(16, Math.min(WORLD_W - draggingCard.offsetWidth - 16, wx));
            const cy = Math.max(16, Math.min(WORLD_H - draggingCard.offsetHeight - 16, wy));
            draggingCard.style.left = `${cx}px`;
            draggingCard.style.top = `${cy}px`;
            state.itemPositions[draggingCard.dataset.id] = { x: cx, y: cy };
            renderWires();
          }
          return;
        }
        if (panning) {
          view.x = e.clientX - panOrigin.x;
          view.y = e.clientY - panOrigin.y;
          applyBoardTransform();
        }
      });
  
      window.addEventListener("pointerup", () => {
        if (wireStartId) clearDraftWire();
        if (draggingCard) {
          draggingCard.classList.remove("dragging");
          draggingCard = null;
        }
        panning = false;
      });
  
      boardViewport.addEventListener("wheel", e => {
        e.preventDefault();
        const rect = boardViewport.getBoundingClientRect();
        zoomBoard(e.deltaY < 0 ? 1.1 : 0.9, e.clientX - rect.left, e.clientY - rect.top);
      }, { passive: false });
  
      /* ================= RENDER BOARD SUSPECTS, EVIDENCE & FOLDERS ================= */
      function renderBoard(newlyAddedIds = []) {
        document.querySelectorAll(".desk-item").forEach(n => n.remove());
  
        // 1. 5 Suspects / Victim Polaroids
        SUSPECTS.forEach(s => {
          const pos = state.itemPositions[s.id] || { x: s.x, y: s.y };
          const el = document.createElement("div");
          el.className = "desk-item";
          el.dataset.id = s.id;
          el.style.left = `${pos.x}px`;
          el.style.top = `${pos.y}px`;
          el.style.setProperty("--rot", `${s.rot}deg`);
          el.style.transform = `rotate(${s.rot}deg)`;
          el.innerHTML = `
            <div class="red-pin"></div>
            <div class="suspect-pin-card">
              <div class="suspect-photo-box">
                <img alt="${s.name}" draggable="false" />
                ${s.isVictim ? `<div class="victim-stamp">NẠN NHÂN</div>` : ""}
              </div>
              <div class="suspect-label-strip ${s.isVictim ? "is-victim" : ""}">
                <strong>${s.shortLabel.split("·")[0]}</strong> · ${s.shortLabel.split("·")[1] || ""}
              </div>
            </div>
          `;
          bindImgFallback(el.querySelector("img"), s.id, s.name, s.role);
          attachBoardCardEvents(el, `${s.name} · ${s.role}`, () => openSuspectDossier(s));
          boardWorld.appendChild(el);
        });
  
        // 2. Unsealed Evidence Cards
        state.spawnedEvidence.forEach((ev, idx) => {
          const pos = state.itemPositions[ev.id] || { x: ev.x, y: ev.y };
          const isNew = !state.viewedEvidence.has(ev.id);
          const justSpawned = newlyAddedIds.includes(ev.id);
          const el = document.createElement("div");
          el.className = `desk-item ${justSpawned ? "fly-in" : ""}`;
          el.dataset.id = ev.id;
          el.style.left = `${pos.x}px`;
          el.style.top = `${pos.y}px`;
          el.style.setProperty("--rot", `${ev.rot}deg`);
          el.style.transform = `rotate(${ev.rot}deg)`;
          if (justSpawned) el.style.animationDelay = `${idx * 0.08}s`;
  
          let innerVisual = "";
          if (ev.kind === "photo" || ev.kind === "nvr") {
            innerVisual = `<img alt="${ev.title}" draggable="false" />`;
          } else if (ev.kind === "social") {
            innerVisual = `
              <div class="ev-doc-mini" style="background:#0f172a;color:#f8fafc;">
                <div class="ev-doc-mini-head" style="color:#38bdf8;border-color:#334155;">ZALO & MESSENGER</div>
                <div>Trích xuất dữ liệu trò chuyện UFED từ 03 thiết bị liên quan đêm 21/04.</div>
              </div>
            `;
          } else {
            innerVisual = `
              <div class="ev-doc-mini">
                <div class="ev-doc-mini-head">${ev.code}</div>
                <div>${ev.title}</div>
              </div>
            `;
          }
  
          el.innerHTML = `
            <div class="red-pin"></div>
            <div class="ev-board-card">
              ${isNew ? `<div class="ev-new-ribbon">MỚI</div>` : ""}
              <div class="ev-thumb">
                ${innerVisual}
                <div class="ev-code-badge">${ev.code}</div>
              </div>
              <div class="ev-caption-strip">${ev.title}</div>
            </div>
          `;
  
          if (ev.kind === "photo" || ev.kind === "nvr") {
            bindImgFallback(el.querySelector("img"), ev.imgKey, ev.code, ev.title);
          }
  
          attachBoardCardEvents(el, ev.tooltip, () => openEvidenceLightbox(ev));
          boardWorld.appendChild(el);
        });
  
        renderWires();
        renderFolderDock();
        updateStageUI();
      }
  
      function getVisibleFoldersForCurrentStage() {
        // Show folders for current stage + already unsealed folders from prior stages
        const list = [];
        for (let st = 1; st <= state.stage; st++) {
          (FOLDERS_BY_STAGE[st] || []).forEach(f => {
            if (st === state.stage || state.unsealedFolders.has(f.id)) {
              list.push({ ...f, stageNum: st });
            }
          });
        }
        return list;
      }
  
      function renderFolderDock() {
        const dockList = document.getElementById("dockList");
        const folders = getVisibleFoldersForCurrentStage();
        const unsealedCount = folders.filter(f => !state.unsealedFolders.has(f.id)).length;
        document.getElementById("dockHeader").textContent = `HỒ SƠ CHẶNG ${state.stage} · CHƯA MỞ ${unsealedCount}`;
  
        dockList.innerHTML = "";
        folders.forEach(folder => {
          const isOpen = state.unsealedFolders.has(folder.id);
          const card = document.createElement("div");
          card.className = `manila-card ${isOpen ? "unsealed" : ""}`;
          card.innerHTML = `
            <div class="manila-code">${folder.code} · CHẶNG ${folder.stageNum}</div>
            <div class="manila-title">${folder.title}</div>
            <div class="manila-count">${folder.countLabel}</div>
            <div class="seal-ribbon">${isOpen ? "ĐÃ BÓC" : "NIÊM PHONG"}</div>
          `;
          card.addEventListener("click", () => handleUnsealFolder(folder));
          dockList.appendChild(card);
        });
      }
  
      function handleUnsealFolder(folder) {
        if (!state.unsealedFolders.has(folder.id)) {
          state.unsealedFolders.add(folder.id);
          SoundEngine.playFoley("paper");
          const addedIds = [];
          folder.evidence.forEach((ev, i) => {
            if (!state.spawnedEvidence.some(x => x.id === ev.id)) {
              state.spawnedEvidence.push(ev);
              addedIds.push(ev.id);
              setTimeout(() => SoundEngine.playFoley("pin"), 140 + i * 110);
            }
          });
          renderBoard(addedIds);
          showToast(`Đã bóc niêm phong ${folder.code}: ${folder.title}`);
          if (folder.evidence.length) {
            setTimeout(() => openEvidenceLightbox(folder.evidence[0], folder), 380);
          }
        } else {
          SoundEngine.playFoley("paper");
          if (folder.evidence.length) {
            openEvidenceLightbox(folder.evidence[0], folder);
          }
        }
      }
  
      /* ================= LIGHTBOX VIEWER ================= */
      const lightboxMask = document.getElementById("lightboxMask");
      const lbTabs = document.getElementById("lbTabs");
      const lbBody = document.getElementById("lbBody");
  
      function openSuspectDossier(s) {
        SoundEngine.playFoley("paper");
        document.getElementById("lbTitle").textContent = `PHIẾU XÁC MINH NHÂN THÂN · ${s.name.toUpperCase()}`;
        document.getElementById("lbSub").textContent = `SỐ CCCD: ${s.cccd} · ${s.role.toUpperCase()}`;
        lbTabs.innerHTML = "";
        lbBody.innerHTML = `
          <div class="doc-sheet">
            <div class="nat-head">
              <div><span>CÔNG AN TỈNH LÂM ĐỒNG</span><br/><strong>PHÒNG CẢNH SÁT HÌNH SỰ</strong><div class="nat-line"></div></div>
              <div><strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong><br/><span>Độc lập - Tự do - Hạnh phúc</span><div class="nat-line"></div></div>
            </div>
            <div class="doc-h1">PHIẾU XÁC MINH NHÂN THÂN & QUAN HỆ</div>
            <div class="doc-ref">Mã hồ sơ: HS-02/2025 · Số CCCD: ${s.cccd}</div>
            <div style="display:flex;gap:22px;align-items:flex-start;margin:18px 0;flex-wrap:wrap;">
              <img id="modalSuspectImg" style="width:154px;height:186px;object-fit:cover;object-position:center 16%;border:1.5px solid #8c8474;" />
              <div style="flex:1;min-width:240px;">
                <p><strong>Họ và tên:</strong> ${s.name.toUpperCase()}</p>
                <p><strong>Vai trò:</strong> ${s.role}</p>
                <p><strong>Nghề nghiệp:</strong> ${s.job}</p>
                <p><strong>Tài liệu trinh sát ghi nhận:</strong> ${s.bio}</p>
              </div>
            </div>
            <div class="sig-grid">
              <div><strong>Cán bộ xác minh</strong><div style="margin-top:26px;font-weight:700;">Đại úy Nguyễn Thành Long</div></div>
              <div><strong>Chỉ huy Tổ điều tra</strong><div style="margin-top:26px;font-weight:700;">Thượng úy Lê Đăng Khoa</div></div>
            </div>
          </div>
        `;
        bindImgFallback(document.getElementById("modalSuspectImg"), s.id, s.name, s.role);
        lightboxMask.classList.add("open");
      }
  
      function openEvidenceLightbox(ev, parentFolder = null) {
        if (!state.viewedEvidence.has(ev.id)) {
          state.viewedEvidence.add(ev.id);
          renderBoard();
        }
        SoundEngine.playFoley("paper");
        document.getElementById("lbTitle").textContent = `${ev.code} · ${ev.title}`;
        document.getElementById("lbSub").textContent = "BẤM ESC HOẶC NỀN TỐI ĐỂ ĐÓNG";
  
        lbTabs.innerHTML = "";
        const folder = parentFolder || findFolderForEvidence(ev.id);
        if (folder && folder.evidence.length > 1) {
          folder.evidence.forEach(item => {
            const btn = document.createElement("button");
            btn.className = `lb-tab-btn ${item.id === ev.id ? "active" : ""}`;
            btn.textContent = `${item.code}: ${item.title}`;
            btn.addEventListener("click", () => openEvidenceLightbox(item, folder));
            lbTabs.appendChild(btn);
          });
        }
  
        if (ev.kind === "photo") {
          renderPhotoWithLoupe(ev.imgKey, ev.code, ev.title, ev.caption);
        } else if (ev.renderModal) {
          ev.renderModal();
        }
        lightboxMask.classList.add("open");
      }
  
      function findFolderForEvidence(evId) {
        for (const st of [1, 2, 3]) {
          for (const f of (FOLDERS_BY_STAGE[st] || [])) {
            if (f.evidence.some(e => e.id === evId)) return f;
          }
        }
        return null;
      }
  
      function renderPhotoWithLoupe(imgKey, code, title, caption) {
        lbBody.innerHTML = `
          <div class="photo-showcase">
            <div class="loupe-container" id="loupeBox">
              <img id="loupeImg" alt="${title}" draggable="false" />
              <div class="loupe-glass" id="loupeGlass"></div>
            </div>
            <div class="photo-showcase-cap">
              <div><strong>${code}:</strong> ${caption}</div>
            </div>
          </div>
        `;
        const img = document.getElementById("loupeImg");
        const box = document.getElementById("loupeBox");
        const glass = document.getElementById("loupeGlass");
        bindImgFallback(img, imgKey, code, title);
  
        box.addEventListener("pointermove", e => {
          const r = box.getBoundingClientRect();
          const x = e.clientX - r.left;
          const y = e.clientY - r.top;
          glass.style.display = "block";
          glass.style.backgroundImage = `url('${img.currentSrc || img.src}')`;
          glass.style.left = `${Math.max(0, Math.min(r.width - 184, x - 92))}px`;
          glass.style.top = `${Math.max(0, Math.min(r.height - 184, y - 92))}px`;
          const zoom = 2.5;
          glass.style.backgroundSize = `${r.width * zoom}px ${r.height * zoom}px`;
          glass.style.backgroundPosition = `${-(x * zoom - 92)}px ${-(y * zoom - 92)}px`;
        });
  
        box.addEventListener("pointerleave", () => {
          glass.style.display = "none";
        });
      }
  
      function renderLegalDoc({ org1, org2, title, ref, bodyHTML, sig1Role, sig1Name, sig2Role, sig2Name }) {
        lbBody.innerHTML = `
          <div class="doc-sheet">
            <div class="nat-head">
              <div><span>${org1}</span><br/><strong>${org2}</strong><div class="nat-line"></div></div>
              <div><strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong><br/><span>Độc lập - Tự do - Hạnh phúc</span><div class="nat-line"></div></div>
            </div>
            <div class="doc-h1">${title}</div>
            <div class="doc-ref">${ref}</div>
            ${bodyHTML}
            <div class="sig-grid">
              <div><strong>${sig1Role}</strong><div style="margin-top:26px;font-weight:700;">${sig1Name}</div></div>
              <div><strong>${sig2Role}</strong><div style="margin-top:26px;font-weight:700;">${sig2Name}</div></div>
            </div>
          </div>
        `;
      }
  
      function renderStatementBich() {
        const c1 = state.bustedClaims.has("bich_c1");
        const c2 = state.bustedClaims.has("bich_c2");
        lbBody.innerHTML = `
          <div class="doc-sheet">
            <div class="nat-head">
              <div><span>CÔNG AN TỈNH LÂM ĐỒNG</span><br/><strong>TỔ ĐIỀU TRA HÌNH SỰ</strong><div class="nat-line"></div></div>
              <div><strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong><br/><span>Độc lập - Tự do - Hạnh phúc</span><div class="nat-line"></div></div>
            </div>
            <div class="doc-h1">BIÊN BẢN GHI LỜI KHAI</div>
            <div class="doc-ref">Số: 03/BB-LK · Lập hồi 01:15 ngày 22/04/2025 · Người khai riêng: BS. Phạm Ngọc Bích</div>
            <p><strong>Người khai:</strong> Phạm Ngọc Bích · Sinh năm: 1977 · Nghề nghiệp: Bác sĩ nội khoa · Bác sĩ điều trị riêng.</p>
            <p>"Tối 21/04/2025 tôi ở lại biệt thự đồi thông để theo dõi huyết áp cho anh Triết.
              <span class="claim-highlight ${c1 ? "busted" : ""}" data-bust="bich_c1">Lúc 22:02 tôi chỉ pha ấm trà hoa cúc thảo mộc thông thường để anh Triết dễ ngủ, tuyệt đối không bỏ bất kỳ viên thuốc ngủ nào vào ấm trà.</span>
            </p>
            <p>Sau khi pha trà xong tôi về phòng nghỉ tầng 1 đọc sách.
              <span class="claim-highlight ${c2 ? "busted" : ""}" data-bust="bich_c2">Suốt đêm mưa bão tôi không hề bước chân xuống cầu thang tầng hầm hay chạm vào máy phát điện dự phòng.</span>"
            </p>
            <div class="sig-grid">
              <div><strong>Người khai</strong><div style="margin-top:26px;font-weight:700;">Phạm Ngọc Bích</div></div>
              <div><strong>Điều tra viên ghi biên bản</strong><div style="margin-top:26px;font-weight:700;">Thượng úy Lê Đăng Khoa</div></div>
            </div>
          </div>
        `;
        lbBody.querySelectorAll("[data-bust]").forEach(span => {
          span.addEventListener("click", () => {
            const key = span.dataset.bust;
            if (state.bustedClaims.has(key)) return;
            state.bustedClaims.add(key);
            span.classList.add("busted");
            SoundEngine.playFoley("stamp");
            showToast("Đã đối chiếu Camera NVR-04 & bác bỏ lời khai gian dối!");
          });
        });
      }
  
      /* ================= REALISTIC NVR-04 CCTV SOFTWARE ================= */
      function renderNVRViewer(mode = "grid") {
        const cams = [
          {
            id: "cam1",
            code: "CAM 01 · HÀNH LANG TẦNG 2",
            time: "2025-04-21 23:15:10",
            imgKey: "cam_hallway",
            alert: false,
            note: "Một người đến gõ cửa thư phòng; không có phản hồi từ bên trong."
          },
          {
            id: "cam2",
            code: "CAM 02 · TẦNG HẦM MÁY PHÁT",
            time: "2025-04-21 21:48:20",
            imgKey: "cam_basement",
            alert: false,
            note: "Một người thao tác tại máy phát điện dự phòng trong tầng hầm."
          },
          {
            id: "cam3",
            code: "CAM 03 · CẦU THANG TẦNG HẦM",
            time: "2025-04-21 22:36:45",
            imgKey: "cam_stairs",
            alert: true,
            note: "Một người đeo găng tay ôm ống dẫn khí nhôm bạc đi xuống hầm."
          },
          {
            id: "cam4",
            code: "CAM 04 · PHÒNG TRÀ TẦNG 1",
            time: "2025-04-21 22:02:14",
            imgKey: "cam_tea",
            alert: true,
            note: "Một người mặc blouse trắng đổ bột trắng từ một lọ vào ấm trà tử sa."
          }
        ];
  
        lbBody.innerHTML = `
          <div class="nvr-shell">
            <div class="nvr-top">
              <div><span class="nvr-dot"></span><strong>Trình xem camera NVR-04</strong> · Đầu ghi 4 kênh hồng ngoại · Đã kết nối</div>
              <div>Giờ thiết bị: 22/04/2025 00:18:04</div>
            </div>
            <div class="nvr-grid-layout">
              <div class="nvr-sidebar">
                <div class="nvr-sec-title">KÊNH CAMERA</div>
                <button class="nvr-nav-btn ${mode === "grid" ? "active" : ""}" data-nvrmode="grid">⊞ Xem cả 4 kênh (Lưới)</button>
                <button class="nvr-nav-btn ${mode === "cam3" ? "active" : ""}" data-nvrmode="cam3">● Kênh 3 · Cầu thang hầm</button>
                <button class="nvr-nav-btn ${mode === "cam4" ? "active" : ""}" data-nvrmode="cam4">● Kênh 4 · Phòng trà tầng 1</button>
                <div class="nvr-sec-title">CHỨC NĂNG</div>
                <button class="nvr-nav-btn ${mode === "logs" ? "active" : ""}" data-nvrmode="logs">≡ Nhật ký sự kiện chuyển động</button>
              </div>
              <div class="nvr-main" id="nvrMainPane"></div>
            </div>
          </div>
        `;
  
        const mainPane = document.getElementById("nvrMainPane");
        if (mode === "logs") {
          mainPane.innerHTML = `
            <div style="margin-bottom:10px;color:#38bdf8;">NHẬT KÝ SỰ KIỆN PHÁT HIỆN CHUYỂN ĐỘNG ĐÊM 21/04/2025</div>
            <table class="nvr-log-table">
              <thead><tr><th>STT</th><th>Kênh</th><th>Thời gian</th><th>Mô tả hình ảnh / sự kiện</th></tr></thead>
              <tbody>
                <tr><td>1</td><td>Kênh 2 · Tầng hầm</td><td>21:48:20</td><td>Một người châm dầu cho máy phát điện; rời hầm lúc 21:54:10.</td></tr>
                <tr style="background:rgba(239,68,68,0.12);"><td>2</td><td style="color:#f87171;">Kênh 4 · Phòng trà</td><td>22:02:14</td><td>Một người mặc blouse trắng đổ bột trắng từ một lọ vào ấm trà tử sa.</td></tr>
                <tr style="background:rgba(239,68,68,0.12);"><td>3</td><td style="color:#f87171;">Kênh 3 · Cầu thang hầm</td><td>22:36:45</td><td>Một người đeo găng tay ôm ống dẫn khí nhôm bạc xuống hầm, kết nối vào cổ xả máy phát điện.</td></tr>
                <tr><td>4</td><td>Kênh 1 · Hành lang T2</td><td>23:15:10</td><td>Một người gõ cửa thư phòng; không có phản hồi.</td></tr>
              </tbody>
            </table>
          `;
        } else if (mode === "cam3" || mode === "cam4") {
          const c = cams.find(x => x.id === mode);
          mainPane.innerHTML = `
            <div class="cam-feed-box alert-cam">
              <img id="singleCamImg" />
              <div class="cam-scanlines"></div>
              <div class="cam-osd-top"><span>${c.code}</span><span style="color:#ef4444;">● REC IR</span></div>
              <div class="cam-osd-bot">${c.time} · ${c.note}</div>
            </div>
          `;
          bindImgFallback(document.getElementById("singleCamImg"), c.imgKey, c.code, c.time);
        } else {
          mainPane.innerHTML = `
            <div class="cam-cards-grid">
              ${cams.map(c => `
                <div class="cam-feed-box ${c.alert ? "alert-cam" : ""}">
                  <img data-camkey="${c.imgKey}" />
                  <div class="cam-scanlines"></div>
                  <div class="cam-osd-top"><span>${c.code}</span><span style="color:${c.alert ? "#ef4444" : "#94a3b8"};">● REC</span></div>
                  <div class="cam-osd-bot">${c.time} · ${c.note}</div>
                </div>
              `).join("")}
            </div>
          `;
          mainPane.querySelectorAll("img[data-camkey]").forEach(img => {
            const c = cams.find(x => x.imgKey === img.dataset.camkey);
            bindImgFallback(img, c.imgKey, c.code, c.time);
          });
        }
  
        lbBody.querySelectorAll("[data-nvrmode]").forEach(btn => {
          btn.addEventListener("click", () => {
            SoundEngine.playFoley("pin");
            renderNVRViewer(btn.dataset.nvrmode);
          });
        });
      }
  
      /* ================= ZALO & FACEBOOK MESSENGER FORENSICS ================= */
      function renderSocialViewer(tabIdx = 0) {
        const threads = [
          {
            tabLabel: "Zalo · @bich.doctor",
            platform: "zalo",
            contactName: "@minhtriet.villa",
            contactSub: "Zalo · trích xuất UFED",
            avatarKey: null,
            messages: [
              { me: false, text: "@bich.doctor thu xếp sáng mai 08:00 có mặt tại thư phòng bàn giao lại toàn bộ sổ sách và con dấu Quỹ từ thiện Đồi Thông 45 tỷ.", time: "19:40 · 21/04" },
              { me: true, text: "@minhtriet.villa tối nay mưa lớn tôi ở lại biệt thự kiểm tra huyết áp rồi sáng mai bàn giao đầy đủ.", time: "19:44 · 21/04" },
              { me: false, text: "Tôi đã kiểm tra xong các hợp đồng mua thiết bị y tế khống 6,2 tỷ. Tôi đang viết lại di chúc hủy toàn bộ quyền quản lý của bạn.", time: "19:48 · 21/04" }
            ]
          },
          {
            tabLabel: "Facebook Messenger · @hoangnam.ceo",
            platform: "fb",
            contactName: "@thanhthao.ka",
            contactSub: "Messenger · trích xuất",
            avatarKey: null,
            messages: [
              { me: true, text: "Hâm nóng nồi cháo gà dưới bếp nhé, lên phòng lấy tập hồ sơ rồi xuống ăn cùng nhau.", time: "21:58" },
              { me: false, text: "Xuống nhanh nhé. Nãy thấy @bich.doctor xách túi y tế lên pha trà, mặt căng thẳng lắm.", time: "22:05" },
              { me: false, text: "Ơ lạ thật, nãy đi ngang hành lang thấy @bich.doctor mở cửa đi xuống phía cầu thang tầng hầm.", time: "22:38" }
            ]
          }
        ];
  
        const t = threads[tabIdx];
        lbBody.innerHTML = `
          <div class="social-shell">
            <div class="social-dev-tabs">
              ${threads.map((item, i) => `<button class="social-dev-btn ${i === tabIdx ? "active" : ""}" data-sidx="${i}">${item.tabLabel}</button>`).join("")}
            </div>
            <div class="phone-mockup">
              <div class="phone-notch"><span>23:52</span><span>LTE · 91%</span></div>
              <div class="${t.platform === "zalo" ? "chat-header-zalo" : "chat-header-fb"}">
                <img class="chat-avatar" id="socialAvatarImg" />
                <div>
                  <div style="font-size:0.84rem;font-weight:700;">${t.contactName}</div>
                  <div style="font-size:0.66rem;opacity:0.8;">${t.contactSub}</div>
                </div>
              </div>
              <div class="chat-stream ${t.platform === "fb" ? "fb-bg" : ""}">
                ${t.messages.map(m => `
                  <div class="msg-bubble ${m.me ? (t.platform === "zalo" ? "me-zalo" : "me-fb") : (t.platform === "fb" ? "other-fb" : "")}">
                    <div>${m.text}</div>
                    <span class="msg-time">${m.time}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `;
        bindImgFallback(document.getElementById("socialAvatarImg"), t.avatarKey, t.contactName, "");
        lbBody.querySelectorAll("[data-sidx]").forEach(btn => {
          btn.addEventListener("click", () => {
            SoundEngine.playFoley("pin");
            renderSocialViewer(parseInt(btn.dataset.sidx, 10));
          });
        });
      }
  
      /* ================= STAGE VERDICT & VERIFICATION LOADING ================= */
      function updateStageUI() {
        const st = STAGES[state.stage];
        const officer = SoundEngine.gender === "male" ? "THƯỢNG ÚY KHOA" : "THƯỢNG ÚY MAI LINH";
  
        document.getElementById("hudScore").textContent = state.score;
        document.getElementById("verdictScore").textContent = state.score;
        document.getElementById("missionTag").textContent = st.missionTag;
        document.getElementById("missionTitle").textContent = st.missionTitle;
        document.getElementById("btnOpenVerdict").textContent = `GỬI KẾT QUẢ CHẶNG ${state.stage}`;
        document.getElementById("btnConfirmVerdict").textContent = `GỬI ${officer}`;
  
        const totalVisibleEv = state.spawnedEvidence.length;
        document.getElementById("statSeen").textContent = `${state.viewedEvidence.size} / ${Math.max(4, totalVisibleEv)}`;
        const hintsLeft = [1, 2, 3].filter(k => !state.hintsUsed[k]).length;
        document.getElementById("statHints").textContent = `${hintsLeft} / 3`;
  
        [1, 2, 3].forEach(num => {
          const pill = document.getElementById(`pillStage${num}`);
          const pState = document.getElementById(`pillState${num}`);
          pill.classList.remove("active", "done");
          if (num < state.stage) {
            pill.classList.add("done");
            pState.textContent = "HOÀN THÀNH";
          } else if (num === state.stage) {
            pill.classList.add("active");
            pState.textContent = "ĐANG ĐIỀU TRA";
          } else {
            pState.textContent = "KHÓA";
          }
        });
      }
  
      document.getElementById("btnOpenVerdict").addEventListener("click", () => {
        const st = STAGES[state.stage];
        const officer = SoundEngine.gender === "male" ? "THƯỢNG ÚY KHOA" : "THƯỢNG ÚY MAI LINH";
        state.selectedAnswer = null;
  
        document.getElementById("verdictKicker").textContent = `${officer} ${st.kickerSuffix}`;
        document.getElementById("verdictQuestion").textContent = st.question;
        document.getElementById("verdictSub").textContent = st.sub;
        document.getElementById("hintRemainLabel").textContent = state.hintsUsed[state.stage] ? "0/1" : "1/1";
  
        const area = document.getElementById("verdictChoicesArea");
        if (st.type === "mcq") {
          area.innerHTML = `
            <div class="mcq-list">
              ${st.options.map(opt => `
                <div class="mcq-opt" data-val="${opt.value}">
                  <div class="mcq-key">${opt.key}</div>
                  <div class="mcq-label">${opt.text}</div>
                </div>
              `).join("")}
            </div>
          `;
          area.querySelectorAll(".mcq-opt").forEach(card => {
            card.addEventListener("click", () => {
              area.querySelectorAll(".mcq-opt").forEach(c => c.classList.remove("selected"));
              card.classList.add("selected");
              state.selectedAnswer = card.dataset.val;
              SoundEngine.playFoley("pin");
            });
          });
        } else {
          const candidates = SUSPECTS.filter(s => !s.isVictim);
          area.innerHTML = `
            <div class="lineup-grid">
              ${candidates.map(c => `
                <div class="lineup-card" data-val="${c.id}">
                  <div class="lineup-num">${c.num}</div>
                  <div class="lineup-img-box">
                    <img data-susid="${c.id}" />
                    <div class="nghi-van-stamp">NGHI VẤN</div>
                  </div>
                  <div class="lineup-name">${c.name}</div>
                  <div class="lineup-role">${c.role}</div>
                </div>
              `).join("")}
            </div>
          `;
          area.querySelectorAll("img[data-susid]").forEach(img => {
            const s = candidates.find(x => x.id === img.dataset.susid);
            bindImgFallback(img, s.id, s.name, s.role);
          });
          area.querySelectorAll(".lineup-card").forEach(card => {
            card.addEventListener("click", () => {
              area.querySelectorAll(".lineup-card").forEach(c => c.classList.remove("selected"));
              card.classList.add("selected");
              state.selectedAnswer = card.dataset.val;
              const s = candidates.find(x => x.id === state.selectedAnswer);
              document.getElementById("btnConfirmVerdict").textContent = `XÁC NHẬN: ${s.name.toUpperCase()}`;
              SoundEngine.playFoley("stamp");
            });
          });
        }
  
        SoundEngine.startTensionAmbience();
        SoundEngine.speakVietnamese(st.question);
        document.getElementById("verdictScreen").classList.add("open");
      });
  
      document.getElementById("btnBackToBoard").addEventListener("click", () => {
        SoundEngine.stopTensionAmbience();
        SoundEngine.stopVoice();
        document.getElementById("verdictScreen").classList.remove("open");
        SoundEngine.startInvestigationMusic();
      });
  
      document.getElementById("btnUseHint").addEventListener("click", () => {
        SoundEngine.playFoley("pin");
        const st = STAGES[state.stage];
        if (!state.hintsUsed[state.stage]) {
          state.hintsUsed[state.stage] = true;
          state.score = Math.max(0, state.score - 100);
          updateStageUI();
          document.getElementById("hintRemainLabel").textContent = "0/1";
        }
        showToast(`💡 GỢI Ý: ${st.hint}`);
      });
  
      document.getElementById("btnConfirmVerdict").addEventListener("click", () => {
        if (!state.selectedAnswer) {
          showToast("Vui lòng chọn một phương án hoặc nghi phạm trước khi xác nhận!");
          return;
        }
        const st = STAGES[state.stage];
        const isCorrect = state.selectedAnswer === st.correct;
  
        const overlay = document.getElementById("verifyOverlay");
        const fill = document.getElementById("verifyLineFill");
        const badge = document.getElementById("verifyResultBadge");
        const bigText = document.getElementById("verifyBigText");
  
        document.getElementById("verifyKicker").textContent = `BÁO CÁO CHẶNG ${state.stage}`;
        bigText.textContent = "ĐANG ĐỐI CHIẾU HỒ SƠ";
        fill.style.width = "0%";
        badge.style.display = "none";
        badge.classList.remove("wrong");
        overlay.classList.add("open");
  
        let p = 0;
        const timer = setInterval(() => {
          p += 12;
          fill.style.width = Math.min(100, p) + "%";
          if (p >= 100) {
            clearInterval(timer);
            SoundEngine.playFoley("stamp");
            badge.style.display = "inline-block";
            if (isCorrect) {
              badge.textContent = "✓ CHÍNH XÁC!";
              SoundEngine.stopTensionAmbience();
              SoundEngine.playMusicStinger("correct");
              SoundEngine.speakVietnamese("Báo cáo chính xác. Hồ sơ đối chiếu hoàn toàn trùng khớp.");
              if (state.stage < 3) setTimeout(() => SoundEngine.startInvestigationMusic(), 900);
              setTimeout(() => {
                overlay.classList.remove("open");
                document.getElementById("verdictScreen").classList.remove("open");
                showToast(st.unlockMsg);
  
                if (state.stage < 3) {
                  state.stage += 1;
                  renderBoard();
                } else {
                  openEndingScreen();
                }
              }, 1350);
            } else {
              badge.textContent = "✕ CHƯA CHÍNH XÁC";
              badge.classList.add("wrong");
              SoundEngine.playMusicStinger("wrong");
              state.score = Math.max(0, state.score - 150);
              updateStageUI();
              SoundEngine.speakVietnamese("Chưa chính xác. Đề nghị kiểm tra lại bằng chứng trên bàn chuyên án.");
              setTimeout(() => {
                overlay.classList.remove("open");
              }, 1350);
            }
          }
        }, 95);
      });
  
      function openEndingScreen() {
        const endingScreen = document.getElementById("endingScreen");
        const hintsUsed = [1, 2, 3].filter(k => state.hintsUsed[k]).length;

        document.getElementById("endingScore").textContent = state.score;
        document.getElementById("endingStage").textContent = `${state.stage} / 3`;
        document.getElementById("endingHints").textContent = `${hintsUsed} / 3`;
        document.getElementById("endingKicker").textContent = "PHÁ ÁN THÀNH CÔNG";
        document.getElementById("endingCulprit").textContent = "BS. Phạm Ngọc Bích";
        document.getElementById("endingOutcome").textContent = "Đề nghị truy tố bị can";

        document.getElementById("verdictScreen").classList.remove("open");
        document.getElementById("verifyOverlay").classList.remove("open");
        endingScreen.classList.add("open");
        endingScreen.setAttribute("aria-hidden", "false");
        SoundEngine.startEndingMusic();
      }

      function closeEndingScreen() {
        const endingScreen = document.getElementById("endingScreen");
        endingScreen.classList.remove("open");
        endingScreen.setAttribute("aria-hidden", "true");
        SoundEngine.stopMusic();
        SoundEngine.stopVoice();
      }

      function openFinalConclusionReport() {
        const officer = SoundEngine.gender === "male" ? "Thượng úy Lê Đăng Khoa" : "Thượng úy Trần Mai Linh";
        document.getElementById("finalReportPrint").innerHTML = `
          <div class="nat-head">
            <div><span>CÔNG AN TỈNH LÂM ĐỒNG</span><br/><strong>PHÒNG CẢNH SÁT HÌNH SỰ</strong><div class="nat-line"></div></div>
            <div><strong>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</strong><br/><span>Độc lập - Tự do - Hạnh phúc</span><div class="nat-line"></div></div>
          </div>
          <div class="doc-h1">BẢN KẾT LUẬN ĐIỀU TRA ĐỀ NGHỊ TRUY TỐ</div>
          <div class="doc-ref">Hồ sơ vụ án số: HS-02/2025 · Điểm nghiệp vụ đạt được: ${state.score}/1000</div>
          <p><strong>I. Diễn biến & Thủ đoạn phạm tội:</strong><br/>
          Do bị nạn nhân Đặng Minh Triết phát hiện hành vi lập hợp đồng khống rút ruột 6,2 tỷ đồng từ Quỹ từ thiện Đồi Thông (45 tỷ đồng) và chuẩn bị ký di chúc tước quyền quản lý vào sáng 22/04/2025, đêm 21/04/2025 lợi dụng trời mưa bão, <strong>BS. Phạm Ngọc Bích</strong> đã tán mịn thuốc ngủ kê đơn <strong>RX 100 mg (Zolpidem)</strong> hòa vào ấm trà tử sa của nạn nhân lúc 22:02. Khi ông Triết buồn ngủ và tự tay chốt cửa thư phòng tầng 2 từ bên trong lúc 22:12, BS. Bích đeo găng tay Nitrile xanh mang ống dẫn khí nhôm bạc 4m xuống tầng hầm lúc 22:36, dùng băng dính y tế chống thấm đấu nối cổ xả máy phát điện vào khe thông gió lên thư phòng, khiến nạn nhân ngộ độc khí CO tử vong lúc 22:40 dưới vỏ bọc phòng kín.</p>
          <p><strong>II. Chuỗi chứng cứ khóa chặt bị can:</strong></p>
          <ul style="padding-left:20px;margin-bottom:14px;">
            <li>Dữ liệu trích xuất Camera hồng ngoại <strong>NVR-04</strong> (Kênh 3 & Kênh 4) ghi hình trực tiếp hành vi pha thuốc vào ấm trà và mang ống dẫn khí xuống tầng hầm.</li>
            <li>Vụn găng tay Nitrile xanh cháy xém, dải băng dính y tế trắng lưu vân tay BS. Bích trên cổ xả máy phát điện và lọ thuốc nhãn <strong>RX 100 mg</strong> bị xé tên thuốc.</li>
            <li>Tin nhắn Zalo đe dọa bị xóa và bản thảo di chúc sửa đổi thu giữ tại hiện trường.</li>
          </ul>
          <div class="sig-grid">
            <div><strong>Điều tra viên thụ lý</strong><div style="margin-top:26px;font-weight:700;">Cán bộ trực ban HS-02</div></div>
            <div><strong>Tổ trưởng Tổ điều tra</strong><div style="margin-top:26px;font-weight:700;">${officer}</div></div>
          </div>
        `;
        document.getElementById("finalReportMask").classList.add("open");
        document.getElementById("endingScreen").classList.remove("open");
        document.getElementById("endingScreen").setAttribute("aria-hidden", "true");
        if (SoundEngine.musicScene !== "ending") SoundEngine.startEndingMusic();
      }
  
      /* ================= CONTROLS & KEYBOARD ================= */
      document.getElementById("btnZoomIn").addEventListener("click", () => {
        const r = boardViewport.getBoundingClientRect();
        zoomBoard(1.15, r.width / 2, r.height / 2);
      });
      document.getElementById("btnZoomOut").addEventListener("click", () => {
        const r = boardViewport.getBoundingClientRect();
        zoomBoard(0.87, r.width / 2, r.height / 2);
      });
      document.getElementById("btnZoomReset").addEventListener("click", centerBoard);
      document.getElementById("btnClearWires").addEventListener("click", () => {
        state.wires = [];
        renderWires();
        showToast("Đã gỡ toàn bộ chỉ đỏ");
      });
  
      document.getElementById("btnEndingReport").addEventListener("click", () => {
        openFinalConclusionReport();
      });
      document.getElementById("btnEndingClose").addEventListener("click", closeEndingScreen);
      document.getElementById("btnEndingReplay").addEventListener("click", () => window.location.reload());

      document.getElementById("btnCloseLightbox").addEventListener("click", () => lightboxMask.classList.remove("open"));
      lightboxMask.addEventListener("click", e => {
        if (e.target === lightboxMask) lightboxMask.classList.remove("open");
      });
      document.getElementById("btnCloseFinalReport").addEventListener("click", () => {
        document.getElementById("finalReportMask").classList.remove("open");
        SoundEngine.stopMusic();
        SoundEngine.stopSfx();
      });

      window.addEventListener("keydown", e => {
        if (e.key === "Escape") {
          lightboxMask.classList.remove("open");
          if (document.getElementById("endingScreen").classList.contains("open")) {
            closeEndingScreen();
          }
          if (document.getElementById("finalReportMask").classList.contains("open")) {
            document.getElementById("finalReportMask").classList.remove("open");
            document.getElementById("finalReportMask").setAttribute("aria-hidden", "true");
            SoundEngine.stopMusic();
            SoundEngine.stopSfx();
          }
        }
      });
  
      function showToast(msg) {
        const el = document.getElementById("toastBar");
        el.textContent = msg;
        el.classList.add("show");
        clearTimeout(el._tid);
        el._tid = setTimeout(() => el.classList.remove("show"), 3200);
      }
  
      /* ================= INIT ================= */
      renderBoard();
      centerBoard();
      runBootLoader();
      SoundEngine.startIntroMusic();

      return () => {
        SoundEngine.stopVoice();
        SoundEngine.stopMusic();
        SoundEngine.stopSfx();
        SoundEngine.stopRinging();
        SoundEngine.stopTensionAmbience();
        clearInterval(typewriterTimer);
        const toastEl = document.getElementById("toastBar");
        if (toastEl && toastEl._tid) clearTimeout(toastEl._tid);
      };
}
