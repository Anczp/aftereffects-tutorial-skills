# 无需鼠标的 49 个示例 / 49 scriptable examples

[中文首页](README.md) · [English](README.en.md)

先看三帧图，选一个接近目标的例子，再阅读参数和图层说明。在测试工程执行单个 `build.jsx`，查看新增主合成。也可以用自己的接口按说明搭建。音频类示例默认静音；使用自己的音频时，按各技能说明准备 `INPUT_AUDIO`。

Each row links to a guide, a script and real frames captured in After Effects 24.6.2. Dependencies describe the sample build, not every optional step in the source tutorial. Use a scratch project. The sample adds compositions; it does not edit an existing shot.

## AE 自带功能 / Built-in effects (24)

| 效果 / Guide | 示例依赖 / Required | 代码 / Script | 实测帧 / Frames (s) |
| --- | --- | --- | --- |
| [AE 动漫火焰制作（纯程序化赛璐璐风格）](skills/ae-anime-fire/SKILL.md) | AE | [JSX](skills/ae-anime-fire/scripts/build.jsx) | [0.40 / 2.04 / 3.28](skills/ae-anime-fire/images/native-preview.jpg) |
| [AE 原生黑白闪冲击帧与横向拉丝笔触（ae-bw-impact-flash）](skills/ae-bw-impact-flash/SKILL.md) | AE | [JSX](skills/ae-bw-impact-flash/scripts/build.jsx) | [1.96 / 2.00 / 2.12](skills/ae-bw-impact-flash/images/native-preview.jpg) |
| [双面卡阵翻转](skills/ae-card-atlas-flip/SKILL.md) | AE | [JSX](skills/ae-card-atlas-flip/scripts/build.jsx) | [0.20 / 2.40 / 4.60](skills/ae-card-atlas-flip/images/native-preview.jpg) |
| [AE 制作卡通卡片人物白边抽帧背板（ae-cartoon-card-character）](skills/ae-cartoon-card-character/SKILL.md) | AE | [JSX](skills/ae-cartoon-card-character/scripts/build.jsx) | [0.96 / 1.00 / 1.16](skills/ae-cartoon-card-character/images/native-preview.jpg) |
| [AE 卡通燃烧转场（扩张圆 + 错帧白环 + 跳动火星火圈）](skills/ae-cartoon-fire-transition/SKILL.md) | AE | [JSX](skills/ae-cartoon-fire-transition/scripts/build.jsx) | [0.60 / 1.60 / 3.40](skills/ae-cartoon-fire-transition/images/native-preview.jpg) |
| [AE 卡通渐进式多条转场 / Cartoon Multi-Bar Wipe Transition](skills/ae-cartoon-transition/SKILL.md) | AE | [JSX](skills/ae-cartoon-transition/scripts/build.jsx) | [1.28 / 2.48 / 3.52](skills/ae-cartoon-transition/images/native-preview.jpg) |
| [光标扫过卡阵](skills/ae-cursor-card-magnify/SKILL.md) | AE | [JSX](skills/ae-cursor-card-magnify/scripts/build.jsx) | [0.80 / 2.44 / 4.96](skills/ae-cursor-card-magnify/images/native-preview.jpg) |
| [AE 制作胶卷环绕（Film Strip Orbit）](skills/ae-film-strip-orbit/SKILL.md) | AE | [JSX](skills/ae-film-strip-orbit/scripts/build.jsx) | [0.00 / 2.40 / 4.96](skills/ae-film-strip-orbit/images/native-preview.jpg) |
| [流浪地球3 翻转动画 3.0（AE 双面分块自定义翻转）](skills/ae-flip-title-v3/SKILL.md) | AE | [JSX](skills/ae-flip-title-v3/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-flip-title-v3/images/script-preview.jpg) |
| [AE 玻璃切片效果（长虹玻璃折射 + 动态错位抖动墙）](skills/ae-glass-slice-effect/SKILL.md) | AE | [JSX](skills/ae-glass-slice-effect/scripts/build.jsx) | [0.40 / 2.40 / 4.40](skills/ae-glass-slice-effect/images/native-preview.jpg) |
| [斜纹碎光显字](skills/ae-ink-displace-type/SKILL.md) | AE | [JSX](skills/ae-ink-displace-type/scripts/build.jsx) | [1.20 / 2.00 / 4.00](skills/ae-ink-displace-type/images/native-preview.jpg) |
| [竖排文字逐字飘入](skills/ae-per-character-drift/SKILL.md) | AE | [JSX](skills/ae-per-character-drift/scripts/build.jsx) | [0.32 / 1.76 / 4.00](skills/ae-per-character-drift/images/native-preview.jpg) |
| [七彩剪影背光](skills/ae-prismatic-rays/SKILL.md) | AE | [JSX](skills/ae-prismatic-rays/scripts/build.jsx) | [0.00 / 2.52 / 4.40](skills/ae-prismatic-rays/images/native-preview.jpg) |
| [AE 电波扩散特效（无线电波 + 水平折痕 + Alpha 渐变层次）](skills/ae-radio-wave-expand/SKILL.md) | AE | [JSX](skills/ae-radio-wave-expand/scripts/build.jsx) | [0.64 / 2.24 / 4.64](skills/ae-radio-wave-expand/images/native-preview.jpg) |
| [剪影变字](skills/ae-silhouette-type-morph/SKILL.md) | AE | [JSX](skills/ae-silhouette-type-morph/scripts/build.jsx) | [0.30 / 2.40 / 4.20](skills/ae-silhouette-type-morph/images/native-preview.jpg) |
| [透视跑道与双侧频谱墙](skills/ae-spectrum-sidewalls/SKILL.md) | AE | [JSX](skills/ae-spectrum-sidewalls/scripts/build.jsx) | [0.30 / 2.50 / 4.70](skills/ae-spectrum-sidewalls/images/native-preview.jpg) |
| [频谱横条字](skills/ae-spectrum-type-matte/SKILL.md) | AE | [JSX](skills/ae-spectrum-type-matte/scripts/build.jsx) | [0.52 / 2.52 / 4.52](skills/ae-spectrum-type-matte/images/native-preview.jpg) |
| [AE 螺旋胶卷破碎制作（纯原生方案）](skills/ae-spiral-film-shatter/SKILL.md) | AE | [JSX](skills/ae-spiral-film-shatter/scripts/build.jsx) | [1.00 / 2.40 / 4.00](skills/ae-spiral-film-shatter/images/native-preview.jpg) |
| [半字炫光片头](skills/ae-split-glare-title/SKILL.md) | AE | [JSX](skills/ae-split-glare-title/scripts/build.jsx) | [0.00 / 2.40 / 4.96](skills/ae-split-glare-title/images/native-preview.jpg) |
| [AE 风格化环形音频频谱（Stylized Radial Audio Spectrum）](skills/ae-stylized-audio-spectrum/SKILL.md) | AE | [JSX](skills/ae-stylized-audio-spectrum/scripts/build.jsx) | [0.00 / 1.00 / 2.00](skills/ae-stylized-audio-spectrum/images/native-preview.jpg) |
| [AE 文字卡片翻转与 RGB 描边拖尾动画](skills/ae-text-flip-anim/SKILL.md) | AE | [JSX](skills/ae-text-flip-anim/scripts/build.jsx) | [0.40 / 2.20 / 4.80](skills/ae-text-flip-anim/images/native-preview.jpg) |
| [AE 3D 文字拖尾（纯原生零插件） / 3D Perspective Text Trail](skills/ae-text-trail/SKILL.md) | AE | [JSX](skills/ae-text-trail/scripts/build.jsx) | [0.00 / 2.72 / 4.00](skills/ae-text-trail/images/native-preview.jpg) |
| [白缝碎片转场](skills/ae-voronoi-split/SKILL.md) | AE | [JSX](skills/ae-voronoi-split/scripts/build.jsx) | [0.80 / 2.00 / 4.60](skills/ae-voronoi-split/images/native-preview.jpg) |
| [AE 制作流动水彩线条背景](skills/ae-watercolor-line-bg/SKILL.md) | AE | [JSX](skills/ae-watercolor-line-bg/scripts/build.jsx) | [0.00 / 2.00 / 4.80](skills/ae-watercolor-line-bg/images/native-preview.jpg) |

