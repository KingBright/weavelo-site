(() => {
  "use strict";

  const STORAGE_SCHEME = "color-scheme";
  const STORAGE_LANG = "weavelo-site-lang";
  const STORAGE_PASS = "weavelo-early-access-pass-v2";

  /* ========================================================================
     1. Bilingual Copy Dictionary (zh-CN / en) — 100% Coverage
     ======================================================================== */
  const I18N = {
    "zh-CN": {
      pageTitle: "Weavelo 2.0 Alpha — 原生硬件加速跨平台远程桌面 · 抢先体验",
      "a11y.skip": "跳至正文内容",
      "nav.features": "核心体验",
      "nav.design": "Air 2.0 设计",
      "nav.curtain": "3D 隐私幕布",
      "nav.architecture": "网络与管线",
      "nav.security": "安全与 AI",
      "nav.cta": "申请抢先体验",
      "theme.toLight": "切换至 Prism Air 浅色主题",
      "theme.toDark": "切换至 Obsidian Craft 深色主题",
      "hero.eyebrow": "WEAVELO 2.0 ALPHA · 抢先体验登记",
      "hero.eyebrowSub": "原生 Rust · 硬件零拷贝管线",
      "hero.title": '把每一台设备，<br>织成一块<span class="text-gradient">超低延迟</span>的原生画布。',
      "hero.subtitle": "面向 macOS、Windows、Linux 与 Android 的硬件加速远程桌面与多屏协作套件（并附实验性 WebCodecs 观看端）。原生 GPU 零拷贝管线、三层自适应加密网络、纯 Rust 3D 隐私幕布与 Computer Use MCP——现已开放首批抢先体验登记。",
      "hero.primaryCta": "申请抢先体验",
      "hero.watchDemo": "观看产品演示",
      "hero.secondaryCta": "探索产品特性",
      "hero.webChip": "Web · 实验性观看端",
      "stage.tabDesktop": "桌面工作台",
      "stage.tabSuite": "全平台矩阵",
      "stage.tabMobile": "移动随行端",
      "stage.tabWeb": "Web 实验端",
      "stage.capDesktop": "演示脱敏实机截图 · 自动响应系统与右上角 Prism Air / Obsidian Craft 实时双主题切换",
      "stage.capSuite": "单一设计 Token 源驱动桌面端、Android 端与双屏 wgpu 3D 隐私幕布视觉体系",
      "stage.webNotice": "当前为实验性 WebCodecs 浏览器观看端原型：用于验证 HEVC Annex B 视频流解码与实时遥测导出，接入原生 Weavelo 中继需协议适配器；设备发现、交互控制、音频与剪贴板仍在开发中。",
      "stage.capWeb": "与原生端共享 Weavelo Air 2.0 设计 Token 与零遮挡浮窗理念，完整远控能力随后续版本逐步补齐",
      "stage.mobileTitle": "把整张桌面装进口袋，单手也能精细操控",
      "stage.mobileDesc": "原生硬件解码与 0-FPS 静态省电渲染，支持折叠屏自动重建 EGLSurface、双向触控板与直触切换，以及围绕真实办公痛点打造的移动端远程桌面辅助套件（按主机真实能力位自动门控）。",
      "stage.mobileLi1": "脱离手指可调框选 + 上下文动作胶囊、「抓起 → 浏览 → 放下」分离拖拽",
      "stage.mobileLi2": "冻结帧 1:1 无损截图、标注与端侧 OCR，支持窗口卡片分屏与文件暂存架",
      "stage.mobileLi3": "辅助树语义吸附、原生文本拉取编辑、实时输入法徽章与手机/电脑全双向投控",
      "spec.zeroCopy": "原生桌面默认路径零 CPU 转色，GPU 表面直出渲染",
      "spec.chroma": "端到端硬件能力协商 HEVC 4:4:4，不支持端自动回退 4:2:0",
      "spec.network": "LAN 直连 → P2P 打洞热升级 → 加密中继无缝兜底",
      "spec.curtainVal": "12 场景",
      "spec.curtain": "纯 Rust wgpu 硬件隐私幕布，macOS / Linux 支持锁屏直接远程解锁",
      "features.kicker": "01 · CORE ENGINEERING",
      "features.title": "每一帧、每一次按键，都按本地原生标准打磨",
      "features.desc": "拒绝 Electron 壳子与软件转码妥协。Weavelo 以纯 Rust 单二进制内核直连各平台图形与媒体底层，重新定义跨设备协作的手感。",
      "feat1.title": "8 阶段零拷贝硬件编解码管线",
      "feat1.desc": "从系统底层直采到原生 GPU 表面直出：macOS ScreenCaptureKit + VideoToolbox + CVPixelBuffer、Windows WGC（自动隐藏黄色边框）+ Media Foundation + D3D11、Linux PipeWire / KWin + VA-API + DMA-BUF；按双端硬件能力协商 HEVC 4:4:4 或 4:2:0，并搭配 ABR、快速滚动防模糊与可视区自适应裁剪。",
      "featApp.title": "应用级独立串流、快捷多屏切换与双向主动投屏",
      "featApp.desc": "不止看整块屏幕——可直接按单个应用窗口独立捕获与串流（携带真实 64×64 应用图标），拖动本地窗口即可同步调整远端应用尺寸，或一键将多窗口整齐网格排布。同一主机支持并发多源窗口与单窗自定义 FPS/码率，按 Cmd/Ctrl+0 秒切多画面屏幕墙、随时「独立成新窗口」或「收回屏幕墙」，并支持主动「发送屏幕或应用」反向投送给任意设备。",
      "featApp.p1": "单应用窗口独立串流",
      "featApp.p2": "快捷多屏 / 多源秒切",
      "featApp.p3": "独立弹出 ↔ 收回屏幕墙",
      "featApp.p4": "发送屏幕或应用（主动投屏）",
      "featApp.p5": "主机窗口一键网格排布",
      "feat2.title": "全场景零遮挡浮动 HUD",
      "feat2.desc": "远控画面永远占满视口，不固定预留工具栏宽高，也不常驻遮挡浮窗。桌面顶部 48×4 逻辑像素微细柄仅响应显式点击，拖动远端标题栏绝不误触；支持独立应用窗口、整屏与前后置摄像头一键切换。",
      "hud.source": "来源",
      "hud.files": "文件",
      "hud.more": "更多",
      "hud.fullscreen": "全屏",
      "feat3.title": "跨系统原生输入与私密音频",
      "feat3.desc": "跨 OS 智能 Cmd↔Ctrl 映射（可选原样透传）、远端光标形状实时同步、心跳门控 50ms 长按连发、触控板双指捏合缩放、零剪贴板污染的中文 IME 注入。连接时被控端默认本地静音、仅远端输出，内置双向 Opus 语音对讲与手柄转发。",
      "feat4.title": "移动端单手原生辅助与全拓扑控制",
      "feat4.desc": "手机控电脑内置脱手可调框选与动作胶囊、「抓起 → 浏览 → 放下」分离拖拽、冻结帧 1:1 无损截图标注 OCR、窗口快捷分屏、跨目录文件暂存架、辅助树语义吸附与原生文本拉取编辑；同时支持电脑控手机、手机连手机、WoL 唤醒与重启自动重连。",
      "feat5.title": "多车道 QoS 隔离调度，无视频秒传文件与剪贴板",
      "feat5.desc": "实时视频、实时音频、交互输入与可靠对象传输隔离在不同 QoS 车道：实时画面与键鼠输入严格优先出队，大文件与目录树流式传输（CRC32 校验 + 随时取消）仅消费剩余带宽并施加背压；无需打开视频流即可跨设备秒传文件与剪贴板，且支持无账号登录与私有节点完全自托管。",
      "design.kicker": "02 · WEAVELO AIR 2.0 DESIGN SYSTEM",
      "design.title": "织光青靛与暗曜石墨，三端像素级一致的精密器物美学",
      "design.desc": "由单一设计 Token 源统一驱动 Desktop（GPUI）、Android（Compose）与 Web，主正文严格遵循 WCAG AAA ≥ 7:1 对比度。拖动下方分割手柄，实时对比 Prism Air 与 Obsidian Craft 双主题质感。",
      "design.dragHint": "← 拖动分割手柄对比双主题 →",
      "design.cert": "桌面 · 移动 · Web 单一 Token 源自动门禁校验",
      "curtain.kicker": "03 · WGPU 3D PRIVACY CURTAIN",
      "curtain.title": "远控隐身术：你的画面，只有你能看见",
      "curtain.desc": "基于纯 Rust wgpu 渲染引擎打造，零 WebView 依赖。远控连接时自动或一键覆盖被控端多块物理显示器——办公室里呈现 12 套内置场景中的灵动 3D 艺术幕布或极简纯黑遮罩，你的远端视口依然清晰如常；在 macOS 与 Linux 主机上还支持锁屏状态下保持幕布覆盖并直接远程解锁。",
      "curtain.shieldStatus": "物理屏已遮蔽 · 远控正常",
      "curtain.g1Title": "锁屏直接远程解锁（macOS / Linux）",
      "curtain.g1Desc": "macOS 与 Linux 主机锁屏时全程维持 3D 幕布覆盖并支持远控直解（Windows 受安全桌面机制限制暂不支持）。",
      "curtain.g2Title": "系统级严格解锁保护",
      "curtain.g2Desc": "默认自动启用，支持系统原生鉴权与 PBKDF2 自定义解锁密码，零提示遮罩与本地光标隐藏。",
      "curtain.g3Title": "Live Shader Gallery & 12 套内置场景",
      "curtain.g3Desc": "内置实时着色器画廊（GLSL/WGSL 安全预检 + 动态分辨率缩放 DRS），除下方 10 套场景外另含极简纯黑 blackout 与 AI Arcade。",
      "scene.cyber_kun": "苍穹鲲影",
      "scene.aquarium": "生态水族馆",
      "scene.cute_pet": "SDF 萌宠",
      "scene.aurora_silk": "体积极光",
      "scene.starship": "星舰巡航",
      "scene.holo_prism": "全息棱镜",
      "scene.zen_wave": "禅意光波",
      "scene.flip_clock": "精密翻页钟",
      "scene.cyber_build": "赛博构筑",
      "scene.live_shader": "Shader 画廊",
      "motion.pause": "暂停动效",
      "motion.play": "恢复动效",
      "arch.kicker": "04 · ADAPTIVE NETWORKING",
      "arch.title": "三层自适应加密网络，无需折腾任何第三方组网",
      "arch.desc": "无论身处同一局域网、跨城公网还是复杂对称 NAT，Weavelo 自动选择最低延迟链路，并在后台持续尝试从 Relay 热升级至直连 P2P。",
      "tier1.title": "LAN 零配置直连",
      "tier1.desc": "基于 RPDISC1 局域网自动发现，内置语义去重与虚拟 TUN 网卡过滤，同网段设备秒级直连、零中转开销。",
      "tier2.title": "智能 P2P 打洞与热升级",
      "tier2.desc": "NAT-PMP/UPnP 映射 + 对称 NAT Birthday 打洞 + Happy Eyeballs 握手竞速 + Relay→P2P 双向确认热升级 + 黑洞熔断器；连通后信令节点立即退出热路径。",
      "tier3.title": "UDP / WSS 加密中继兜底",
      "tier3.desc": "严格防火墙与企业复杂网络下无缝切换至 UDP 或 TLS WebSocket 中继。中继仅做不透明密文转发，设备组密钥永不离开终端。",
      "sec.kicker": "05 · ZERO-TRUST & AI-NATIVE",
      "sec.title": "端到端密码学底座，<br>为人类与 AI Agent 共同设计",
      "sec.desc": "把安全边界钉死在终端，把控制权始终交还给用户——无论是个人多设备互联、自托管私有节点，还是面向未来的 AI 桌面协作。",
      "sec1.title": "零账号强制端到端加密，支持私有节点自托管",
      "sec1.desc": "无需注册云账号，通过高熵设备组 PSK 二维码或邀请码配对；配对会话全面采用 Session-v3 双向 4 次握手，派生独立双向流量密钥，且支持完全自托管 P2P Rendezvous 与 Relay，设备组密钥永不离开终端。",
      "sec2.title": "原生 Computer Use MCP、AI 画中画监控与生态扩展",
      "sec2.desc": "内置 JSON-RPC 2.0 stdio MCP 服务（weavelo-computer-use-mcp）。在同 UID 显式授权下，AI Agent 可执行结构化快照、稳定帧观察、高清放大、非激活后台操作（weavelo_cua_bg_act）与批处理动作，搭配紧凑 AI 画中画监控视窗，人类随时接管；并内建 PS5 Remote Play 桥接。",
      "wl.badge": "EARLY ACCESS · 首批内测登记",
      "wl.title": "抢先预约 Weavelo 2.0 Alpha 体验资格",
      "wl.desc": "我们正在分批邀请跨平台开发者、多屏创作者与极客团队参与早期体验。留下你的常用设备与核心场景，登记将直接安全送达服务端并在开放名额时邮件通知你。",
      "wl.perk1Title": "首批抢先体验邀请",
      "wl.perk1Desc": "按报名设备组合优先发放 macOS / Windows / Linux / Android 内测资格。",
      "wl.perk2Title": "零噪音更新通知",
      "wl.perk2Desc": "仅在正式开放测试或重大版本发布时联系，绝无营销垃圾邮件。",
      "wl.perk3Title": "直接影响路线图优先级",
      "wl.perk3Desc": "你提交的跨系统痛点、显示设备与工作流需求将直接进入产品排期。",
      "form.nameLabel": '称呼 / GitHub ID <span class="req">*</span>',
      "form.namePlaceholder": "例如：Alex 或 @your-id",
      "form.emailLabel": '联系邮箱 <span class="req">*</span>',
      "form.platformsLegend": "常用设备平台（可多选）",
      "form.webOpt": "Web（实验）",
      "form.scenariosLegend": "核心使用场景（可多选）",
      "form.scDev": "跨设备开发与多屏协作",
      "form.scMobile": "手机随时远控电脑",
      "form.scCurtain": "3D 隐私幕布办公",
      "form.scAi": "AI Agent / MCP 自动化",
      "form.scFile": "大文件与私密音频",
      "form.notesLabel": "最期待的特性或当前远程工具痛点（选填）",
      "form.notesPlaceholder": "例如：希望在 MacBook 上超低延迟控制家里的 Linux 工作站与 Windows 游戏机...",
      "form.submit": "提交抢先体验登记",
      "form.submitting": "正在提交登记...",
      "form.privacyNote": "隐私保护：你的联系邮箱将通过 HTTPS 加密直传至 Weavelo 私有登记服务，仅用于内测资格通知，绝不公开展示或共享给第三方。",
      "form.errName": "请填写你的称呼或 GitHub ID。",
      "form.errEmail": "请填写有效的联系邮箱地址。",
      "form.errPlatform": "请至少选择一个常用设备平台。",
      "form.errNetwork": "登记服务暂时无法连接，请稍后重试，或点击此处通过 GitHub Issue 留言（不含邮箱）。",
      "form.errRateLimit": "提交过于频繁，请稍候一分钟再试。",
      "form.errServer": "服务端拒绝了此次请求，请检查填写内容后重试。",
      "success.badge": "CONFIRMED · 已入库",
      "success.title": "你的抢先体验登记已确认",
      "success.titleUpdated": "你的抢先体验信息已更新",
      "success.desc": "服务端已记录你的登记信息，对应平台开放名额时我们会第一时间通过邮箱通知你。",
      "success.descUpdated": "检测到该邮箱已登记过，我们已保留原凭证号并为你更新了最新设备与场景偏好。",
      "success.copyBtn": "复制登记凭证",
      "success.copiedBtn": "已复制到剪贴板",
      "success.editBtn": "修改并更新信息",
      "dialog.title": "申请抢先体验资格",
      "dialog.close": "关闭窗口",
      "video.title": "Weavelo 2.0 产品演示片",
      "video.meta": "1080p HD · 原生双主题实机界面 · wgpu 3D 隐私幕布实拍 · 中文旁白与原创配乐",
      "footer.tagline": "Tactile Precision Craft · Screen-First Zero-Occlusion",
      "footer.waitlist": "抢先体验登记",
    },
    en: {
      pageTitle: "Weavelo 2.0 Alpha — Native Hardware-Accelerated Remote Workspace · Early Access",
      "a11y.skip": "Skip to main content",
      "nav.features": "Features",
      "nav.design": "Air 2.0 UI",
      "nav.curtain": "3D Curtain",
      "nav.architecture": "Architecture",
      "nav.security": "Security & AI",
      "nav.cta": "Request Early Access",
      "theme.toLight": "Switch to Prism Air light theme",
      "theme.toDark": "Switch to Obsidian Craft dark theme",
      "hero.eyebrow": "WEAVELO 2.0 ALPHA · EARLY ACCESS WAITLIST",
      "hero.eyebrowSub": "Native Rust · Hardware Zero-Copy",
      "hero.title": 'Weave every device into one <span class="text-gradient">ultra-low-latency</span> native canvas.',
      "hero.subtitle": "A hardware-accelerated remote desktop and multi-screen collaboration suite across macOS, Windows, Linux, and Android (plus an experimental WebCodecs viewer). Built with native GPU zero-copy pipelines, three-tier encrypted routing, pure-Rust 3D Privacy Curtain, and Computer Use MCP.",
      "hero.primaryCta": "Request Early Access",
      "hero.watchDemo": "Watch Product Film",
      "hero.secondaryCta": "Explore Capabilities",
      "hero.webChip": "Web · Experimental Viewer",
      "stage.tabDesktop": "Desktop Studio",
      "stage.tabSuite": "Full Suite",
      "stage.tabMobile": "Android Mobile",
      "stage.tabWeb": "Web (Experimental)",
      "stage.capDesktop": "Sanitized real captures · Live Prism Air / Obsidian Craft theme switching",
      "stage.capSuite": "Single token source driving Desktop GPUI, Android Compose, and dual-monitor wgpu 3D Privacy Curtain",
      "stage.webNotice": "Experimental WebCodecs viewer prototype: verifies browser HEVC Annex B decoding and telemetry export. Connecting to the native Weavelo relay requires a protocol adapter; discovery, interactive control, audio, and clipboard are still in progress.",
      "stage.capWeb": "Shares the Weavelo Air 2.0 token system and zero-occlusion layout while full interactive transport matures",
      "stage.mobileTitle": "Carry your workstation in your pocket — with precision one-handed control",
      "stage.mobileDesc": "Hardware MediaCodec decoding with 0-FPS idle rendering, foldable EGLSurface recovery, trackpad/direct-touch switching, and a native Mobile Remote Assist suite gated honestly by live host capabilities.",
      "stage.mobileLi1": "Finger-free adjustable box selection with contextual action pills and decoupled Pick → Browse → Drop dragging",
      "stage.mobileLi2": "Frozen-frame 1:1 lossless still capture, markup & on-device OCR, window card split-screen, and cross-folder File Shelf",
      "stage.mobileLi3": "Accessibility-tree semantic snap, native remote text pull editor, live IME badge, and full bidirectional phone/PC control",
      "spec.zeroCopy": "Native GPU surface interop on the default desktop path — zero CPU NV12-to-RGBA loops",
      "spec.chroma": "Capability-negotiated HEVC 4:4:4 with automatic fallback to 4:2:0 on unsupported hardware",
      "spec.network": "LAN Direct → P2P hole-punch hot-upgrade → encrypted Relay fallback",
      "spec.curtainVal": "12 Scenes",
      "spec.curtain": "Pure-Rust wgpu 3D Privacy Curtain with lock-screen remote unlock on macOS & Linux",
      "features.kicker": "01 · CORE ENGINEERING",
      "features.title": "Every frame and keystroke engineered to feel strictly local",
      "features.desc": "No Electron bloat, no software-transcode compromises. Weavelo ships a unified native Rust engine bound directly to platform graphics and media APIs.",
      "feat1.title": "8-Stage Zero-Copy Hardware Media Pipeline",
      "feat1.desc": "Direct OS capture straight into native GPU surfaces: macOS ScreenCaptureKit + VideoToolbox + CVPixelBuffer, Windows WGC (capture border suppressed) + Media Foundation + D3D11, and Linux PipeWire / KWin + VA-API + DMA-BUF — negotiating HEVC 4:4:4 or 4:2:0 per hardware capability with ABR, scroll anti-blur, and adaptive viewport cropping.",
      "featApp.title": "App-Level Window Streaming, Instant Multi-Screen Switch & Push Cast",
      "featApp.desc": "Go beyond whole monitors: capture and stream individual app windows with real 64×64 icons, resize remote app windows directly by dragging the local frame, or auto-tile host windows into a neat grid. Open multiple concurrent streams with per-window FPS/bitrate controls, jump to the Screen Wall with Cmd/Ctrl+0, pop any view out or dock it back, and push-cast your screen or single app to another device.",
      "featApp.p1": "Single-App Window Streaming",
      "featApp.p2": "Instant Multi-Screen Switch",
      "featApp.p3": "Pop Out ↔ Dock to Screen Wall",
      "featApp.p4": "Send Screen or App (Push Cast)",
      "featApp.p5": "Auto-Tile Remote Windows",
      "feat2.title": "Screen-First, Zero-Occlusion Floating HUD",
      "feat2.desc": "The remote canvas fills the entire viewport with zero permanent toolbars or telemetry clutter. On desktop, a subtle 48×4 handle responds only to explicit clicks so dragging remote title bars never misfires; switch displays, app windows, and cameras in one tap.",
      "hud.source": "Source",
      "hud.files": "Files",
      "hud.more": "More",
      "hud.fullscreen": "Full Screen",
      "feat3.title": "Native-Grade Input & Private Remote Audio",
      "feat3.desc": "OS-aware Cmd↔Ctrl mapping (or raw passthrough), live cursor shape sync, heartbeat-gated 50ms held-key repeat, trackpad pinch zoom, and zero-clipboard-pollution IME text commit. Host speakers mute automatically by default while streaming bidirectional Opus audio & gamepad input.",
      "feat4.title": "One-Handed Mobile Assist & Full Bidirectional Topology",
      "feat4.desc": "On mobile, unlock finger-free box selection with action pills, decoupled Pick → Browse → Drop dragging, 1:1 lossless screenshot OCR, window split-screen, cross-folder File Shelf, semantic snap, and native text pull editing — alongside PC-to-phone, phone-to-phone, WoL, and auto-reconnect.",
      "feat5.title": "Multi-Lane QoS & Video-Free File / Clipboard Sync",
      "feat5.desc": "RealtimeVideo, RealtimeAudio, InteractiveControl, and ReliableObject run on isolated QoS lanes. Live frames and input strictly dequeue first while bulk transfers (CRC32 + cancel) yield under backpressure — plus instant video-free file/clipboard sync, zero cloud account lock-in, and full self-hosting.",
      "design.kicker": "02 · WEAVELO AIR 2.0 DESIGN SYSTEM",
      "design.title": "Prism Air & Obsidian Craft — pixel-exact precision across every platform",
      "design.desc": "A single design token source drives Desktop (GPUI), Android (Compose), and Web with automated WCAG AAA ≥ 7:1 contrast enforcement. Drag the handle below to inspect both themes side by side.",
      "design.dragHint": "← Drag divider to compare themes →",
      "design.cert": "Automated token parity & WCAG gate across Desktop, Mobile & Web",
      "curtain.kicker": "03 · WGPU 3D PRIVACY CURTAIN",
      "curtain.title": "Work in public, keep your screen strictly private",
      "curtain.desc": "Built in pure Rust with wgpu and zero WebView overhead. Mask every physical monitor on the remote host with 12 built-in 3D/Shader or blackout scenes while your remote stream stays crisp — including direct lock-screen remote unlock on macOS and Linux.",
      "curtain.shieldStatus": "Physical Display Masked · Remote Active",
      "curtain.g1Title": "Lock-Screen Remote Unlock (macOS / Linux)",
      "curtain.g1Desc": "Unlock a locked macOS or Linux host remotely while the 3D curtain stays seamlessly over physical displays (Windows secure desktop is not currently supported).",
      "curtain.g2Title": "Strict OS-Native & PBKDF2 Unlock",
      "curtain.g2Desc": "Auto-enabled by default with OS authentication, custom PBKDF2 fallback, zero-hint overlay, and local cursor hiding.",
      "curtain.g3Title": "Live Shader Gallery & 12 Built-In Scenes",
      "curtain.g3Desc": "Extensible shader runtime with GLSL/WGSL safety preflight and Dynamic Resolution Scaling (DRS), plus minimal blackout and AI Arcade alongside the 10 scenes below.",
      "scene.cyber_kun": "Cyber Kun",
      "scene.aquarium": "Aquarium",
      "scene.cute_pet": "SDF Pet",
      "scene.aurora_silk": "Aurora Silk",
      "scene.starship": "Starship",
      "scene.holo_prism": "Holo Prism",
      "scene.zen_wave": "Zen Wave",
      "scene.flip_clock": "Flip Clock",
      "scene.cyber_build": "Cyber Build",
      "scene.live_shader": "Shader Gallery",
      "motion.pause": "Pause motion",
      "motion.play": "Play motion",
      "arch.kicker": "04 · ADAPTIVE NETWORKING",
      "arch.title": "Three-tier adaptive encrypted routing — zero VPN required",
      "arch.desc": "From local gigabit LANs to restrictive symmetric NATs, Weavelo negotiates the lowest-latency path automatically and continuously hot-upgrades Relay sessions to direct P2P.",
      "tier1.title": "Zero-Config LAN Direct",
      "tier1.desc": "Automatic RPDISC1 UDP discovery with semantic deduplication and virtual TUN filtering for instant zero-hop streaming.",
      "tier2.title": "Smart P2P Hole Punching & Hot-Upgrade",
      "tier2.desc": "NAT-PMP/UPnP mapping, symmetric NAT birthday punching, Happy Eyeballs racing, bidirectionally confirmed Relay→P2P hot-upgrade, and a blackhole circuit breaker.",
      "tier3.title": "UDP / WSS Encrypted Relay Fallback",
      "tier3.desc": "Seamless fallback over UDP or TLS WebSocket behind strict firewalls. Relays forward opaque ciphertext only — group secrets never leave paired devices.",
      "sec.kicker": "05 · ZERO-TRUST & AI-NATIVE",
      "sec.title": "End-to-end cryptography built for both<br>humans and AI agents",
      "sec.desc": "Keep trust strictly on endpoints and keep humans permanently in control — whether connecting personal workstations or authorizing AI-assisted workflows.",
      "sec1.title": "Zero-Account Session-v3 AEAD, Ready to Self-Host",
      "sec1.desc": "No cloud account required — pair via high-entropy device-group PSK QR/invite codes. Mutual 4-flight Session-v3 handshakes derive directional ChaCha20-Poly1305 keys, with optional fully self-hosted P2P Rendezvous and Relay nodes where group secrets never leave endpoints.",
      "sec2.title": "Built-in Computer Use MCP, AI PiP Monitor & Console Bridge",
      "sec2.desc": "Native JSON-RPC 2.0 stdio MCP server (weavelo-computer-use-mcp) exposes structured snapshots, stable observations, zoom, non-activating background actions (weavelo_cua_bg_act), batch actions, and local CDP browser tools under explicit same-UID consent — paired with a compact AI PiP Monitor and a PS5 Remote Play bridge.",
      "wl.badge": "EARLY ACCESS · WAITLIST OPEN",
      "wl.title": "Reserve your spot in Weavelo 2.0 Alpha",
      "wl.desc": "We are inviting developers, multi-screen creators, and technical teams in waves. Submit your platform mix and workflows directly to our waitlist service to get notified when your cohort opens.",
      "wl.perk1Title": "Priority Early Access Invites",
      "wl.perk1Desc": "Waves prioritized by platform combination across macOS, Windows, Linux, and Android.",
      "wl.perk2Title": "Zero-Noise Updates",
      "wl.perk2Desc": "Only meaningful invite and launch milestones — never marketing spam.",
      "wl.perk3Title": "Shape the Roadmap",
      "wl.perk3Desc": "Your multi-OS workflows and pain points directly inform upcoming releases.",
      "form.nameLabel": 'Name or GitHub ID <span class="req">*</span>',
      "form.namePlaceholder": "e.g. Alex or @your-handle",
      "form.emailLabel": 'Email Address <span class="req">*</span>',
      "form.platformsLegend": "Primary Platforms (select all that apply)",
      "form.webOpt": "Web (Experimental)",
      "form.scenariosLegend": "Key Use Cases (select all that apply)",
      "form.scDev": "Multi-screen dev workspace",
      "form.scMobile": "Mobile-to-desktop control",
      "form.scCurtain": "3D Privacy Curtain remote work",
      "form.scAi": "AI Agent / MCP automation",
      "form.scFile": "Bulk files & private audio",
      "form.notesLabel": "Wishlist or biggest remote-desktop pain point (optional)",
      "form.notesPlaceholder": "e.g. Ultra-low-latency MacBook-to-Linux workstation coding with crisp 4:4:4 text...",
      "form.submit": "Submit Early Access Registration",
      "form.submitting": "Submitting registration...",
      "form.privacyNote": "Privacy first: your email is sent over HTTPS directly to Weavelo's private waitlist endpoint solely for early-access invites and is never published.",
      "form.errName": "Please enter your name or GitHub handle.",
      "form.errEmail": "Please enter a valid email address.",
      "form.errPlatform": "Please select at least one platform.",
      "form.errNetwork": "Unable to reach the waitlist service right now. Please retry in a moment, or leave a note via GitHub Issues (email omitted).",
      "form.errRateLimit": "Too many attempts. Please wait a minute and try again.",
      "form.errServer": "The registration request was rejected. Please review your details and try again.",
      "success.badge": "CONFIRMED · RECORDED",
      "success.title": "Your Early Access registration is confirmed",
      "success.titleUpdated": "Your Early Access details are updated",
      "success.desc": "Your registration has been saved server-side. We will email you as soon as your platform cohort opens.",
      "success.descUpdated": "This email was already registered — we kept your existing pass ID and updated your platform and workflow preferences.",
      "success.copyBtn": "Copy Receipt",
      "success.copiedBtn": "Copied to clipboard",
      "success.editBtn": "Edit & update details",
      "dialog.title": "Request Early Access",
      "dialog.close": "Close dialog",
      "video.title": "Weavelo 2.0 Product Film",
      "video.meta": "1080p HD · Real Dual-Theme Captures · Pure Rust wgpu 3D Curtain · Narrated Walkthrough",
      "footer.tagline": "Tactile Precision Craft · Screen-First Zero-Occlusion",
      "footer.waitlist": "Join Waitlist",
    },
  };

  /* ========================================================================
     2. 3D Privacy Curtain Scene Catalog (1280x720 HD WebP + 280x158 thumbs)
     ======================================================================== */
  const SCENES = {
    cyber_kun: {
      accent: "#38CFE0",
      secondary: "#0F3D5E",
      badge: "AAA 3D",
      tech: "GPU Spine Skinning · Multi-Monitor Sync",
      zh: { title: "苍穹鲲影 · Cyber Kun", desc: "精雕网格配合路径历史 GPU 骨骼蒙皮，巨鲲在深邃星海与极光云海间丝滑游弋，多显示器跨屏无缝联动。" },
      en: { title: "Cyber Kun", desc: "Sculpted 3D mesh with path-history GPU spine skinning gliding through starlit clouds seamlessly across multiple displays." },
    },
    aquarium: {
      accent: "#10B981",
      secondary: "#0B3B49",
      badge: "ECOLOGY AI",
      tech: "3D Bio-Meshes · Ecology Director AI",
      zh: { title: "深海生态水族馆 · Aquarium", desc: "3D 生物网格与生态导演 AI 驱动的活体深海世界：鱼群集群、海龟巡游、水母浮游与焦散光线自然演化。" },
      en: { title: "Bio-Mesh Aquarium", desc: "Living underwater scene driven by 3D bio-meshes and an Ecology Director AI with schooling fish, sea turtles, and light caustics." },
    },
    cute_pet: {
      accent: "#F59E0B",
      secondary: "#2B221B",
      badge: "SDF RAYMARCH",
      tech: "Local-Bounds SDF Raymarching · 8-State AI",
      zh: { title: "光线步进萌宠 · Cute Pet", desc: "局部包围盒 SDF 光线步进与 8 状态二阶自主行为 AI，将桌面隐私遮罩变成会呼吸互动的精致陪伴角色。" },
      en: { title: "SDF Cute Pet", desc: "Local-bounds SDF raymarching paired with an 8-state second-order AI companion that keeps your locked workstation lively." },
    },
    aurora_silk: {
      accent: "#38CFE0",
      secondary: "#0F4C5C",
      badge: "VOLUMETRIC",
      tech: "Volumetric Aurora Shader · DRS Ready",
      zh: { title: "体积极光织锦 · Aurora Silk", desc: "纯 GPU 实时体积光线渲染的极光丝带，低功耗呈现丝绸般流动的光学质感，与 Weavelo 品牌青靛光晕浑然一体。" },
      en: { title: "Volumetric Aurora Silk", desc: "Pure GPU volumetric ribbons flowing like silk across your physical monitors with minimal idle power draw." },
    },
    starship: {
      accent: "#7DD3FC",
      secondary: "#16213E",
      badge: "3D FLIGHT",
      tech: "Procedural Spacefield · Parallax Camera",
      zh: { title: "星舰巡航 · Starship", desc: "穿梭于深空星环与星云之间的科幻巡航视角，全硬件加速渲染，让办公桌秒变指挥舱。" },
      en: { title: "Starship Cruise", desc: "Hardware-accelerated orbital flight past ringed worlds and nebulae turning any desk display into a cockpit." },
    },
    holo_prism: {
      accent: "#A78BFA",
      secondary: "#1E1B4B",
      badge: "OPTICS",
      tech: "Spectral Dispersion · Chromatic Shader",
      zh: { title: "全息棱镜 · Holo Prism", desc: "高精度光谱色散与几何棱镜折射着色器，在静态办公环境中呈现锐利清澈的现代光学雕塑。" },
      en: { title: "Holo Prism", desc: "Spectral dispersion and geometric light refraction rendered in crisp real-time WGSL shaders." },
    },
    zen_wave: {
      accent: "#2DD4BF",
      secondary: "#132A2E",
      badge: "MINIMAL",
      tech: "Harmonic Field · Calm Ambient",
      zh: { title: "禅意光波 · Zen Wave", desc: "舒缓克制的谐波光浪，为专注工作区与会议室提供极低视觉干扰的极简隐蔽幕布。" },
      en: { title: "Zen Wave", desc: "Calm harmonic wave interference designed for distraction-free studios and shared offices." },
    },
    flip_clock: {
      accent: "#FBBF24",
      secondary: "#1A1E26",
      badge: "UTILITY",
      tech: "Precision Mechanical Flip · Zero-Distraction",
      zh: { title: "精密翻页钟 · Flip Clock", desc: "机械质感翻页时钟幕布，在严密遮蔽桌面工作内容的同时，让物理屏幕化作安静优雅的桌面时计。" },
      en: { title: "Mechanical Flip Clock", desc: "Tactile flip-clock display that completely shields sensitive desktop windows while serving as a clean desk timepiece." },
    },
    cyber_build: {
      accent: "#34D399",
      secondary: "#091A16",
      badge: "DEV STYLE",
      tech: "Procedural Telemetry · Terminal Aesthetic",
      zh: { title: "赛博构筑 · Cyber Build", desc: "面向开发者的赛博构筑美学场景，隐蔽真实代码与日志细节的同时保留极客质感。" },
      en: { title: "Cyber Build", desc: "Developer-inspired procedural architecture aesthetic shielding real repositories and terminal logs." },
    },
    live_shader: {
      accent: "#38CFE0",
      secondary: "#122136",
      badge: "SHADER RUNTIME",
      tech: "GLSL/WGSL Safety Preflight · Dynamic Resolution Scaling",
      zh: { title: "Live Shader Gallery · 着色器画廊", desc: "内置可扩展实时着色器运行时，自动执行 GLSL/WGSL 安全预检与动态分辨率缩放（DRS），兼顾炫酷与稳健帧率。" },
      en: { title: "Live Shader Gallery", desc: "Extensible real-time shader runtime with automatic GLSL/WGSL safety preflight and Dynamic Resolution Scaling (DRS)." },
    },
  };

  let currentLang = "zh-CN";
  let activeSceneId = "cyber_kun";
  let lastPassData = null;

  /* ========================================================================
     3. Dark Mode Toggle (strictly following modern-web-guidance/dark-mode-toggle)
     ======================================================================== */
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const darkMql = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const val = localStorage.getItem(STORAGE_SCHEME);
      return val === "light" || val === "dark" ? val : null;
    } catch {
      return null;
    }
  }

  function applyMetaScheme(val) {
    if (metaScheme) {
      metaScheme.content = val === "light" || val === "dark" ? val : "light dark";
    }
  }

  function toggleColorScheme() {
    const systemScheme = darkMql.matches ? "dark" : "light";
    const renderedScheme = getStoredScheme() ?? systemScheme;
    const target = renderedScheme === "dark" ? "light" : "dark";

    if (target === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_SCHEME);
      } catch {}
      applyMetaScheme("light dark");
    } else {
      try {
        localStorage.setItem(STORAGE_SCHEME, target);
      } catch {}
      applyMetaScheme(target);
    }
  }

  document.getElementById("theme-toggle")?.addEventListener("click", toggleColorScheme);

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_SCHEME) {
      applyMetaScheme(e.newValue);
    }
  });

  /* ========================================================================
     4. Bilingual Switcher
     ======================================================================== */
  function t(key) {
    return I18N[currentLang]?.[key] ?? I18N["zh-CN"][key] ?? key;
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "zh-CN";
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    const HTML_KEYS = new Set(["hero.title", "sec.title", "form.nameLabel", "form.emailLabel"]);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (HTML_KEYS.has(key)) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria-label")));
    });

    const langLabel = document.getElementById("lang-toggle-label");
    if (langLabel) {
      langLabel.textContent = currentLang === "zh-CN" ? "EN" : "中";
    }

    updateMotionToggleLabel();
    selectCurtainScene(activeSceneId);
    if (lastPassData) {
      document.querySelectorAll(".waitlist-card, .dialog-panel").forEach((container) => {
        renderPassSummary(container, lastPassData);
      });
    }

    try {
      localStorage.setItem(STORAGE_LANG, currentLang);
    } catch {}
  }

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    applyLanguage(currentLang === "zh-CN" ? "en" : "zh-CN");
  });

  /* ========================================================================
     5. Hero Interactive Device Stage Tabs
     ======================================================================== */
  const stageTabs = document.querySelectorAll("[data-stage-tab]");
  const stagePanels = document.querySelectorAll("[data-stage-panel]");

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-stage-tab");
      stageTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      stagePanels.forEach((panel) => {
        const show = panel.getAttribute("data-stage-panel") === target;
        panel.classList.toggle("is-active", show);
        panel.hidden = !show;
      });
    });
  });

  /* ========================================================================
     6. Prism Air <-> Obsidian Craft Interactive Split Comparator
     ======================================================================== */
  const comparator = document.getElementById("theme-comparator");
  const comparatorRange = document.getElementById("comparator-range");

  if (comparator && comparatorRange) {
    const updateSplit = (val) => {
      const clamped = Math.max(4, Math.min(96, Number(val)));
      comparator.style.setProperty("--split", `${clamped}%`);
      comparatorRange.value = String(clamped);
    };
    comparatorRange.addEventListener("input", (e) => updateSplit(e.target.value));
  }

  /* ========================================================================
     7. 3D Privacy Curtain Interactive Studio + Motion Pause Toggle
     ======================================================================== */
  const curtainStudio = document.getElementById("curtain-studio");
  const curtainImg = document.getElementById("curtain-active-img");
  const curtainCode = document.getElementById("curtain-active-code");
  const curtainTech = document.getElementById("curtain-active-tech");
  const curtainTitle = document.getElementById("curtain-active-title");
  const curtainBadge = document.getElementById("curtain-active-badge");
  const curtainDesc = document.getElementById("curtain-active-desc");
  const sceneButtons = document.querySelectorAll("[data-scene]");

  function selectCurtainScene(sceneId) {
    const scene = SCENES[sceneId] || SCENES.cyber_kun;
    activeSceneId = sceneId;
    const copy = currentLang === "en" ? scene.en : scene.zh;

    if (curtainStudio) {
      curtainStudio.style.setProperty("--scene-accent", scene.accent);
      curtainStudio.style.setProperty("--scene-secondary", scene.secondary);
    }
    if (curtainImg) {
      curtainImg.src = `assets/curtain/hd/${sceneId}.webp`;
      curtainImg.alt = copy.title;
    }
    if (curtainCode) curtainCode.textContent = `wgpu :: ${sceneId}`;
    if (curtainTech) curtainTech.textContent = scene.tech;
    if (curtainTitle) curtainTitle.textContent = copy.title;
    if (curtainBadge) curtainBadge.textContent = scene.badge;
    if (curtainDesc) curtainDesc.textContent = copy.desc;

    sceneButtons.forEach((btn) => {
      const isSelected = btn.getAttribute("data-scene") === sceneId;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
  }

  sceneButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectCurtainScene(btn.getAttribute("data-scene")));
  });

  // Motion Pause/Play toggle (WCAG 2.2.2)
  const motionToggle = document.getElementById("motion-toggle");
  function updateMotionToggleLabel() {
    if (!motionToggle) return;
    const paused = document.body.classList.contains("motion-paused");
    const span = motionToggle.querySelector("span");
    if (span) {
      span.textContent = paused ? t("motion.play") : t("motion.pause");
    }
  }

  motionToggle?.addEventListener("click", () => {
    document.body.classList.toggle("motion-paused");
    updateMotionToggleLabel();
  });

  /* ========================================================================
     8. 3-Tier Network Cards
     ======================================================================== */
  const tierCards = document.querySelectorAll("[data-tier]");
  tierCards.forEach((card) => {
    card.addEventListener("click", () => {
      tierCards.forEach((c) => c.classList.toggle("is-active", c === card));
    });
  });

  /* ========================================================================
     9. Native Modal Dialog + Safari closedby="any" Fallback
     ======================================================================== */
  const waitlistDialog = document.getElementById("waitlist-dialog");
  const demoVideoDialog = document.getElementById("demo-video-dialog");
  const demoVideoPlayer = document.getElementById("demo-video-player");

  function attachSafariBackdropClose(dialog) {
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    });
  }

  document.querySelectorAll("[data-open-demo-video]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (demoVideoDialog && typeof demoVideoDialog.showModal === "function") {
        demoVideoDialog.showModal();
        demoVideoPlayer?.play().catch(() => {});
      }
    });
  });

  if (demoVideoDialog) {
    demoVideoDialog.addEventListener("close", () => {
      demoVideoDialog.returnValue = "";
      demoVideoPlayer?.pause();
    });
    attachSafariBackdropClose(demoVideoDialog);
  }

  document.querySelectorAll("[data-open-waitlist]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (waitlistDialog && typeof waitlistDialog.showModal === "function") {
        waitlistDialog.showModal();
      } else {
        document.getElementById("early-access")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  if (waitlistDialog) {
    waitlistDialog.addEventListener("close", () => {
      waitlistDialog.returnValue = "";
    });
    attachSafariBackdropClose(waitlistDialog);
  }

  /* ========================================================================
     10. Real Server-Backed Early Access Registration
     ======================================================================== */
  function maskEmail(email) {
    const parts = email.split("@");
    if (parts.length !== 2) return "***";
    const local = parts[0];
    const visible = local.length <= 2 ? local[0] || "*" : `${local.slice(0, 2)}***`;
    return `${visible}@${parts[1]}`;
  }

  function buildFallbackGitHubIssueUrl(data) {
    const cfg = window.WEAVELO_WAITLIST_CONFIG || {};
    const repo = cfg.githubIssueRepo || "KingBright/weavelo-site";
    const labels = Array.isArray(cfg.issueLabels) ? cfg.issueLabels.join(",") : "early-access";

    const title = `[Early Access] ${data.name} (${data.platforms.join(" / ")})`;
    const body = [
      `### Weavelo 2.0 Alpha Early Access Note`,
      ``,
      `- **Handle / Name**: ${data.name}`,
      `- **Platforms**: ${data.platforms.join(", ")}`,
      `- **Primary Use Cases**: ${data.scenarios.length ? data.scenarios.join(", ") : "General"}`,
      data.notes ? `- **Wishlist / Notes**: ${data.notes}` : "",
      ``,
      `> *Note: Private email address was intentionally omitted from this public issue.*`,
    ]
      .filter(Boolean)
      .join("\n");

    const params = new URLSearchParams({ title, body, labels });
    return `https://github.com/${repo}/issues/new?${params.toString()}`;
  }

  function buildPlainReceipt(data) {
    return [
      `Weavelo 2.0 Alpha Early Access Receipt (${data.code})`,
      `Handle: ${data.name}`,
      `Email: ${maskEmail(data.email)}`,
      `Platforms: ${data.platforms.join(", ")}`,
      `Use Cases: ${data.scenarios.join(", ") || "-"}`,
      data.recordedAt ? `Recorded At: ${data.recordedAt}` : "",
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function populateFormsFromData(data) {
    if (!data) return;
    document.querySelectorAll("[data-waitlist-form]").forEach((form) => {
      const nameInput = form.querySelector('input[name="name"]');
      const emailInput = form.querySelector('input[name="email"]');
      const notesInput = form.querySelector('textarea[name="notes"]');
      if (nameInput) nameInput.value = data.name || "";
      if (emailInput) emailInput.value = data.email || "";
      if (notesInput) notesInput.value = data.notes || "";

      const platSet = new Set(data.platforms || []);
      form.querySelectorAll('input[name="platforms"]').forEach((cb) => {
        cb.checked = platSet.has(cb.value);
      });

      const scenSet = new Set(data.scenarios || []);
      form.querySelectorAll('input[name="scenarios"]').forEach((cb) => {
        cb.checked = scenSet.has(cb.value);
      });
    });
  }

  function renderPassSummary(container, data) {
    const summaryEl = container.querySelector("[data-pass-summary]");
    const codeEl = container.querySelector("[data-pass-code]");
    const titleEl = container.querySelector(".waitlist-success h3, .waitlist-success h2");
    const subtitleEl = container.querySelector("[data-pass-subtitle]");

    if (codeEl) codeEl.textContent = data.code;
    if (titleEl) {
      titleEl.textContent = data.duplicate ? t("success.titleUpdated") : t("success.title");
    }
    if (subtitleEl) {
      subtitleEl.textContent = data.duplicate ? t("success.descUpdated") : t("success.desc");
    }
    if (summaryEl) {
      summaryEl.innerHTML = "";
      const rows = [
        [currentLang === "en" ? "Handle" : "称呼 / ID", data.name],
        [currentLang === "en" ? "Email (stored privately)" : "联系邮箱（已加密留存）", maskEmail(data.email)],
        [currentLang === "en" ? "Platforms" : "常用平台", data.platforms.join(" · ")],
        [currentLang === "en" ? "Use Cases" : "使用场景", data.scenarios.join(" · ") || "—"],
      ];
      if (data.recordedAt) {
        rows.push([currentLang === "en" ? "Recorded" : "入库时间", data.recordedAt.replace("T", " ").replace("Z", " UTC")]);
      }
      rows.forEach(([label, value]) => {
        const row = document.createElement("div");
        const dt = document.createElement("dt");
        const dd = document.createElement("dd");
        dt.textContent = label;
        dd.textContent = value;
        row.append(dt, dd);
        summaryEl.append(row);
      });
    }
  }

  function showPassInContainer(container, data) {
    const form = container.querySelector("[data-waitlist-form]");
    const success = container.querySelector("[data-waitlist-success]");
    if (form) form.hidden = true;
    if (success) success.hidden = false;
    renderPassSummary(container, data);
  }

  document.querySelectorAll("[data-waitlist-form]").forEach((form) => {
    const container = form.closest(".waitlist-card, .dialog-panel");
    const errorEl = form.querySelector("[data-form-error]");
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (errorEl) {
        errorEl.hidden = true;
        errorEl.innerHTML = "";
      }

      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const website = String(fd.get("website") || "").trim();
      const platforms = fd.getAll("platforms").map(String);
      const scenarios = fd.getAll("scenarios").map(String);
      const notes = String(fd.get("notes") || "").trim();

      const showError = (msg, fallbackData) => {
        if (!errorEl) return;
        errorEl.textContent = msg;
        if (fallbackData) {
          const link = document.createElement("a");
          link.href = buildFallbackGitHubIssueUrl(fallbackData);
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.style.textDecoration = "underline";
          link.style.marginLeft = "6px";
          link.textContent = currentLang === "en" ? "GitHub Issue" : "GitHub 备用入口";
          errorEl.append(link);
        }
        errorEl.hidden = false;
      };

      if (!name) return showError(t("form.errName"));
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError(t("form.errEmail"));
      if (platforms.length === 0) return showError(t("form.errPlatform"));

      const payload = {
        name,
        email,
        website,
        platforms,
        scenarios,
        notes,
        lang: currentLang,
      };

      const endpoint = window.WEAVELO_WAITLIST_CONFIG?.endpoint?.trim();
      if (!endpoint) {
        return showError(t("form.errNetwork"), payload);
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t("form.submitting");
      }

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 429) {
          showError(t("form.errRateLimit"));
          return;
        }
        if (!res.ok || !data.ok || !data.passCode) {
          showError(t("form.errServer"));
          return;
        }

        const confirmedPass = {
          code: String(data.passCode),
          duplicate: Boolean(data.duplicate),
          recordedAt: String(data.recordedAt || new Date().toISOString()),
          name,
          email,
          platforms,
          scenarios,
          notes,
          confirmedByServer: true,
        };

        lastPassData = confirmedPass;
        populateFormsFromData(confirmedPass);
        try {
          localStorage.setItem(STORAGE_PASS, JSON.stringify(confirmedPass));
        } catch {}

        document.querySelectorAll(".waitlist-card, .dialog-panel").forEach((c) => {
          showPassInContainer(c, confirmedPass);
        });
      } catch {
        showError(t("form.errNetwork"), payload);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t("form.submit");
        }
      }
    });

    container?.querySelector("[data-copy-receipt]")?.addEventListener("click", async (e) => {
      if (!lastPassData) return;
      const btn = e.currentTarget;
      try {
        await navigator.clipboard.writeText(buildPlainReceipt(lastPassData));
        btn.textContent = t("success.copiedBtn");
        setTimeout(() => {
          btn.textContent = t("success.copyBtn");
        }, 2000);
      } catch {}
    });

    container?.querySelector("[data-edit-form]")?.addEventListener("click", () => {
      populateFormsFromData(lastPassData);
      document.querySelectorAll(".waitlist-card, .dialog-panel").forEach((c) => {
        const f = c.querySelector("[data-waitlist-form]");
        const s = c.querySelector("[data-waitlist-success]");
        if (f) f.hidden = false;
        if (s) s.hidden = true;
      });
    });
  });

  /* ========================================================================
     11. Scroll-Driven Animation Fallbacks (per modern-web-guidance)
     ======================================================================== */
  const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

  if (prefersMotion && !CSS.supports("animation-timeline", "scroll()")) {
    const progressEl = document.getElementById("scroll-progress");
    if (progressEl) {
      const onScroll = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        progressEl.style.transform = `scaleX(${ratio})`;
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }

  if (prefersMotion && !CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) {
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => {
        el.classList.add("io-ready");
        io.observe(el);
      });
    }
  }

  /* ========================================================================
     12. Restore Saved Preferences & Confirmed Pass State
     ======================================================================== */
  try {
    const savedLang = localStorage.getItem(STORAGE_LANG);
    if (savedLang === "en" || savedLang === "zh-CN") {
      applyLanguage(savedLang);
    } else {
      selectCurtainScene(activeSceneId);
    }

    const savedPass = localStorage.getItem(STORAGE_PASS);
    if (savedPass) {
      const parsed = JSON.parse(savedPass);
      if (parsed && parsed.confirmedByServer && parsed.code && parsed.name) {
        lastPassData = parsed;
        populateFormsFromData(parsed);
        document.querySelectorAll(".waitlist-card, .dialog-panel").forEach((c) => {
          showPassInContainer(c, parsed);
        });
      }
    }
  } catch {
    selectCurtainScene(activeSceneId);
  }
})();
