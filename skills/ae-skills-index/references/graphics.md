# 转场、风格与频谱 · Transitions & graphics

先区分画面发生了什么：盖满画面再切镜，沿透明边界露出下一层，或把原画本身拆开。若重点是击中后飞出的物体，另查[冲击与轨迹](trails.md)。

## 擦除与换景 · Wipe / reveal

| 画面 → 教程 | 借用的做法 | 示例依赖或主要路线 |
| --- | --- | --- |
| [多条色块依次开合](../../ae-cartoon-transition/SKILL.md) | 羽化圆控制两列翻牌时序，填充去明暗 | JSX · AE |
| [手绘白边星星斜向扫屏](../../ae-cartoon-star-transition/SKILL.md) | 随机定帧的星形精灵遮住剪点 | JSX · Particular |
| [火圈从中心烧开下个镜头](../../ae-cartoon-fire-transition/SKILL.md) | 同一毛边圆错帧相减，分出火边和开孔 | JSX · AE |
| [画面折成纸鸽飞走](../../ae-creative-transition-99/SKILL.md) | 分区折叠后整体出画 | Transformer 扩展 |
| [像素腐蚀、数字跳动、方块飘散](../../ae-pv-tech-transition/SKILL.md) | 同一扫描带控制图案缺口和碎粒出生 | JSX · Form + Particular + Deep Glow |
| [清晰图像长成立体像素柱](../../ae-abstract-growth-transition/SKILL.md) | 马赛克贴图同时驱动颜色与网格起伏 | JSX · Mir 3 |
| [整张图裂成厚砖，镜头从中间穿出](../../ae-block-image-transition/SKILL.md) | 切成分区，保留整图坐标，推开十字通道 | E3D / GLB |
| [指纹推进，纹路变成箱群](../../ae-fingerprint-transition/SKILL.md) | 指纹路径决定模型分布，红印接回地面 | E3D / GLB · 原片用 Stardust 排列 |

## 玻璃与破碎 · Refraction / shatter

| 画面 → 教程 | 借用的做法 | 示例依赖或主要路线 |
| --- | --- | --- |
| [长虹玻璃、竖条折射、局部错位](../../ae-glass-slice-effect/SKILL.md) | 重复条纹控制折射，另做条间错位 | JSX · AE |
| [白缝分割成不规则碎片](../../ae-voronoi-split/SKILL.md) | 多边形切片带投影，错时翻开 | JSX · AE |
| [玻璃从中心径向炸开](../../ae-cartoon-glass-shatter/SKILL.md) | 各片按半径延迟，独立翻面露底 | E3D / GLB |
| [紫粉光只从玻璃裂隙射出](../../ae-glass-crack-glow/SKILL.md) | 用前景碎片遮住发光背板 | E3D / GLB · 原片用 Deep Glow + Shine |
| [玻璃屑沿轮廓向外喷散](../../ae-vfx-glass-spray/SKILL.md) | 透明轮廓发射多组动态碎片精灵 | JSX · Particular |

## 卡通、线条与纹理 · Cel / texture / path

| 画面 → 教程 | 借用的做法 | 示例依赖或主要路线 |
| --- | --- | --- |
| [赛璐璐火苗翻卷、火舌分叉](../../ae-anime-fire/SKILL.md) | 轮廓变形与错帧色边分层 | JSX · AE |
| [立绘像剪纸，白边逐格跳动](../../ae-cartoon-card-character/SKILL.md) | 扩张透明轮廓，毛边随机切换 | JSX · AE |
| [贴纸逐格弹出并铺满背景](../../ae-cartoon-bouncy-bg/SKILL.md) | 网格决定落点，精灵只播放一次回弹 | JSX · Particular |
| [像素眼泪随水滴改变颜色](../../ae-cartoon-tears/SKILL.md) | 方形粒子采样贴图颜色与高光 | JSX · Form |
| [眼里蓄水，泪珠成柱](../../ae-watery-anime-eyes/SKILL.md) | 体积粒子塑形，焦散补亮 | Stardust |
| [柔和的水彩竖条背景](../../ae-watercolor-line-bg/SKILL.md) | 拉长杂色并映色，保留纸边 | JSX · AE |
| [彩墨放射生长，尾部留飞白](../../ae-watercolor-ink-flow/SKILL.md) | 沿轨迹铺静止墨片，按出生时间展开 | JSX · Particular |
| [一串珠子沿弯道转向并增长](../../ae-growing-path-chain/SKILL.md) | 跟随同一路径，延时采样头部位置 | JSX · AE |
| [折线阵列依次下压、回弹、扫亮](../../ae-graphic-op-strokes/SKILL.md) | 同一段位移按行错时，亮带单独推进 | JSX · AE |
| [迷宫像电路一样生长](../../ae-maze-growth-anim/SKILL.md) | 路网做源图，双层扩散分开描边与填充 | AutoFill；原片用 mazeFX 制图 |
| [等距箭头沿迷宫路径转弯](../../ae-line-maze/SKILL.md) | 路径变形保持箭身与弯头连续 | BAO Boa |

## 声音驱动 · Audio spectrum

要跟随声音变化时，用用户提供的音频检查静音段和峰值；先分清示例中的演示动画与真实音频响应。

| 画面 → 教程 | 借用的做法 | 示例依赖 |
| --- | --- | --- |
| [频谱横条切出文字](../../ae-spectrum-type-matte/SKILL.md) | 百叶窗与文字 Alpha 限定频谱 | JSX · AE |
| [跑道两边的频谱墙同步起伏](../../ae-spectrum-sidewalls/SKILL.md) | 共用单侧波形预合成，铺进透视场景 | JSX · AE |
| [黑白频谱围成放射圆环](../../ae-stylized-audio-spectrum/SKILL.md) | 单侧竖条经极坐标卷成环 | JSX · AE |
| [粒子阵列随振幅从中心起波](../../ae-particle-driven-audio/SKILL.md) | 分开驱动分形、分散和粒径 | JSX · Form |
