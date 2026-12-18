let isEnglish = true;

        const translations = {
            en: {
                navHome: "Home",
                navExperience: "Experience",
                navPortfolio: "Projects",

                keyWorkText: "Key Work",
                backText: "Click Back",
                detailsText: "More details",
                mainTitle: "YI RONGRONG",
                subtitle: "Embedded Firmware Engineer",
                aboutTitle: "About Me",
                aboutText: `
                I am an embedded firmware engineer responsible for developing and maintaining firmware for smart rings, watches, and bands. My work covers feature design and adaptation, device integration and testing, bug fixes, and firmware releases, as well as customer-requested changes and issue follow-up after shipment.
<br><br>
My main development experience is with Bluetrum AB56xx wearable platforms, with additional exposure to DA1468x and BK3288/BK32886 projects. I also define and maintain application-layer communication protocols between devices and mobile apps, and address interactions between Bluetooth connectivity, audio recording and transfer, sensor data acquisition, and power management. I use device behavior, code logic, and debug logs to identify the causes of issues, then verify fixes through firmware changes and testing on actual devices.
                `,
                expTitle: "Experience",
                expContent: `
                <div class="timeline-item">
                    <div class="timeline-date">
                        <span class="date-tag">Nov 2022 - Apr 2027</span>
                    </div>
                    <div class="timeline-content">
                        <h3>Embedded Firmware Engineer</h3>
                        <h4>Shenzhen Jianyun Hulian Technology Co., Ltd.</h4>
                        <ul>
                            <li>Responsible for end-to-end firmware development and maintenance for smart bands, rings, and watches, using C/C++ to develop features and deliver firmware updates.</li>
                            <li>Ported, adapted and debugged drivers for capacitive touch panels, displays, sensors, charging circuits, vibration motors and other peripherals on AB5682C and AB202x platforms.</li>
                            <li>Implemented and optimized BLE communication features, including device pairing, data synchronization, notification handling, OTA/FOTA support and connection stability tuning.</li>
                            <li>Collaborated with hardware, QA and production teams to analyze defects, verify fixes and improve firmware stability for mass production.</li>
                            <li>Managed code versions using SVN, and maintained technical documents, release notes, issue records and debugging logs.</li>
                        </ul>
                    </div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">
                        <span class="date-tag">2024 - 2026</span>
                    </div>
                    <div class="timeline-content">
                        <h3>Undergraduate Studies | Part-time</h3>
                        <h4>Changsha University of Science and Technology | Computer Science and Technology</h4>
                        <p class="timeline-note"><strong>Core Courses:</strong> Assembly Language and Interface Technology, Operating Systems, Computer Organization Principles, C Programming, Computer Network Principles and Technology, Software Engineering.</p>

                        <h4>Final-Year Project | BLE + SoftAP Camera Debugging App</h4>
                        <ul>
                            <li>Built an Android debugging app in Kotlin for smart cameras and smart glasses as my final-year project.</li>
                            <li>Implemented BLE device discovery, GATT connection, SoftAP activation commands, Wi-Fi hotspot connection, and TCP SDK communication.</li>
                            <li>Supported live camera preview, audio channel testing, device status reading, factory control, logging, and issue diagnosis.</li>
                        </ul>
                    </div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">
                        <span class="date-tag">2020 - 2023</span>
                    </div>
                    <div class="timeline-content">
                        <h3>Associate Degree</h3>
                        <h4>Hunan Chemical Industry Polytechnic | Software Technology</h4>
                        <p class="timeline-note"><strong>Core Courses:</strong> Programming Fundamentals (C/C++), Data Structures and Algorithms, Linux Technology and Applications, Software Engineering, Python Programming, Database Principles.</p>

                        <h4>Head of the Student Union Office | Learning Advisor, Mathematical Modeling Association | Class Adviser Assistant</h4>
                        <p class="timeline-note">Helped organize college events and manage daily office work. Promoted Mathematical Modeling Association events and answered students’ questions about mathematical modeling. Assisted with class management and helped first-year students with day-to-day needs during military training.</p>


                    </div>
                </div>
                <section class="timeline-item" aria-label="Certifications &amp; Awards">
                    <div class="timeline-date" aria-hidden="true"></div>
                    <div class="timeline-content">
                        <h3>Certifications &amp; Awards</h3>
                        <p class="timeline-note">AWS Certified Solutions Architect - Associate ｜ BEC Vantage (Grade C) ｜ National Undergraduate Mathematical Contest in Modeling (NUMCM), National Second Prize</p>
                    </div>
                </section>
                `,
                contactEmail: "3305855572@qq.com",
                cvText: "Download CV",
                attachmentText: "Download Attachments",
                cvFile: "CV/Yi_Rongrong_CV_Public_EN.pdf",
                langBtn: "English"
            },
            zh: {
                navHome: "首页",
                navExperience: "经历",
                navPortfolio: "项目",

                keyWorkText: "主要工作",
                backText: "点击返回",
                detailsText: "查看详情",
                mainTitle: "易蓉蓉",
                subtitle: "嵌入式固件工程师",
                aboutTitle: "关于我",
                aboutText: `我是一名嵌入式固件工程师，主要负责智能戒指、手表和手环等产品的固件开发与维护。工作覆盖功能设计与适配、整机联调、问题修复和版本交付，也包括产品出货后的客户需求调整与问题跟进。
<br><br>
我的主要开发经验基于中科蓝讯 AB56xx 系列穿戴平台，同时接触过 DA1468x、BK3288/BK32886 相关项目。我也负责制定和维护设备与 App 之间的应用层通信协议，并处理蓝牙连接、录音与音频传输、传感器采集和电源管理之间的协同问题。我会结合设备运行现象、代码逻辑及调试日志定位原因，并通过固件修改和实际设备测试验证结果。
                `,


                expTitle: "经历",
                expContent: `
                <div class="timeline-item">
                    <div class="timeline-date">
                        <span class="date-tag">2022年11月 - 2027年4月</span>
                    </div>
                    <div class="timeline-content">
                        <h3>嵌入式固件工程师</h3>
                        <h4>深圳市健云互联科技有限公司</h4>
                        <ul>
                            <li>负责智能穿戴产品的整机固件开发与维护，包括手环、智能戒指和智能手表，使用 C/C++ 进行嵌入式功能开发和版本迭代。</li>
                            <li>基于 AB5682C 和 AB202x 平台进行电容触摸屏、显示屏、传感器、充电、马达等外设驱动的移植、适配和调试。</li>
                            <li>实现并优化 BLE 通信相关功能，包括设备配对、数据同步、消息通知处理、OTA/FOTA 支持和连接稳定性调试。</li>
                            <li>配合硬件、测试和生产团队分析缺陷、验证修复结果，并提升量产阶段固件稳定性。</li>
                            <li>使用 SVN 进行代码版本管理，并维护技术文档、发布说明、问题记录和调试日志。</li>
                        </ul>
                    </div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">
                        <span class="date-tag">2024 - 2026</span>
                    </div>
                    <div class="timeline-content">
                        <h3>本科 | 非全日制</h3>
                        <h4>长沙理工大学 | 计算机科学与技术</h4>
                        <p class="timeline-note"><strong>核心课程：</strong>汇编语言与接口技术、操作系统、计算机组成原理、C 语言程序设计、计算机网络原理与技术、软件工程。</p>

                        <h4>毕业设计 | BLE + SoftAP 摄像头调试 App</h4>
                        <ul>
                            <li>作为毕业设计项目，开发面向智能摄像头/眼镜设备的 Android Kotlin 调试 App。</li>
                            <li>实现 BLE 设备发现、GATT 连接、SoftAP 激活指令、Wi-Fi 热点连接和 TCP SDK 通信流程。</li>
                            <li>支持实时摄像头预览、音频通道测试、设备状态读取、工厂控制、日志记录和问题诊断。</li>
                        </ul>
                    </div>
                </div>
                <div class="timeline-item">
                    <div class="timeline-date">
                        <span class="date-tag">2020 - 2023</span>
                    </div>
                    <div class="timeline-content">
                        <h3>大专</h3>
                        <h4>湖南化工职业技术学院 | 软件技术</h4>
                        <p class="timeline-note"><strong>核心课程：</strong>C/C++ 程序设计基础、数据结构与算法、Linux 技术与应用、软件工程、Python 程序设计、数据库原理。</p>

                        <h4>学生会办公室部门主任 | 数学建模协会学习顾问 | 班主任助理</h4>
                        <p class="timeline-note">协助策划和组织学院活动，处理办公室日常事务。推广数学建模协会活动，解答同学在学习数学建模时遇到的问题。在新生军训期间协助管理班级，协调日常事务。</p>
                       
                    </div>
                </div>
                <section class="timeline-item" aria-label="专业认证与奖项">
                    <div class="timeline-date" aria-hidden="true"></div>
                    <div class="timeline-content">
                        <h3>专业认证与奖项</h3>
                        <p class="timeline-note">AWS 认证解决方案架构师 - 助理级 ｜ BEC Vantage（C 等级）｜ 全国大学生数学建模竞赛国家二等奖</p>
                    </div>
                </section>
                `,
                contactEmail: "3305855572@qq.com",
                cvText: "下载简历",
                attachmentText: "下载附件",
                cvFile: "CV/Yi_Rongrong_CV_Public_ZH.pdf",
                langBtn: "中文"
            }
        };

        function switchLanguage() {
            const lang = isEnglish ? 'zh' : 'en';
            const t = translations[lang];
            
            // 更新导航栏
            document.querySelector('.nav-home').textContent = t.navHome;
            document.querySelector('.nav-experience').textContent = t.navExperience;
            document.querySelector('.nav-portfolio').textContent = t.navPortfolio;
            document.getElementById('portfolioTitle').textContent = t.navPortfolio;
            
            // 更新标题和 About
            document.getElementById('mainTitle').textContent = t.mainTitle;
            document.getElementById('subtitle').textContent = t.subtitle;
            document.getElementById('aboutTitle').textContent = t.aboutTitle;
            document.getElementById('aboutText').innerHTML = t.aboutText;
            
            // 更新 Experience 标题
            const expTitle = document.getElementById('expTitle');
            if (expTitle) expTitle.textContent = t.expTitle;
            const timeline = document.querySelector('#experience .timeline');
            if (timeline) timeline.innerHTML = t.expContent;
            
            // 更新首页联系方式和简历链接
            const contactEmail = document.getElementById('contactEmail');
            const cvBtn = document.getElementById('cvBtn');
            document.getElementById('attachmentBtn').textContent = t.attachmentText;
            if (contactEmail) {
                contactEmail.textContent = t.contactEmail;
                contactEmail.href = `mailto:${t.contactEmail}`;
            }
            if (cvBtn) {
                cvBtn.href = t.cvFile;
                cvBtn.innerHTML = t.cvText;
            }
            
            // 更新按钮文字
            document.getElementById('langSwitch').textContent = t.langBtn;
            document.documentElement.lang = lang;
            isEnglish = !isEnglish;
            updateProject();
        }

        document.getElementById('langSwitch').addEventListener('click', switchLanguage);

        
        // ========== 平滑滚动跳转 ==========
        document.querySelectorAll('.nav-menu a').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId && targetId !== '#') {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });

        // ========== Portfolio 数据 ==========
        const projects = [
            {
                img: "img/company_projects/APP/app.png",
                title: "BLE + SoftAP Camera Debugging App",
                titleZh: "BLE + SoftAP 摄像头调试 App",
                desc: "Android Kotlin debugging tool for smart camera/glasses devices. It uses BLE to discover and activate the device, connects to the device SoftAP Wi-Fi, and builds a TCP SDK link for live camera preview, audio, device status, and factory control.",
                descZh: "基于 Android Kotlin 开发的智能摄像头/眼镜设备调试工具。App 通过 BLE 发现并激活设备，连接设备 SoftAP Wi-Fi，并通过 TCP SDK 建立实时预览、音频、设备状态和工厂控制通道。",
                tags: ["Android", "BLE", "SoftAP", "TCP", "Camera"],
                tagsZh: ["Android", "BLE", "SoftAP", "TCP", "摄像头"],
                keyWork: [
                    "Implemented BLE scanning, device filtering, strongest-signal selection based on RSSI, GATT connection, and notification handling.",
                    "Sent BLE commands to switch the device into SoftAP mode and parsed the returned Wi-Fi SSID.",
                    "Connected to the device hotspot using WifiNetworkSpecifier and bound the app network to SoftAP.",
                    "Integrated the TCP SDK for live preview, audio, device status, and control.",
                    "Added app crash logs to record exceptions during factory batch testing and shipment preparation, alongside key workflow event logs to support diagnosis of BLE, Wi-Fi, TCP, and camera preview issues and subsequent fixes.",
                    "Connection workflow redesign: Addressed unstable connections and device-data mismatches during multi-device testing on a shared Wi-Fi LAN. Changed the workflow to BLE-triggered SoftAP activation and a direct connection to the target device's own local hotspot for TCP SDK communication, isolating the test network instead of discovering devices on a shared LAN.",
                    "Phased sequential testing: Investigated a black camera preview and repeated disconnections after transitioning from the connection screen to the test screen, with reconnection still failing after five retries. SDK internals were unavailable, leaving the underlying cause unconfirmed. Revised the app-level test flow to complete camera preview testing first, then run the remaining tests sequentially instead of starting all tests at once."
                ],
                keyWorkZh: [
                    "实现 BLE 扫描、设备过滤、RSSI 最强设备选择、GATT 连接和通知监听。",
                    "通过 BLE 下发进入 SoftAP 模式的控制命令，并解析设备返回的 Wi-Fi SSID。",
                    "使用 WifiNetworkSpecifier 连接设备热点，并将 App 网络绑定到 SoftAP 连接。",
                    "集成 TCP SDK，实现实时预览、音频、设备状态和控制通道。",
                    "面向工厂批量测试与出货场景，增加 App 闪退日志记录异常信息，并结合关键流程事件记录，辅助定位 BLE、Wi-Fi、TCP 和摄像头预览链路问题及后续修复。",
                    "连接流程改造：针对共享 Wi-Fi 局域网中连接不稳定、多设备测试信息错配的问题，改为通过 BLE 激活目标设备的 SoftAP，手机直连设备自身提供的本地热点后通过 TCP SDK 通信，以独立测试网络替代共享局域网搜索，隔离其他设备的信息。",
                    "分阶段串行测试流程：排查从连接界面进入测试界面后摄像头黑屏、连接反复断开且重试五次仍无法恢复的问题。由于 SDK 内部实现不可见，底层根因未确认，因此调整应用层测试流程：优先完成摄像头预览测试，再依次执行其他测试项，避免所有测试项同时启动。"
                ]
            },
            {
                img: "img/company_projects/G22C/call.jpg",
                title: "G22C Round Smart Watch Firmware Production Project",
                titleZh: "G22C 圆屏智能手表固件量产项目",
                desc: "Production firmware project for a 360x360 round-screen smart watch based on the AB5682C platform, covering UI adaptation, BLE connectivity, FOTA, health features, sports modes, and release packaging.",
                descZh: "基于 AB5682C 平台交付的 360x360 圆屏智能手表固件项目，覆盖 UI 适配、BLE 连接、FOTA、健康功能、运动模式和出货包生成。",
                tags: ["AB5682C", "BLE", "FOTA", "Round UI", "Production"],
                tagsZh: ["AB5682C", "BLE", "FOTA", "圆屏 UI", "量产"],
                keyWork: [
                    "Adapted and debugged round-screen UI, menus, sports modes, settings, and device-side interactions.",
                    "Integrated 360x360 GC9C01 round display, touch input, button/rotary controls, motor alerts, and related peripherals.",
                    "Debugged connectivity features including BLE, ANCS, FOTA, and Bluetooth calling.",
                    "Supported issue investigation and release fixes for heart rate, step counting, sports records, sleep, and other health features.",
                    "Handled customer-specific feature changes. Created and packaged watch-face assets using Bluetrum tools, adapted and tested their display in the firmware, and uploaded watch-face files to Alibaba Cloud.",
                    "Prepared firmware release packages and validated versions, checked release configuration and debug logging settings to avoid additional power consumption from diagnostic output, and followed pre-production issues through to closure."
                ],
                keyWorkZh: [
                    "负责圆屏 UI、菜单、运动模式、设置项等功能适配与联调。",
                    "适配 360x360 GC9C01 圆屏显示、触控、按键/旋钮、马达等外设。",
                    "调试 BLE、ANCS、FOTA、蓝牙通话等连接类功能。",
                    "参与心率、计步、运动记录、睡眠等健康功能的问题定位与出货修复。",
                    "处理客户定制功能修改；使用中科蓝讯配套工具制作与打包表盘资源，在固件端完成表盘显示适配与联调，并负责表盘文件的阿里云上传。",
                    "负责固件出货包生成与版本验证，检查发布配置和调试日志开关，避免调试输出带来额外功耗，并跟进量产前问题闭环。"
                ]
            },
            {
                img: "img/company_projects/K6/2.jpg",
                title: "K6 Screenless Smart Bracelet Firmware Development and Integration",
                titleZh: "K6 无屏智能手环固件开发与联调",
                desc: "End-to-end firmware development and maintenance for an AB56xx-based screenless wearable, integrating OPUS recording, BLE audio transfer, Bluetooth Classic music and calls, and app-assisted AI voice interaction. Work also covers health data, pairing and reconnection, sleep timing, and firmware size optimization.",
                descZh: "基于 AB56xx 平台负责无屏智能手环的整机固件开发与维护，整合 OPUS 录音、BLE 音频传输、经典蓝牙音乐与通话，以及配合 App 的 AI 语音交互。工作还涵盖健康数据、配对回连、休眠时序和固件体积优化。",
                tags: ["AB56xx", "BLE", "Bluetooth Classic", "OPUS", "Screenless UI", "Power Management"],
                tagsZh: ["AB56xx", "BLE", "经典蓝牙", "OPUS", "无屏交互", "电源管理"],
                keyWork: [
                    "Coordinated single-click music control, double-click offline recording, and hold-to-talk, release-to-stop voice input for app-assisted AI conversation and translation, with call handling taking priority.",
                    "Maintained OPUS recording, offline storage, and BLE audio upload; adapted upload connection-parameter requests for Android and iOS.",
                    "Screenless restart diagnosis: Investigated a customer-reported restart and app disconnection observed after downloading offline voice data. Extended app testing did not reproduce it until an incoming message provided a clue. Added UI state-transition logs and traced the restart to a retained notification-popup path that attempted to open a message screen removed during screenless adaptation.",
                    "Cross-phone Bluetooth compatibility: Used device UART and phone logs to investigate app BLE communication and Bluetooth Classic audio connection issues across Huawei, Samsung, and iOS devices. Adjusted pairing address strategies, connection timing, and service-readiness checks to address cases where the app was connected but audio was unavailable.",
                    "Implemented separate BLE set/query controls for call and message reminders, including saved settings and device-side notification handling.",
                    "Maintained heart rate, SpO2, and motion-data reporting; coordinated protocol definitions and app integration for real-time and historical activity data.",
                    "Adjusted sleep timing after health-data transmission while retaining checks for pending data, audio, and firmware updates; used diagnostic logs to investigate wake and charging behavior. Supported shipping mode.",
                    "Reduced diagnostic logging to address FOTA package-size constraints while preserving error reporting and existing flash partitions.",
                    "Used host-side regression checks and firmware builds to verify state-machine changes, and documented device test steps for pairing, audio, sleep, and upgrade workflows."
                ],
                keyWorkZh: [
                    "协调单击音乐控制、双击离线录音、长按语音输入及松开结束等交互，配合 App 实现 AI 对话与翻译，并优先处理来电和通话操作。",
                    "维护 OPUS 录音、离线存储和 BLE 音频上传流程，适配 Android 与 iOS 下的上传连接参数请求。",
                    "无屏化重启定位：客户反馈下载离线语音包后使用一段时间出现重启并断开 App，长时间 App 测试未能复现。以收到消息时出现的异常为线索，增加界面状态切换日志，定位到无屏化后仍保留的通知弹窗跳转逻辑：它尝试进入已删除的消息内容界面，触发设备重启。",
                    "跨手机蓝牙兼容性联调：针对华为、三星及 iOS 的连接差异，结合设备串口与手机日志排查 App BLE 通信和经典蓝牙音频连接问题，调整配对地址策略、连接时序与服务就绪判断，处理“App 已连接但音频不可用”等异常。",
                    "实现来电与消息提醒的独立 BLE 设置和查询，配套处理配置保存及设备端通知逻辑。",
                    "维护心率、血氧与运动数据上报，梳理实时及历史运动数据协议并配合 App 联调。",
                    "调整健康数据发送后的休眠时序，保留待发送数据、音频和升级等休眠保护，并通过诊断日志排查唤醒及充电行为。支持船运模式。",
                    "针对 FOTA 升级包空间限制精简诊断日志，保留错误提示和既有 Flash 分区布局。",
                    "通过主机侧回归检查和固件构建验证状态机修改，整理配对、音频、休眠与升级流程的真机测试步骤。"
                ]
            },
            {
                img: "img/company_projects/ring/yuya.jpg",
                title: "Tuya BLE Smart Ring Firmware Adaptation",
                titleZh: "Tuya BLE 智能戒指固件适配项目",
                desc: "Adapted AB202x smart ring firmware for Tuya BLE, with a focus on product function configuration and app panel customization on the Tuya platform, firmware upgrade validation, and troubleshooting communication and display consistency between the device and app.",
                descZh: "基于 AB202x 平台完成 Tuya BLE 智能戒指固件适配，重点负责涂鸦平台产品功能配置与 App 面板定制、固件版本升级验证，以及设备与 App 之间的通信和显示一致性问题定位。",
                tags: ["AB202x", "Tuya BLE", "Panel Customization", "OTA Testing", "App Integration"],
                tagsZh: ["AB202x", "Tuya BLE", "面板定制", "OTA 验证", "App 联调"],
                keyWork: [
                    "Configured product functions on the Tuya platform and designed and customized the app panel using Tuya's panel tools to present device functions and status.",
                    "Adapted AB202x smart ring firmware and integrated TuyaOS / Tuya BLE for device authentication, app binding, control commands, and health data reporting.",
                    "Configured device authorization information, including PID, UUID, and AuthKey, and integrated firmware command handling and status reporting with the configured product functions and app panel.",
                    "Performed firmware version upgrade validation and post-upgrade functional checks to identify issues during version iteration.",
                    "Investigated device-app integration issues involving command delivery, data synchronization, and panel display, checking platform configuration and firmware behavior together."
                ],
                keyWorkZh: [
                    "在涂鸦平台配置产品功能，使用平台面板工具进行 App 面板设计与显示定制，呈现设备功能和状态。",
                    "基于 AB202x 平台适配智能戒指固件，接入 TuyaOS / Tuya BLE，完成设备认证、App 绑定、控制指令和健康数据上报联调。",
                    "配置 PID、UUID、AuthKey 等设备授权信息，将固件指令处理与状态上报对接平台产品功能及 App 面板。",
                    "开展固件版本升级验证和升级后功能检查，定位版本迭代中的异常。",
                    "结合平台配置与固件运行行为，排查设备与 App 之间的指令下发、数据同步和面板显示问题。"
                ]
            },
            {
                img: "img/company_projects/W25/W25.png",
                title: "G28 / W25 Smart Watch Production Firmware Development and Adaptation",
                titleZh: "G28 / W25 智能手表量产固件开发与适配",
                desc: "Developed and maintained production firmware for the G28 / W25 smart watch family. Adapted the AB5682C-based W25 derivative's 172x320 rectangular display, touch input, and UI layout, alongside device integration, firmware upgrade compatibility, and release support across the product family.",
                descZh: "负责 G28 / W25 系列智能手表量产固件开发与维护，完成基于 AB5682C 平台的 W25 衍生型号 172x320 长方屏、触控与 UI 布局适配，并处理同系列整机联调、升级兼容性和版本交付问题。",
                tags: ["AB5682C", "172x320", "Touch", "FOTA", "Production"],
                tagsZh: ["AB5682C", "172x320", "触控", "FOTA", "量产"],
                keyWork: [
                    "Adapted the W25 derivative's 172x320 rectangular-screen UI and layout on the AB5682C wearable firmware platform.",
                    "Integrated the W25's GUI_TFT_JD9853_HSD147_172320 display configuration and CST816D touch solution.",
                    "Debugged full watch features including BLE, ANCS, FOTA, Bluetooth calling, heart rate, step counting, sports modes, messages, women's health, and factory tests.",
                    "Handled screen, touch, UI resource, and hardware-related adaptation issues during firmware integration.",
                    "Supported release package output, upgrade file validation, and pre-production issue closure.",
                    "Firmware upgrade compatibility across the product family: W25 is a derivative of G28. During production firmware maintenance for this family, investigated blue-screen failures after upgrades that cleared after a factory reset. Traced the issue to incompatible persistent data structures between firmware versions causing incorrect parameter reads, and strengthened data-layout compatibility checks."
                ],
                keyWorkZh: [
                    "基于 AB5682C 平台适配 W25 衍生型号的 172x320 长方屏 UI 和页面布局。",
                    "适配 W25 的 GUI_TFT_JD9853_HSD147_172320 屏幕方案和 CST816D 触控方案。",
                    "联调 BLE、ANCS、FOTA、蓝牙通话、心率、计步、运动、消息、女性健康和工厂测试等完整手表功能。",
                    "处理屏幕、触控、UI 资源和硬件适配相关问题。",
                    "支持版本出货包输出、升级文件验证和量产前问题闭环。",
                    "同系列升级兼容性处理：W25 为 G28 的衍生型号。在该系列量产固件维护中，排查升级后蓝屏、恢复出厂设置后恢复正常的问题，定位到新旧版本持久化数据结构不兼容导致的参数读取异常，并据此加强数据布局兼容性检查。"
                ]
            },

            {
                img: "img/company_projects/SQ905/original.png",
                crop: "sq905",
                title: "SQ905 Dot-Matrix Smart Counter Ring Firmware Development",
                titleZh: "SQ905 点阵屏智能计数戒指固件开发",
                desc: "Developed and maintained firmware for an AB202x-based smart counter ring, integrating dhikr counting, prayer-time reminders, and blessing messages through button input, a dot-matrix display, and vibration feedback, with BLE communication for app settings and data synchronization.",
                descZh: "负责 AB202x 平台智能计数戒指的整机固件开发与维护，围绕念诵计数、礼拜提醒和祝福消息构建按键、点阵显示与振动交互，并通过 BLE 与 App 完成设置同步和数据通信。",
                tags: ["AB202x", "BLE", "Dot Matrix", "Multilingual UI", "FOTA"],
                tagsZh: ["AB202x", "BLE", "点阵显示", "多语言交互", "FOTA"],
                keyWork: [
                    "Implemented dhikr counting, long-press reset, count-threshold and target vibration alerts, count record storage, and real-time reporting.",
                    "Integrated app-provided prayer schedules with on-device reminders and prayer-name display.",
                    "Implemented multilingual blessing text, graphics, and scrolling, including waiting, sent, phone-disconnected, and user-cancellation states.",
                    "Coordinated transitions between counting, blessing playback, and reminders, including playback interruption and deferred resumption.",
                    "Integrated and tested the display, buttons, vibration motor, and BLE features, and maintained charging, battery indication, screen-off, sleep, and firmware update functionality. Supported shipping mode.",
                    "Battery curve adaptation across the product family: SQ905 is a derivative of SQ666. Developed and adapted battery voltage-to-percentage curves during the SQ666 project, providing battery-level estimation experience for this product family.",
                    "SQ206 derivative model: Developed custom dot-matrix animation display and defined the application-layer protocol for app-provided display data. Considered future matrix dimensions, playback duration, and storage constraints in the protocol and firmware design, and coordinated data formats and interaction rules with the customer's app team to reduce integration ambiguity."
                ],
                keyWorkZh: [
                    "实现念诵计数、长按清零、次数阈值与目标振动提醒，以及计数记录保存和实时上报。",
                    "对接 App 下发的礼拜时间表，实现设备端定时提醒与对应名称显示。",
                    "实现多语言祝福文字、图案与滚动显示，处理等待、发送完成、未连接手机及用户取消等交互状态。",
                    "协调计数、祝福播放和提醒之间的切换，处理播放中断与延后恢复。",
                    "完成点阵显示、按键、马达和 BLE 功能联调，维护充电、电量、熄屏休眠及固件升级相关功能。支持船运模式。",
                    "同系列电池曲线适配：SQ905 为 SQ666 的衍生型号，在 SQ666 项目期间完成电池曲线合成与适配，处理电池电压到电量百分比的映射，为该系列产品的电量估算积累适配经验。",
                    "SQ206 衍生型号扩展：开发自定义点阵动画显示功能，制定接收 App 自定义显示数据的应用层协议。在协议与固件设计中考虑后续不同点阵规格、动画播放时长及存储约束，与客户 App 团队明确数据格式和交互规则，减少双方独立开发时的理解偏差与联调返工。"
                ]
            },
            {
                img: "img/company_projects/QB806/original.png",
                crop: "qb806",
                title: "QB806 Segment-Display Smart Counter Firmware",
                titleZh: "QB806 段码屏智能计数设备固件开发",
                desc: "AB202x-based firmware adaptation for a BLE smart counter with a seven-segment display. Work focuses on segment-to-GPIO mapping, numeric and status display, button interaction, BLE communication, and charging and sleep behavior.",
                descZh: "基于 AB202x 平台适配 BLE 段码屏智能计数设备固件，重点负责段码与 GPIO 映射、数字及状态显示、按键交互、BLE 通信，以及充电和休眠行为联调。",
                tags: ["AB202x", "BLE", "Seven-Segment", "GPIO", "Power Management"],
                tagsZh: ["AB202x", "BLE", "段码显示", "GPIO", "电源管理"],
                keyWork: [
                    "Adapted segment-to-GPIO mappings and display scanning for the seven-segment hardware.",
                    "Implemented numeric and limited-character displays for counting, time, battery level, and device status.",
                    "Maintained button event handling and state transitions for counting, settings, and reminders.",
                    "Integrated BLE command handling for app settings, counter interaction, and device status synchronization.",
                    "Debugged charging and low-battery indications, screen-off behavior, and sleep/wake interactions during device integration.",
                    "Added a hardware test mode for production and post-shipment checks, including all-segment illumination, button-triggered vibration, and sensor LED checks to help inspect the display board, motor, and sensor indicators.",
                    "Shipping mode: Configured low-power shutdown, timer and GPIO handling, and wake sources for storage and transport, disabling normal IO-button wake and retaining charging-related wake configuration. Shipping-mode testing across related projects recorded a minimum current of approximately 2 microamps; this is a measured minimum, not a guaranteed value for every model or operating condition."
                ],
                keyWorkZh: [
                    "适配七段显示硬件的段码与 GPIO 映射及扫描显示逻辑。",
                    "实现计数、时间、电量和设备状态的数字及有限字符显示。",
                    "维护按键事件处理，以及计数、设置和提醒等状态间的切换。",
                    "联调 BLE 指令处理，支持 App 设置、计数交互及设备状态同步。",
                    "在整机联调中排查充电、低电提示、熄屏显示和休眠唤醒相关问题。",
                    "增加硬件测试模式，支持灯板全亮、按键触发振动及传感器指示灯检查，方便生产与出厂后检测灯板、马达和感应灯状态。",
                    "船运模式：配置运输与存储场景下的低功耗关机、定时器与 GPIO 处理及唤醒源，禁用普通 IO 按键唤醒并保留充电相关唤醒配置。相关项目船运模式测试中实测最低电流约 2 μA，为测试最低值，不代表所有型号或工况的保证值。"
                ]
            },
            {
                img: "img/personal_projects/ble/2.jpg",
                
                title: "BLE Item Finder and Environmental Monitoring Prototype",
                titleZh: "BLE 资产寻物与环境监测原型",
                desc: "A personal learning project built on nRF52810, combining phone-triggered item finding, LED and buzzer feedback, and temperature, humidity, and VOC index reporting. Background periodic sampling and cached queries separate sensor acquisition from BLE status requests, with functional testing using nRF Connect.",
                descZh: "基于 nRF52810 的个人学习项目，实现手机指令寻物、声光反馈及温湿度与 VOC 指数上报。通过后台周期采样与缓存查询，将传感器采集和 BLE 状态查询分开处理，并使用 nRF Connect 完成功能验证。",
                tags: ["Learning Project", "nRF52810", "BLE", "I2C", "Sensors"],
                tagsZh: ["学习项目", "nRF52810", "BLE", "I2C", "传感器"],
                keyWork: [
                    "Implemented a BLE item-finding prototype workflow covering advertising, connection, idle state, find-alert state, and alert stop behavior.",
                    "Built BLE UART communication on nRF52810 with S112 SoftDevice, using findon, findoff, and s? commands for device control and status query.",
                    "Added nearby item finding feedback with P0.18 LED indication, PWM buzzer alert, and board button stop control.",
                    "Integrated AHT20 over I2C for temperature and humidity monitoring, with env=normal/warning/alarm status reporting.",
                    "Integrated GY-SGP / SGP40 over I2C and added Sensirion VOC Index processing for air quality-related asset environment monitoring.",
                    "Changed sensor reporting to background periodic sampling, so BLE status queries return cached temperature, humidity, gas, and VOC data.",
                    "Verified BLE scanning, connection, notification, command writing, LED control, buzzer behavior, button stop, and sensor status reporting using nRF Connect.",
                    "Documented hardware wiring, flashing steps, SDK setup, debugging notes, sensor bring-up, and reproducible firmware setup."
                ],
                keyWorkZh: [
                    "实现 BLE 寻物原型工作流程，覆盖广播、连接、空闲、查找提醒和提醒停止行为。",
                    "基于 nRF52810 与 S112 SoftDevice 实现 BLE UART 通信，使用 findon、findoff 和 s? 命令完成设备控制与状态查询。",
                    "通过 P0.18 LED 指示、PWM 蜂鸣器提醒和板载按键停止控制，实现近距离寻物反馈。",
                    "通过 I2C 集成 AHT20，实现温度和湿度监测，并支持 env=normal/warning/alarm 状态上报。",
                    "通过 I2C 集成 GY-SGP / SGP40，并加入 Sensirion VOC Index 处理，用于资产环境空气质量相关监测。",
                    "将传感器上报改为后台周期采样，使 BLE 状态查询可以返回缓存的温度、湿度、气体和 VOC 数据。",
                    "使用 nRF Connect 验证 BLE 扫描、连接、通知、命令写入、LED 控制、蜂鸣器行为、按键停止和传感器状态上报。",
                    "整理硬件接线、烧录步骤、SDK 搭建、调试记录、传感器 bring-up 和可复现的固件搭建说明。"
                ]
            }
        ];
        //1.获取所有导航菜单的链接
        const navLinks = document.querySelectorAll('.nav-menu a');
        //2.绑定点击事件
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                //3.移除所有链接的active类名
                navLinks.forEach(nav  => {
                    nav.classList.remove('active')
                });
                //4.给当前点击的链接添加active类名
                this.classList.add('active');
            });
        });


        // 当前索引
        let projectIndex = 0;
        let detailsOpen = false;
        
        // 自动轮播定时器
        let autoInterval;
        const carouselPauseReasons = new Set();

        function getProjectText(project, field) {
            const zhField = `${field}Zh`;
            return !isEnglish && project[zhField] ? project[zhField] : project[field];
        }

        function getCurrentLangText(key) {
            return translations[isEnglish ? 'en' : 'zh'][key];
        }

        function getCurrentProject(type) {
            return projects[projectIndex];
        }

        function renderProjectContent(type, project, detailsOpen) {
            const content = document.querySelector(`#${type}-project-card .project-content`);
            const card = document.getElementById(`${type}-project-card`);
            const carousel = document.querySelector(`#${type}-projects .carousel`);
            const details = getProjectText(project, 'keyWork');

            card.classList.toggle('detail-open', detailsOpen);
            carousel.classList.toggle('detail-open', detailsOpen);

            if (detailsOpen && details && details.length) {
                content.innerHTML = `
                    <button class="project-back-btn" type="button" onclick="closeProjectDetails('${type}')">${getCurrentLangText('backText')}</button>
                    <h3>${getCurrentLangText('keyWorkText')}</h3>
                    <ul class="project-key-work">
                        ${details.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                `;
                return;
            }

            const detailsButton = details && details.length
                ? `<button class="project-more-btn" type="button" onclick="openProjectDetails('${type}')" aria-label="${getCurrentLangText('detailsText')}" title="${getCurrentLangText('detailsText')}">···</button>`
                : '';

            content.innerHTML = `
                <h3 id="${type}-project-title">${getProjectText(project, 'title')}</h3>
                <p id="${type}-project-desc">${getProjectText(project, 'desc')}</p>
                <div class="project-tags" id="${type}-project-tags">
                    ${getProjectText(project, 'tags').map(tag => `<span>${tag}</span>`).join('')}
                </div>
                ${detailsButton}
            `;
        }

        function renderProjectMedia(type, project) {
            const mediaContainer = document.querySelector(`#${type}-project-card .project-image`);
            const mediaId = `${type}-project-img`;
            const altText = getProjectText(project, 'title');
            mediaContainer.classList.toggle('has-video', project.img.endsWith('.mp4'));

            if (project.img.endsWith('.mp4')) {
                mediaContainer.innerHTML = `
                    <video id="${mediaId}" autoplay loop muted playsinline>
                        <source src="${project.img}" type="video/mp4">
                    </video>
                `;
            } else {
                const image = `<img id="${mediaId}" src="${project.img}" alt="${altText}">`;
                mediaContainer.innerHTML = project.crop
                    ? `<div class="project-crop project-crop-${project.crop}">${image}</div>`
                    : image;
            }
        }

        function updateProject() {
            const project = projects[projectIndex];
            renderProjectMedia('all', project);
            renderProjectContent('all', project, detailsOpen);
            updateDots();
        }

        function updateDots() {
            const dotsContainer = document.getElementById('all-dots');
            dotsContainer.innerHTML = '';
            projects.forEach((_, idx) => {
                const dot = document.createElement('span');
                dot.className = 'dot' + (idx === projectIndex ? ' active' : '');
                dot.onclick = () => changeProject('all', idx - projectIndex);
                dotsContainer.appendChild(dot);
            });
        }

        function changeProject(type, direction) {
            detailsOpen = false;
            resumeCarousel('details');
            projectIndex = (projectIndex + direction + projects.length) % projects.length;
            updateProject();
            resetAutoTimer();
        }

        function openProjectDetails() {
            pauseCarousel('details');
            detailsOpen = true;
            updateProject();
        }

        function closeProjectDetails() {
            detailsOpen = false;
            updateProject();
            resumeCarousel('details');
        }

        function pauseCarousel(reason) {
            carouselPauseReasons.add(reason);
        }

        function resumeCarousel(reason) {
            carouselPauseReasons.delete(reason);
            if (carouselPauseReasons.size === 0) {
                resetAutoTimer();
            }
        }

        function advanceActiveProject() {
            if (carouselPauseReasons.size > 0) return;

            projectIndex = (projectIndex + 1) % projects.length;
            updateProject();
        }

        // 重置自动轮播定时器
        function resetAutoTimer() {
            if (autoInterval) clearInterval(autoInterval);
            autoInterval = setInterval(advanceActiveProject, 5000);
        }

        function setupCarouselPause() {
            document.querySelectorAll('.carousel').forEach(carousel => {
                carousel.addEventListener('mouseenter', () => pauseCarousel('hover'));
                carousel.addEventListener('mouseleave', () => resumeCarousel('hover'));
                carousel.addEventListener('pointerdown', () => pauseCarousel('press'));
                carousel.addEventListener('pointerup', () => resumeCarousel('press'));
                carousel.addEventListener('pointercancel', () => resumeCarousel('press'));
                carousel.addEventListener('focusin', () => pauseCarousel('focus'));
                carousel.addEventListener('focusout', () => resumeCarousel('focus'));
            });
        }

        function openImageLightbox(type) {
            const project = getCurrentProject(type);
            if (!project || project.img.endsWith('.mp4')) return;

            const lightbox = document.getElementById('imageLightbox');
            const lightboxImage = document.getElementById('lightboxImage');
            const lightboxCaption = document.getElementById('lightboxCaption');

            lightboxImage.src = project.img;
            lightboxImage.alt = getProjectText(project, 'title');
            lightboxCaption.textContent = getProjectText(project, 'title');
            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
            pauseCarousel('lightbox');
        }

        function closeImageLightbox() {
            const lightbox = document.getElementById('imageLightbox');
            const lightboxImage = document.getElementById('lightboxImage');

            lightbox.classList.remove('open');
            lightbox.setAttribute('aria-hidden', 'true');
            lightboxImage.src = '';
            document.body.style.overflow = '';
            resumeCarousel('lightbox');
        }

        function setupImageLightbox() {
            document.getElementById('all-project-card').querySelector('.project-image').addEventListener('click', () => openImageLightbox('all'));
            document.getElementById('lightboxClose').addEventListener('click', closeImageLightbox);
            document.getElementById('imageLightbox').addEventListener('click', event => {
                if (event.target.id === 'imageLightbox') {
                    closeImageLightbox();
                }
            });
            document.addEventListener('keydown', event => {
                if (event.key === 'Escape' && document.getElementById('imageLightbox').classList.contains('open')) {
                    closeImageLightbox();
                }
            });
        }

        // 初始化
        setupCarouselPause();
        setupImageLightbox();
        updateProject();
        resetAutoTimer();
        
        // 将 changeProject 挂载到 window 对象
        window.changeProject = changeProject;
        window.openProjectDetails = openProjectDetails;
        window.closeProjectDetails = closeProjectDetails;
