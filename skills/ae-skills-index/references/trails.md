# 冲击与轨迹 · Impact & trails

先找事件发生的帧和位置。沿途留下的光点要保留出生位置，追着路径跑的图案则要改变已有粒子的位置。整层历史残影另查[文字与标志](type.md)中的 Echo。

## 命中与爆开 · Hit / shockwave / burst

| 画面 → 教程 | 借用的做法 | 示例依赖或主要路线 |
| --- | --- | --- |
| [命中瞬间黑白闪、横向拉丝](../../ae-bw-impact-flash/SKILL.md) | 分离灰阶和硬阈值块，条纹控制水平置换 | JSX · AE |
| [从接触点扩散出同心冲击环](../../ae-radio-wave-expand/SKILL.md) | 连续主波叠断续副波，按波龄着色 | JSX · AE |
| [弧形斩扫过，目标逐个闪红消失](../../ae-arc-hit-dissolve/SKILL.md) | 用径向擦除的前沿触发命中 | JSX · Particular |
| [金环爆开，圈内图形闪红清场](../../ae-blast-vanish-ring/SKILL.md) | 两张互补 Alpha 分配出生和消隐 | JSX · Particular |
| [球落地弹起，碎屑向外溅](../../ae-particle-bounce-splash/SKILL.md) | 围绕接触帧短发射，地板负责反弹 | JSX · Particular |
| [两束光被墙截住，接触面亮环](../../ae-particle-beam-contact/SKILL.md) | 定向发射与碰撞面分开控制 | JSX · Particular |
| [爱心爆成圆环再慢慢飘散](../../ae-heart-particle-burst/SKILL.md) | 圆盘方向、空气阻力和延迟湍流 | JSX · Particular + Deep Glow 2 |
| [烟花升空、爆开、同色星轨](../../ae-infinite-fireworks/SKILL.md) | 父子发射；不支持多系统时按事件分层 | Particular；核对多系统能力 |

## 跟随、留痕与前后遮挡 · Trail / path / occlusion

| 画面 → 教程 | 借用的做法 | 示例依赖或主要路线 |
| --- | --- | --- |
| [刀光、车尾灯拖出暖金亮痕](../../ae-weapon-particle-glow/SKILL.md) | 光尘和长条共用运动轨迹，独立调寿命 | JSX · Particular |
| [球体带火尾和跟随光晕](../../ae-pingpong-effect/SKILL.md) | 按时间戳同步球心与光源，出画停发 | JSX · Particular + Optical Flares |
| [霓虹光带沿弧线延伸，符号追逐](../../ae-light-streak-wind/SKILL.md) | 静止精灵留线，另一层沿运动路径飞行 | JSX · Particular |
| [两支光笔绕行划出透明弧线](../../ae-orbit-contact-sparks/SKILL.md) | 留下圆头笔迹，用反向 Alpha 擦除 | JSX · Particular |
| [金线带起星点和翻飞书页](../../ae-glowing-light-lines/SKILL.md) | 点光铺线，透明单页循环作精灵 | E3D / GLB · Particular |
| [冰蓝细丝上下交错穿行](../../ae-silky-light-ribbon/SKILL.md) | 静止盒子分布，自出生起播放窄条动画 | JSX · Starglow + Deep Glow 2 + Particular + 3D Stroke |
| [纸鹤飞过，沿途留下不同姿态](../../ae-time-freeze-trail/SKILL.md) | 在粒子出生时冻结单体动画的当前姿势 | E3D / GLB · Particular |
| [丝带绕人，经过袖口时前遮后藏](../../ae-e3d-particle-interaction/SKILL.md) | 同机位 Z-Buffer 控制逐像素遮挡，轮廓 Alpha 不提供深度 | E3D / GLB · Particular |
| [五色飘带沿弧线收腰翻面](../../ae-anime-color-ribbons/SKILL.md) | 关面向相机，沿轨迹改变粒子朝向 | JSX · Particular |
| [多股彩绳拧成绞线](../../ae-rope-coil-particles/SKILL.md) | 多个偏轴发射点共用前进轨迹 | JSX · Particular |
| [蒙版周围的粒子随流场弯曲](../../ae-particle-flow/SKILL.md) | 开放路径生成矢量场 | Fluxion |
| [能量丝带贴着角色流动](../../ae-energy-flow/SKILL.md) | 路径变形驱动片状模型 | Stardust + Deep Glow |
| [翅膀分裂，拖尾渐散](../../ae-split-animation/SKILL.md) | 分开发射轮廓和运动尾迹 | Stardust |
| [剑流沿螺旋汇聚成束](../../ae-sword-stream-converge/SKILL.md) | 让模型粒子跟随收束路径 | Stardust |
| [一圈飞剑绕人公转](../../ae-magic-sword-circle/SKILL.md) | 同轴环阵按前后分层，保留单剑朝向 | E3D / GLB |

## 背光、能量与涡流 · Rays / energy / vortex

| 画面 → 教程 | 借用的做法 | 示例依赖 |
| --- | --- | --- |
| [剪影背后迸发七彩射线](../../ae-prismatic-rays/SKILL.md) | 先铺放射光，再还原主体 | JSX · AE |
| [冲屏蓝光、粒子星云球、方点光柱](../../ae-anime-op-light-rays/SKILL.md) | 选用辅助拖尾、分形球壳或方点柱 | JSX · Particular + Form |
| [速度线刺向镜头，波环排成隧道](../../ae-glowing-speed-lines/SKILL.md) | 从透明圆环发射，沿途留线 | JSX · Particular |
| [光核撑开一束竖直细丝](../../ae-form-energy-surge/SKILL.md) | 球形场局部推开线束 | JSX · Form |
| [黑球外有红白条纹吸积环](../../ae-black-sphere-effect/SKILL.md) | 涡流管塑盘，反转遮罩挖空 | JSX · Particular |
| [碎片螺旋吸入黑洞，白弧穿心](../../ae-domain-suction/SKILL.md) | 厚盘与正交薄环分开变形 | JSX · Particular |