## 需安装插件 / Plug-ins required (25)

| 效果 / Guide | 示例依赖 / Required | 代码 / Script | 实测帧 / Frames (s) |
| --- | --- | --- | --- |
| [抽象生长转场：从清晰画面长出像素柱阵](skills/ae-abstract-growth-transition/SKILL.md) | Mir 3 | [JSX](skills/ae-abstract-growth-transition/scripts/build.jsx) | [0.00 / 1.00 / 4.60](skills/ae-abstract-growth-transition/images/script-preview.jpg) |
| [AE 动漫彩条运动与立体扭转飘带（Anime Color Ribbons）](skills/ae-anime-color-ribbons/SKILL.md) | Trapcode Particular | [JSX](skills/ae-anime-color-ribbons/scripts/build.jsx) | [0.60 / 2.40 / 4.60](skills/ae-anime-color-ribbons/images/script-preview.jpg) |
| [AE 动漫 OP 光线三镜头（Anime OP Light Rays）](skills/ae-anime-op-light-rays/SKILL.md) | Trapcode Particular, Form | [JSX](skills/ae-anime-op-light-rays/scripts/build.jsx) | [1.00 / 2.40 / 4.60](skills/ae-anime-op-light-rays/images/script-preview.jpg) |
| [动漫文字阵列水波扩散动效 · Anime Grid Text Motion](skills/ae-anime-text-motion/SKILL.md) | Form | [JSX](skills/ae-anime-text-motion/scripts/build.jsx) | [0.60 / 2.00 / 4.60](skills/ae-anime-text-motion/images/script-preview.jpg) |
| [AE 黑球效果（星盘黑洞 / 红白条纹吸积环）](skills/ae-black-sphere-effect/SKILL.md) | Trapcode Particular | [JSX](skills/ae-black-sphere-effect/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-black-sphere-effect/images/script-preview.jpg) |
| [卡通 Q 弹网格背景 · Bouncy Sprite Grid](skills/ae-cartoon-bouncy-bg/SKILL.md) | Trapcode Particular | [JSX](skills/ae-cartoon-bouncy-bg/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-cartoon-bouncy-bg/images/script-preview.jpg) |
| [AE 卡通线条（强透视双眼圆环隧道） / Cartoon Perspective Tunnel Lines](skills/ae-cartoon-lines/SKILL.md) | Echospace | [JSX](skills/ae-cartoon-lines/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-cartoon-lines/images/script-preview.jpg) |
| [手绘白边星星转场 · Cartoon Star Transition](skills/ae-cartoon-star-transition/SKILL.md) | Trapcode Particular | [JSX](skills/ae-cartoon-star-transition/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-cartoon-star-transition/images/script-preview.jpg) |
| [卡通像素眼泪 · Pixel Tear](skills/ae-cartoon-tears/SKILL.md) | Form | [JSX](skills/ae-cartoon-tears/scripts/build.jsx) | [0.40 / 2.40 / 4.60](skills/ae-cartoon-tears/images/script-preview.jpg) |
| [AE 字符空间：头亮尾暗的上升字流](skills/ae-character-space/SKILL.md) | Trapcode Particular | [JSX](skills/ae-character-space/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-character-space/images/script-preview.jpg) |
| [AE 花海动画：风中错相摇曳的花丛](skills/ae-flower-sea-anim/SKILL.md) | Form | [JSX](skills/ae-flower-sea-anim/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-flower-sea-anim/images/script-preview.jpg) |
| [AE 飞舞门票：沿曲线穿行的票券群](skills/ae-flying-tickets-anim/SKILL.md) | Trapcode Particular | [JSX](skills/ae-flying-tickets-anim/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-flying-tickets-anim/images/script-preview.jpg) |
| [AE 流光速度线与冲击波隧道制作](skills/ae-glowing-speed-lines/SKILL.md) | Trapcode Particular | [JSX](skills/ae-glowing-speed-lines/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-glowing-speed-lines/images/script-preview.jpg) |
| [AE 绚丽圣诞树粒子](skills/ae-glowing-xmas-tree-particles/SKILL.md) | Trapcode Particular | [JSX](skills/ae-glowing-xmas-tree-particles/scripts/build.jsx) | [0.80 / 2.40 / 4.60](skills/ae-glowing-xmas-tree-particles/images/script-preview.jpg) |
| [AE 爱心粒子爆炸（圆盘爆开 → 先快后慢 → 延迟湍流飘散）](skills/ae-heart-particle-burst/SKILL.md) | Trapcode Particular, Deep Glow 2 | [JSX](skills/ae-heart-particle-burst/scripts/build.jsx) | [0.32 / 1.20 / 4.00](skills/ae-heart-particle-burst/images/script-preview.jpg) |
| [方块风卡通立体地图：分开控制地表颜色和海拔](skills/ae-mc-cartoon-map/SKILL.md) | Mir 3 | [JSX](skills/ae-mc-cartoon-map/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-mc-cartoon-map/images/script-preview.jpg) |
| [AE 制作 MC 风格像素文字汇聚（Trapcode Form）](skills/ae-mc-text-converge/SKILL.md) | Form, Deep Glow 2 | [JSX](skills/ae-mc-text-converge/scripts/build.jsx) | [0.40 / 2.40 / 4.60](skills/ae-mc-text-converge/images/script-preview.jpg) |
| [音频驱动粒子波浪 · Audio Reactive Particles](skills/ae-particle-driven-audio/SKILL.md) | Form | [JSX](skills/ae-particle-driven-audio/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-particle-driven-audio/images/script-preview.jpg) |
| [粒子水盘与环形丝瀑（Particle Waterfall）](skills/ae-particle-waterfall/SKILL.md) | Trapcode Particular | [JSX](skills/ae-particle-waterfall/scripts/build.jsx) | [0.80 / 2.00 / 4.40](skills/ae-particle-waterfall/images/script-preview.jpg) |
| [AE 粒子圣诞树与点阵涟漪](skills/ae-particle-xmas-tree/SKILL.md) | Trapcode Particular, Form | [JSX](skills/ae-particle-xmas-tree/scripts/build.jsx) | [0.60 / 2.40 / 4.60](skills/ae-particle-xmas-tree/images/script-preview.jpg) |
| [AE 制作乒乓球火焰光晕与粒子拖尾特效](skills/ae-pingpong-effect/SKILL.md) | Trapcode Particular, Optical Flares | [JSX](skills/ae-pingpong-effect/scripts/build.jsx) | [0.40 / 2.00 / 4.60](skills/ae-pingpong-effect/images/script-preview.jpg) |
| [赛博像素消散转场（Digital Dissolve）](skills/ae-pv-tech-transition/SKILL.md) | Form, Trapcode Particular, Deep Glow | [JSX](skills/ae-pv-tech-transition/scripts/build.jsx) | [0.60 / 2.20 / 4.40](skills/ae-pv-tech-transition/images/script-preview.jpg) |
| [绚丽丝光穿梭背景（AE Silky Light Ribbon）](skills/ae-silky-light-ribbon/SKILL.md) | Starglow, Deep Glow 2, Trapcode Particular, 3D Stroke | [JSX](skills/ae-silky-light-ribbon/scripts/build.jsx) | [1.80 / 2.40 / 4.60](skills/ae-silky-light-ribbon/images/script-preview.jpg) |
| [水彩墨条流动（Watercolor Ink Flow）](skills/ae-watercolor-ink-flow/SKILL.md) | Trapcode Particular | [JSX](skills/ae-watercolor-ink-flow/scripts/build.jsx) | [0.80 / 2.40 / 4.20](skills/ae-watercolor-ink-flow/images/script-preview.jpg) |
| [AE 制作武器粒子流光](skills/ae-weapon-particle-glow/SKILL.md) | Trapcode Particular | [JSX](skills/ae-weapon-particle-glow/scripts/build.jsx) | [0.40 / 2.44 / 4.32](skills/ae-weapon-particle-glow/images/script-preview.jpg) |
