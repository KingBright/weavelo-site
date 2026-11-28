(() => {
  "use strict";

  const STORAGE_SCHEME = "color-scheme";
  const STORAGE_LANG = "weavelo-site-lang";
  const STORAGE_PASS = "weavelo-early-access-pass";

  /* ========================================================================
     1. Bilingual Copy Dictionary (zh-CN / en)
     ======================================================================== */
  const I18N = {
    "zh-CN": {
      pageTitle: "Weavelo 2.0 — 原生硬件加速跨平台远程桌面 · 抢先体验",
      "a11y.skip": "跳至正文内容",
      "nav.features": "核心体验",
      "nav.design": "Air 2.0 设计",
      "nav.curtain": "3D 隐私幕布",
      "nav.architecture": "网络与管线",
      "nav.security": "安全与 AI",
      "nav.cta": "申请抢先体验",
      "theme.toLight": "切换至 Prism Air 浅色主题",
      "theme.toDark": "切换至 Obsidian Craft 深色主题",
      "hero.eyebrow": "WEAVELO 2.0 · 抢先体验意向征集",
      "hero.eyebrowSub": "原生 Rust · 全平台零拷贝",
      "hero.title": '把每一台设备，<br>织成一块<span class="text-gradient">无延迟</span>的原生画布。',
      "hero.subtitle": "面向 macOS、Windows、Linux、Android 与 Web 的下一代硬件加速远程桌面与多屏协作套件。端到端 GPU 零拷贝管线、三层自适应加密网络、纯 Rust 3D 隐私幕布与原生 AI 协同——现已开启首批抢先体验报名。",
      "hero.primaryCta": "申请抢先体验",
      "hero.secondaryCta": "探索产品特性",
      "stage.tabDesktop": "桌面工作台",
      "stage.tabSuite": "全平台矩阵",
      "stage.tabMobile": "移动随行端",
      "stage.tabWeb": "Web 控制台",
      "stage.capDesktop": "实机截图 · 自动响应系统与右上角 Prism Air / Obsidian Craft 实时双主题切换",
      "stage.capSuite": "单一设计 Token 驱动桌面端、Android 端、Web 端与 3D 隐私幕布视觉体系",
      "stage.capWeb": "轻量浏览器观看端，打开网页即可接入同一套零遮挡远控工作流",
      "stage.mobileTitle": "把整张桌面装进口袋，也能把手机投向大屏",
      "stage.mobileDesc": "原生硬件解码与 0-FPS 静态省电渲染，支持折叠屏自动重建 EGLSurface、双向触控板与直触切换、边缘 5dp 局部呼出细柄，不剥夺系统手势，也不遮挡远端画面。",
      "stage.mobileLi1": "支持手机看电脑、电脑控手机、手机连手机全双向拓扑",
      "stage.mobileLi2": "内置快捷键扩展栏（Esc / Tab / Ctrl / Alt / Cmd）与远程唤醒 WoL",
      "stage.mobileLi3": "前后置摄像头与单应用窗口实时共享",
      "spec.zeroCopy": "全链路 GPU 原生互操作，默认路径零 CPU 转色",
      "spec.chroma": "端到端协商式 HEVC 4:4:4，代码与小字如本地锐利",
      "spec.network": "LAN 直连 → P2P 打洞热升级 → 加密中继无缝兜底",
      "spec.curtain": "纯 Rust wgpu 硬件隐私幕布，支持锁屏直接远程解锁",
      "features.kicker": "01 · CORE ENGINEERING",
      "features.title": "每一帧、每一次按键，都按本地原生标准打磨",
      "features.desc": "拒绝 Electron 壳子与软件转码妥协。Weavelo 以纯 Rust 单二进制内核直连各平台图形与媒体底层，重新定义跨设备协作的手感。",
      "feat1.title": "8 阶段零拷贝硬件编解码管线",
      "feat1.desc": "从系统底层直采到原生 GPU 表面直出：macOS ScreenCaptureKit + VideoToolbox + CVPixelBuffer、Windows WGC（自动隐藏黄色边框）+ Media Foundation + D3D11、Linux PipeWire / KWin + VA-API + DMA-BUF，搭配自适应码率（ABR）、快速滚动防模糊与远端可视区智能裁剪。",
      "feat2.title": "全场景零遮挡浮动 HUD",
      "feat2.desc": "远控画面永远占满每一寸视口，不固定预留工具栏宽高，也不常驻遮挡浮窗。桌面顶部 48×4 逻辑像素微细柄仅响应显式点击，拖动远端标题栏绝不误触；支持独立应用窗口共享并携带真实 64×64 应用图标。",
      "feat3.title": "跨系统原生级输入与私密音频",
      "feat3.desc": "跨 OS 智能 Cmd/Ctrl 映射、远端光标形状实时同步、心跳门控 50ms 长按连发、触控板双指捏合缩放、零剪贴板污染的中文 IME 注入。连接时被控端默认本地静音、仅远端输出，并内置低延迟双向 Opus 语音对讲与手柄转发。",
      "feat4.title": "多屏墙聚合与远程电源控制",
      "feat4.desc": "单窗口同时拼合多台主机、多块显示器与独立应用窗口，支持自定义编排与独立焦控切换。内置 Wake-on-LAN 远程唤醒、远程锁屏/休眠电源控制，以及远端主机升级重启后的无感自动重连。",
      "feat5.title": "四车道独立调度，传大文件绝不拖慢画面一毫秒",
      "feat5.desc": "将实时视频、实时音频、交互输入与可靠对象传输拆分为四条独立 QoS 车道：实时画面与键鼠输入享有绝对抢占权，大文件与目录树流式传输（含 CRC32 校验与随时取消）自动施加背压；即使不打开远程视频，也可直接完成跨设备文件与剪贴板秒传。",
      "design.kicker": "02 · WEAVELO AIR 2.0 DESIGN SYSTEM",
      "design.title": "织光青靛与暗曜石墨，三端像素级一致的精密器物美学",
      "design.desc": "由单一设计 Token 源统一驱动 Desktop（GPUI）、Android（Compose）与 Web，主正文严格遵循 WCAG AAA ≥ 7:1 对比度。拖动下方分割手柄，实时对比 Prism Air 与 Obsidian Craft 双主题质感。",
      "design.cert": "桌面 · 移动 · Web 单一 Token 源自动门禁校验",
      "curtain.kicker": "03 · AAA 3D PRIVACY CURTAIN",
      "curtain.title": "远控隐身术：你的画面，只有你能看见",
      "curtain.desc": "基于纯 Rust wgpu 渲染引擎打造，零 WebView 依赖。远控连接时自动或一键覆盖被控端多块物理显示器——办公室里呈现灵动 3D 艺术幕布，你的远端视口依然清晰如常，更支持在主机锁屏状态下保持幕布覆盖并直接远程解锁。",
      "curtain.shieldStatus": "物理屏已遮蔽 · 远控正常",
      "curtain.g1Title": "锁屏直接远程解锁",
      "curtain.g1Desc": "主机锁屏时全程维持 3D 幕布覆盖，远控端完成解锁无闪烁泄露。",
      "curtain.g2Title": "系统级严格解锁保护",
      "curtain.g2Desc": "默认自动启用，支持系统原生鉴权与 PBKDF2 自定义解锁密码，零提示遮罩与本地光标隐藏。",
      "curtain.g3Title": "Live Shader Gallery",
      "curtain.g3Desc": "内置实时着色器画廊运行时，支持 GLSL/WGSL 安全预检与动态分辨率缩放（DRS）。",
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
      "sec.title": "端到端密码学底座，为人类与 AI Agent 共同设计",
      "sec.desc": "把安全边界钉死在终端，把控制权始终交还给用户——无论是个人多设备互联、自托管私有节点，还是面向未来的 AI 桌面协作。",
      "sec1.title": "强制端到端加密，拒绝任何静默降级",
      "sec1.desc": "配对会话全面采用 Session-v3 双向 4 次握手协议，绑定双方随机挑战与完整握手上下文，派生独立双向流量密钥。即使经过中继节点，也无法窃听或伪造任何一帧画面与按键。",
      "sec2.title": "原生 Computer Use MCP 与主机生态扩展",
      "sec2.desc": "内置 JSON-RPC 2.0 stdio MCP 服务。在用户显式本地授权下，AI Agent 可安全获取结构化桌面快照、局部高精度放大与批处理动作编排，人类操作随时一键接管；并内建 PS5 Remote Play 桥接能力。",
      "wl.badge": "EARLY ACCESS · 首批内测意向征集",
      "wl.title": "抢先预约 Weavelo 2.0 体验资格",
      "wl.desc": "我们正在分批邀请跨平台开发者、多屏创作者与极客团队参与早期体验。留下你的常用设备与核心场景，我们将在对应平台开放名额时第一时间通知你。",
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
      "form.scenariosLegend": "核心使用场景（可多选）",
      "form.scDev": "跨设备开发与多屏协作",
      "form.scMobile": "手机随时远控电脑",
      "form.scCurtain": "3D 隐私幕布办公",
      "form.scAi": "AI Agent / MCP 自动化",
      "form.scFile": "大文件与私密音频",
      "form.notesLabel": "最期待的特性或当前远程工具痛点（选填）",
      "form.notesPlaceholder": "例如：希望在 MacBook 上无延迟控制家里的 Linux 工作站与 Windows 游戏机...",
      "form.submit": "生成抢先体验意向登记",
      "form.submitting": "正在提交意向...",
      "form.privacyNote": "隐私保护：提交意向单至 GitHub 公开登记区时会自动隐藏你的私人邮箱，仅提交称呼、平台与场景需求。",
      "form.errName": "请填写你的称呼或 GitHub ID。",
      "form.errEmail": "请填写有效的联系邮箱地址。",
      "form.errPlatform": "请至少选择一个常用设备平台。",
      "success.title": "你的抢先体验意向已就绪",
      "success.desc": "点击下方按钮一键提交至 GitHub 官方意向登记区（已自动脱敏私人邮箱），或复制凭证信息留存。",
      "success.descWebhook": "你的抢先体验意向已成功记录！对应平台开放名额时，我们会第一时间通过邮箱通知你。",
      "success.githubBtn": "一键提交至 GitHub 意向登记区",
      "success.copyBtn": "复制登记摘要",
      "success.copiedBtn": "已复制到剪贴板",
      "success.editBtn": "修改信息",
      "dialog.title": "申请抢先体验资格",
      "dialog.close": "关闭窗口",
      "footer.tagline": "Tactile Precision Craft · Screen-First Zero-Occlusion",
      "footer.waitlist": "抢先体验报名",
    },
    en: {
      pageTitle: "Weavelo 2.0 — Native Hardware-Accelerated Remote Workspace · Early Access",
      "a11y.skip": "Skip to main content",
      "nav.features": "Features",
      "nav.design": "Air 2.0 UI",
      "nav.curtain": "3D Curtain",
      "nav.architecture": "Architecture",
      "nav.security": "Security & AI",
      "nav.cta": "Request Early Access",
      "theme.toLight": "Switch to Prism Air light theme",
      "theme.toDark": "Switch to Obsidian Craft dark theme",
      "hero.eyebrow": "WEAVELO 2.0 · EARLY ACCESS WAITLIST",
      "hero.eyebrowSub": "Native Rust · End-to-End Zero-Copy",
      "hero.title": 'Weave every device into one <span class="text-gradient">zero-latency</span> native canvas.',
      "hero.subtitle": "A next-generation, hardware-accelerated remote desktop and multi-screen collaboration suite across macOS, Windows, Linux, Android, and Web. Built with zero-copy GPU pipelines, three-tier encrypted routing, pure-Rust 3D Privacy Curtain, and native Computer Use MCP.",
      "hero.primaryCta": "Request Early Access",
      "hero.secondaryCta": "Explore Capabilities",
      "stage.tabDesktop": "Desktop Studio",
      "stage.tabSuite": "Full Suite",
      "stage.tabMobile": "Android Mobile",
      "stage.tabWeb": "Web Console",
      "stage.capDesktop": "Real product captures · Live Prism Air / Obsidian Craft theme switching",
      "stage.capSuite": "One single token source driving Desktop GPUI, Android Compose, Web, and 3D Privacy Curtain",
      "stage.capWeb": "Lightweight WebCodecs & WASM viewer bringing the same zero-occlusion workflow to any browser",
      "stage.mobileTitle": "Carry your workstation in your pocket — or cast your phone to the big screen",
      "stage.mobileDesc": "Hardware MediaCodec decoding with 0-FPS idle rendering, foldable EGLSurface recovery, seamless trackpad/direct-touch switching, and a 5dp edge handle that never hijacks system navigation gestures.",
      "stage.mobileLi1": "Full bidirectional topology: phone-to-PC, PC-to-phone, and phone-to-phone",
      "stage.mobileLi2": "Adaptive shortcut bar (Esc / Tab / Ctrl / Alt / Cmd) and built-in Wake-on-LAN",
      "stage.mobileLi3": "Front/rear camera sharing and single-app window streaming",
      "spec.zeroCopy": "Native GPU surface interop end-to-end — zero CPU color-conversion loops",
      "spec.chroma": "Capability-negotiated HEVC 4:4:4 keeps code and typography razor sharp",
      "spec.network": "LAN Direct → P2P hole-punch hot-upgrade → encrypted Relay fallback",
      "spec.curtain": "Pure-Rust wgpu 3D Privacy Curtain with direct lock-screen remote unlock",
      "features.kicker": "01 · CORE ENGINEERING",
      "features.title": "Every frame and keystroke engineered to feel strictly local",
      "features.desc": "No Electron bloat, no software-transcode compromises. Weavelo ships a unified native Rust engine bound directly to platform graphics and media APIs.",
      "feat1.title": "8-Stage Zero-Copy Hardware Media Pipeline",
      "feat1.desc": "Direct OS capture straight into native GPU surfaces: macOS ScreenCaptureKit + VideoToolbox + CVPixelBuffer, Windows WGC (capture border suppressed) + Media Foundation + D3D11, and Linux PipeWire / KWin + VA-API + DMA-BUF — with ABR, scroll anti-blur, and adaptive viewport cropping.",
      "feat2.title": "Screen-First, Zero-Occlusion Floating HUD",
      "feat2.desc": "The remote canvas always fills the entire viewport with zero permanent toolbars or telemetry clutter. On desktop, a subtle 48×4 handle responds only to explicit clicks so dragging remote title bars never misfires; single-window sharing includes real 64×64 app icons.",
      "feat3.title": "Native-Grade Input & Private Remote Audio",
      "feat3.desc": "OS-aware Cmd/Ctrl mapping, live cursor shape sync, heartbeat-gated 50ms held-key repeat, trackpad pinch zoom, and zero-clipboard-pollution IME text commit. Host speakers mute automatically by default while streaming low-latency bidirectional Opus audio & gamepad input.",
      "feat4.title": "Multi-Screen Wall & Remote Power Control",
      "feat4.desc": "Aggregate displays and app windows from multiple machines inside one unified canvas with independent focus routing, Wake-on-LAN, remote lock/sleep controls, and automatic stream reconnect after host restarts.",
      "feat5.title": "Four-Lane QoS — Bulk Transfers Never Stall Live Video",
      "feat5.desc": "RealtimeVideo, RealtimeAudio, InteractiveControl, and ReliableObject run on isolated QoS lanes. Interactive frames and input strictly preempt bulk file/directory streaming (with CRC32 checks and cancel), and video-free quick clipboard/file sync works instantly.",
      "design.kicker": "02 · WEAVELO AIR 2.0 DESIGN SYSTEM",
      "design.title": "Prism Air & Obsidian Craft — pixel-exact precision across every platform",
      "design.desc": "A single design token source drives Desktop (GPUI), Android (Compose), and Web with automated WCAG AAA ≥ 7:1 contrast enforcement. Drag the handle below to inspect both themes side by side.",
      "design.cert": "Automated token parity & WCAG gate across Desktop, Mobile & Web",
      "curtain.kicker": "03 · AAA 3D PRIVACY CURTAIN",
      "curtain.title": "Work in public, keep your screen strictly private",
      "curtain.desc": "Built in pure Rust with wgpu and zero WebView overhead. Automatically mask every physical monitor on the remote host with fluid 3D art while your remote stream stays crystal clear — including remote unlock straight from the lock screen.",
      "curtain.shieldStatus": "Physical Display Masked · Remote Active",
      "curtain.g1Title": "Lock-Screen Remote Unlock",
      "curtain.g1Desc": "Unlock a locked host remotely while the 3D curtain stays seamlessly over the physical display.",
      "curtain.g2Title": "Strict OS-Native & PBKDF2 Unlock",
      "curtain.g2Desc": "Auto-enabled by default with OS authentication, custom PBKDF2 fallback, zero-hint overlay, and local cursor hiding.",
      "curtain.g3Title": "Live Shader Gallery",
      "curtain.g3Desc": "Built-in shader runtime featuring GLSL/WGSL safety preflight and Dynamic Resolution Scaling (DRS).",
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
      "sec.title": "End-to-end cryptography built for both humans and AI agents",
      "sec.desc": "Keep trust strictly on endpoints and keep humans permanently in control — whether connecting personal workstations or authorizing AI-assisted workflows.",
      "sec1.title": "Mandatory Session-v3 AEAD, zero silent downgrade",
      "sec1.desc": "Mutual 4-flight handshake binds nonces and full transcript context to derive directional ChaCha20-Poly1305 traffic keys. Neither relays nor intermediaries can inspect or forge a single frame.",
      "sec2.title": "Built-in Computer Use MCP & Console Bridge",
      "sec2.desc": "Native JSON-RPC 2.0 stdio MCP server exposes structured snapshots, local zoom, batch actions, and CDP inspection under explicit local consent — with instant human takeover priority and a built-in PS5 Remote Play bridge.",
      "wl.badge": "EARLY ACCESS · WAITLIST OPEN",
      "wl.title": "Reserve your spot in Weavelo 2.0 Early Access",
      "wl.desc": "We are inviting developers, multi-screen creators, and technical teams in waves. Share your platform mix and workflows so we can prioritize your cohort.",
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
      "form.scenariosLegend": "Key Use Cases (select all that apply)",
      "form.scDev": "Multi-screen dev workspace",
      "form.scMobile": "Mobile-to-desktop control",
      "form.scCurtain": "3D Privacy Curtain remote work",
      "form.scAi": "AI Agent / MCP automation",
      "form.scFile": "Bulk files & private audio",
      "form.notesLabel": "Wishlist or biggest remote-desktop pain point (optional)",
      "form.notesPlaceholder": "e.g. Seamless MacBook-to-Linux workstation coding with crisp 4:4:4 text...",
      "form.submit": "Generate Early Access Pass",
      "form.submitting": "Submitting...",
      "form.privacyNote": "Privacy first: pre-filled GitHub Issue registrations automatically omit your private email address and include only your handle, platforms, and workflow notes.",
      "form.errName": "Please enter your name or GitHub handle.",
      "form.errEmail": "Please enter a valid email address.",
      "form.errPlatform": "Please select at least one platform.",
      "success.title": "Your Early Access Pass is ready",
      "success.desc": "Submit your interest to the official GitHub Early Access queue in one click (your private email is automatically redacted), or copy the summary card.",
      "success.descWebhook": "Your Early Access registration is confirmed! We will email you as soon as your platform cohort opens.",
      "success.githubBtn": "Submit via GitHub Early Access Queue",
      "success.copyBtn": "Copy Summary",
      "success.copiedBtn": "Copied to clipboard",
      "success.editBtn": "Edit details",
      "dialog.title": "Request Early Access",
      "dialog.close": "Close dialog",
      "footer.tagline": "Tactile Precision Craft · Screen-First Zero-Occlusion",
      "footer.waitlist": "Join Waitlist",
    },
  };

  /* ========================================================================
     2. 3D Privacy Curtain Scene Catalog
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

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (key === "hero.title" || key === "form.nameLabel" || key === "form.emailLabel") {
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
      curtainImg.src = `assets/curtain/${sceneId}.png`;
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

  // Motion Pause/Play toggle (WCAG 2.2.2 — label changes without aria-pressed)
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

    // Mandatory fallback for browsers without native closedby support (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      waitlistDialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, waitlistDialog);
      });
      waitlistDialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, waitlistDialog)) {
          waitlistDialog.close();
        }
        pressedOutside = false;
      });
    }
  }

  /* ========================================================================
     10. Early Access Registration Form & Privacy-Safe Pass Generator
     ======================================================================== */
  function generatePassCode(seed) {
    let hash = 2166136261;
    const input = `${seed}-${Date.now()}`;
    for (let i = 0; i < input.length; i++) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return `WV-EA-${(hash >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(0, 6)}`;
  }

  function maskEmail(email) {
    const parts = email.split("@");
    if (parts.length !== 2) return "***";
    const local = parts[0];
    const visible = local.length <= 2 ? local[0] || "*" : `${local.slice(0, 2)}***`;
    return `${visible}@${parts[1]}`;
  }

  function buildGitHubIssueUrl(data) {
    const cfg = window.WEAVELO_WAITLIST_CONFIG || {};
    const repo = cfg.githubIssueRepo || "KingBright/weavelo-site";
    const labels = Array.isArray(cfg.issueLabels) ? cfg.issueLabels.join(",") : "early-access";

    // Privacy-safe: never embed raw private email in public GitHub Issue URL
    const title = `[Early Access] ${data.name} (${data.platforms.join(" / ")})`;
    const body = [
      `### Weavelo 2.0 Early Access Registration`,
      ``,
      `- **Pass ID**: \`${data.code}\``,
      `- **Handle / Name**: ${data.name}`,
      `- **Platforms**: ${data.platforms.join(", ")}`,
      `- **Primary Use Cases**: ${data.scenarios.length ? data.scenarios.join(", ") : "General"}`,
      data.notes ? `- **Wishlist / Notes**: ${data.notes}` : "",
      ``,
      `> *Note: Private email address was intentionally omitted from this public registration issue.*`,
    ]
      .filter(Boolean)
      .join("\n");

    const params = new URLSearchParams({ title, body, labels });
    return `https://github.com/${repo}/issues/new?${params.toString()}`;
  }

  function buildPlainReceipt(data) {
    return [
      `Weavelo 2.0 Early Access Pass (${data.code})`,
      `Handle: ${data.name}`,
      `Email: ${data.email}`,
      `Platforms: ${data.platforms.join(", ")}`,
      `Use Cases: ${data.scenarios.join(", ") || "-"}`,
      data.notes ? `Notes: ${data.notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function renderPassSummary(container, data) {
    const summaryEl = container.querySelector("[data-pass-summary]");
    const codeEl = container.querySelector("[data-pass-code]");
    const ghLink = container.querySelector("[data-github-submit]");
    const subtitleEl = container.querySelector("[data-pass-subtitle]");

    if (codeEl) codeEl.textContent = data.code;
    if (ghLink) {
      ghLink.href = buildGitHubIssueUrl(data);
      ghLink.hidden = Boolean(data.submittedViaWebhook);
    }
    if (subtitleEl) {
      subtitleEl.textContent = data.submittedViaWebhook ? t("success.descWebhook") : t("success.desc");
    }
    if (summaryEl) {
      summaryEl.innerHTML = "";
      const rows = [
        [currentLang === "en" ? "Handle" : "称呼 / ID", data.name],
        [currentLang === "en" ? "Email (local)" : "联系邮箱（本地脱敏）", maskEmail(data.email)],
        [currentLang === "en" ? "Platforms" : "常用平台", data.platforms.join(" · ")],
        [currentLang === "en" ? "Use Cases" : "使用场景", data.scenarios.join(" · ") || "—"],
      ];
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
      if (errorEl) errorEl.hidden = true;

      const fd = new FormData(form);
      const name = String(fd.get("name") || "").trim();
      const email = String(fd.get("email") || "").trim();
      const platforms = fd.getAll("platforms").map(String);
      const scenarios = fd.getAll("scenarios").map(String);
      const notes = String(fd.get("notes") || "").trim();

      const showError = (msg) => {
        if (errorEl) {
          errorEl.textContent = msg;
          errorEl.hidden = false;
        }
      };

      if (!name) return showError(t("form.errName"));
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showError(t("form.errEmail"));
      if (platforms.length === 0) return showError(t("form.errPlatform"));

      const passData = {
        code: generatePassCode(email),
        name,
        email,
        platforms,
        scenarios,
        notes,
        createdAt: new Date().toISOString(),
        submittedViaWebhook: false,
      };

      const endpoint = window.WEAVELO_WAITLIST_CONFIG?.endpoint?.trim();
      if (endpoint) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t("form.submitting");
        }
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(passData),
          });
          if (res.ok) {
            passData.submittedViaWebhook = true;
          }
        } catch {
          // Gracefully fall back to local pass + GitHub Issue submission
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t("form.submit");
          }
        }
      }

      lastPassData = passData;
      try {
        localStorage.setItem(STORAGE_PASS, JSON.stringify(passData));
      } catch {}

      document.querySelectorAll(".waitlist-card, .dialog-panel").forEach((c) => {
        showPassInContainer(c, passData);
      });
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

  // Scroll Progress Indicator fallback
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

  // Scroll Entry Reveal fallback via IntersectionObserver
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
     12. Restore Saved Preferences & Pass State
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
      if (parsed && parsed.code && parsed.name) {
        lastPassData = parsed;
        document.querySelectorAll(".waitlist-card, .dialog-panel").forEach((c) => {
          showPassInContainer(c, parsed);
        });
      }
    }
  } catch {
    selectCurtainScene(activeSceneId);
  }
})();
