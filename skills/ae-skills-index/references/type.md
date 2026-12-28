# 文字与标志 · Type & logo

先看字形是否要保持可编辑。逐字运动优先查文字动画器；变轮廓要配对路径；从笔画上掉粒子要保留透明底。随声音显字见[频谱与遮罩](graphics.md)。

## 入场、环绕与残影 · Reveal / orbit / echo

| 画面 → 教程 | 借用的做法 | 示例依赖或主要路线 |
| --- | --- | --- |
| [竖排字从镜前错落飞回](../../ae-per-character-drift/SKILL.md) | 逐字 3D 与随机范围选择器，斜视落版 | JSX · AE |
| [乱码从不同高度掉落后归位](../../ae-random-type-land/SKILL.md) | 同时恢复位置、透明度和字符偏移 | JSX · AE |
| [标题飞离书页，纸上留字影](../../ae-flying-page-type/SKILL.md) | 逐字抬升，平行光投影 | JSX · AE |
| [文字绕人螺旋上升](../../ae-helix-type-orbit/SKILL.md) | 圆形路径排字，前后排分层遮挡 | JSX · AE |
| [层层文字圆环变成字筒、漏斗](../../ae-concentric-ring-type/SKILL.md) | 同轴多圈排布，改相机视角 | JSX · AE |
| [双面字带在空间交错盘绕](../../ae-coiled-text-flow/SKILL.md) | 让粒子带沿灯光路径弯曲 | Stardust |
| [正面是整张海报，侧面变阶梯](../../ae-text-space/SKILL.md) | 同一机位投影贴图，换角度才显出深度 | E3D / GLB |
| [描边文字冲屏并留下透视残影](../../ae-text-trail/SKILL.md) | 先做纵深推进，再用 Echo 取历史帧 | JSX · AE |
| [字符雨向上流动，头亮尾暗](../../ae-character-space/SKILL.md) | 字库随机起播，用辅助粒子或错帧留尾 | JSX · Particular |

## 变字、翻转与消散 · Morph / flip / dissolve

| 画面 → 教程 | 借用的做法 | 示例依赖或主要路线 |
| --- | --- | --- |
| [剪影变文字，字腔逐渐打开](../../ae-silhouette-type-morph/SKILL.md) | 轮廓分件，统一首顶点与方向 | JSX · AE |
| [斜纹笔锋扫字，边缘闪白错色](../../ae-ink-displace-type/SKILL.md) | 分开清晰字身和前沿置换带 | JSX · AE |
| [半边实字、半边发光描边](../../ae-split-glare-title/SKILL.md) | 两张羽化蒙版交接填充与轮廓 | JSX · AE |
| [机械翻板逐行切换两句字幕](../../ae-mechanical-type-wipe/SKILL.md) | 横向分条，用背面换字再归齐 | JSX · AE |
| [整张标题分块翻面](../../ae-flip-title-v3/SKILL.md) | 背面局部预翻，父子层错帧转动 | JSX · AE |
| [字块翻牌并拖出 RGB 轮廓](../../ae-text-flip-anim/SKILL.md) | 卡片擦除配错帧描边 | JSX · AE |
| [水波扫过虚线字阵](../../ae-anime-text-motion/SKILL.md) | 纹理网格配错帧圆环和双层 Alpha | JSX · Form |
| [只碎掉局部笔画](../../ae-local-type-shatter/SKILL.md) | 互补蒙版隔离静态字身与破碎源 | JSX · AE |
| [像素方块斜向聚成文字](../../ae-mc-text-converge/SKILL.md) | 字形控制粒径，羽化带控制分散 | JSX · Form + Deep Glow 2 |
| [雪花堆出竖排文字](../../ae-snow-type-field/SKILL.md) | 水平字面发射，地板粘附保留笔画 | JSX · Particular |
| [字或标志化成沙被风吹走](../../ae-sand-type-dissolve/SKILL.md) | 错帧反向 Alpha 提取消失边界 | JSX · Particular |
| [火线烧出标题，余烬飞散](../../ae-burning-type-embers/SKILL.md) | 燃烧边缘同时供发射器取样 | JSX · Particular |
| [标志后方金色竖列错位散开](../../ae-form-logo-shear/SKILL.md) | 逐列偏移，最后打散点阵 | JSX · Form |

## 连线、悬挂与碰撞 · Rigging / physics

| 画面 → 教程 | 借用的做法 | 主要路线 |
| --- | --- | --- |
| [木偶吊线跟着字移动](../../ae-text-string-connect/SKILL.md) | 对齐线端和字层挂点 | Plexus；另有原生路径方案 |
| [歌词拆字重排，变形带出连线](../../ae-lyric-morph-motion/SKILL.md) | 拆分字符并配对两版位置 | TextExploder + Super Morphings |
| [问号、字母掉落堆积](../../ae-cartoon-letter-drop/SKILL.md) | 线发射与二维碰撞 | PhysicDesk |
| [绳子吊字，落下后回弹](../../ae-cartoon-rope-text/SKILL.md) | 固定挂点，约束摆幅 | PhysicDesk |
| [笔画像发条拧起再坍塌](../../ae-creative-text-anim/SKILL.md) | 先弯曲生长，再交给刚体 | Newton 4 |
| [立体字撞落，表面像油画](../../ae-stylized-text-collision/SKILL.md) | 三维碰撞与笔触分开处理 | Physic3D + Video Gogh；核对 AE 版本 |
