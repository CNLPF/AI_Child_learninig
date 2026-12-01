# 流光果园（手势切片竞技场）

本地启动：`npm install`，然后 `npm run dev -- --host 127.0.0.1 --port 5183 --strictPort`。
入口：http://127.0.0.1:5183/fruit.html

选择「经典护盾」或「60 秒街机」，再选择手势、鼠标或触屏模式，点击「开始游戏」。开启摄像头后，手掌朝向镜头，伸直食指，试挥一次即可完成校准并开始游戏。弯曲食指或握拳收刀。
坐姿下将手保持在画面中间区域，指尖通过收窄后的 `GESTURE_REGION` 映射到游戏区域，左右移动幅度约为完整画面的 48%。右下角可以显示摄像头骨架预览和手势控制区。
鼠标/触屏模式按住划动；键盘方向键移动、空格切割。停止摄像头或切换到鼠标会释放摄像头。视频仅在本机处理。
游戏中可随时切换手势和鼠标 / 触屏。摄像头设备选择与刷新位于首页或暂停菜单的「设置」，选择手势后从摄像头准备窗口授权。

水果被切开后会按刀锋角度分裂成两半，并产生果汁粒子、切面高光、文字反馈、短顿帧和轻度屏幕震动。
经典护盾模式命中炸弹扣 1 个护盾，3 个护盾耗尽后结算。街机模式普通水果 10 分，炸弹扣 30 分且最低为 0，倒计时结束后结算。两种玩法分别保存本机最高分。街机模式中，单刀切中第 3 个及后续水果各加 5 分，还有暴击、40 分金果与持续 5 秒的冰冻果。
声音由 Web Audio 实时合成，切割音带随机音高与滤波变化，炸弹使用低频冲击和噪声爆炸，不依赖外部音频文件。
声音和动效可在游戏内分别关闭。关闭动效会减少粒子，并关闭震动和顿帧。点击「暂停」或按 Esc 暂停，切换标签页会自动暂停，暂停期间不会累计游戏时间。

连续切割获得流光能量。满能量进入 7 秒双倍计分，游戏仅在流光启用时显示进度；炸弹会清空能量。手机打开后默认选中触屏模式，可在开始前切换。

GitHub Pages 由仓库根目录的 `.github/workflows/deploy-slice-arena.yml` 构建并发布本目录的 `dist`。
部署地址为 `https://cnlpf.github.io/AI_Child_learninig/fruit.html`。

美术采用低饱和蓝灰、暖白和琥珀色。开始页和游戏使用无风景的蓝灰底色。游戏画布以 16:9 在视口内缩放。计分和暂停位于画布顶部，手势预览位于右下角，其他控制移入暂停菜单和设置。六种完整水果采用内置 ImageGen 生成的透明材质图，统一柔和左上光，随后裁切并压缩为 WebP。素材位于 src/fruit/assets/fruits，合计约 135 KB。sprites.ts 缓存完整水果图片，加载失败时回退到 Canvas 造型。切开后使用相同表皮和 Canvas 绘制的果肉截面，刀光随速度变化并迅速淡出。

fruit.html / src/fruit/main.ts / style.css 是独立入口与界面；audio.ts 是程序化音效；rules.ts 是线段和圆碰撞判定。
鼠标、触屏和键盘的切割门槛为 90 CSS 像素/秒。手势门槛按画布宽度调整，最小为 125 CSS 像素/秒。间隔达到 120 毫秒或手势出现明显跳点时会断开轨迹。碰撞宽容度为水果半径 + 8，指尖弯曲阈值为 0.55。
`?bot=1` 使用合成手势通过真实手势引擎试玩。`window.__fruit` 暴露 hands、score、lives、fruits、slice、begin、spawnBomb 测试钩子。

基线保存在本地分支 `codex/fruit-storm-baseline`（`4273fc1`）。本轮复用 Canvas 2D、MediaPipe 1.1.0 与 Vite 8.3.4。上一版 Edge 生产预览验证了鼠标挥切、模拟触屏拖动、三果连切、炸弹规则和五局加速结算。软件视频流用于验证 MediaPipe 初始化、校准状态、权限拒绝、断开回退和轨道释放。合成手势试玩在 Edge 无头模式、1280×820、DPR 1 下测得帧间隔 p50 约 16.7 ms、p95 约 16.9 ms。本轮 Phase 1 的运行截图和验证记录见工作区的 output/playwright/sunset-pack-phase1。真实摄像头、实际手机浏览器和线上托管路径需单独实测。
依赖与手势引擎来自 abouchedidxcode/open-source-hands（MIT）与 @mediapipe/tasks-vision（Apache-2.0），保留原仓库许可证。
游戏反馈规则参考 `gamedev-skills/awesome-gamedev-agent-skills` 的 `game-feel`、`audio-design` 与 `performance-optimization` 技能。

## 水果素材生成

使用内置 ImageGen 生成整果素材。生成提示见下方。

> Transparent game sprite sheet for a premium casual 3D fruit slicing arcade. Exactly six separate whole fruit objects, in a very regular 3-column by 2-row grid on a landscape canvas: top row from left to right one striped watermelon with short stem, one orange with small leaf, one red ripe strawberry with green calyx; bottom row left to right one whole brown fuzzy kiwi fruit, one red apple with stem and leaf, one mango with golden yellow skin and red blush. Each fruit centered in its own equally sized grid cell with generous empty transparent padding on all sides; all six fruits entirely visible and isolated, never touching or overlapping. Consistent upper-left soft studio lighting, dimensional rounded shapes, natural colors and material texture, premium semi-realistic stylized 3D game art, restrained highlights, matte skin, clean silhouettes, no plastic sheen. Camera at 15 degrees above center. Transparent background and no floor, no cast shadows outside each fruit, no cut fruits or slices, no words, no lines, no other objects.
