---
name: ae-glowing-xmas-tree-particles
description: "螺旋金丝圣诞树 | Trapcode Particular · Glowing Christmas Tree。3D 父子灯光收尖，条纹、金斑与雪花分层，Optical Flares 可选。"
tags: ["after-effects", "trapcode-particular", "streaklet", "sprite", "light-emitter", "金丝圣诞树", "雪花"]
---

# AE 绚丽圣诞树粒子

## 快速复现
![AE 实测：金线沿锥面盘绕上升并点亮顶星](images/script-preview.jpg)

**[需插件: Trapcode Particular] [可选: Video Copilot Optical Flares]**

- 输入：一个 3D 空对象、一盏偏轴点光、一张有 Alpha 的雪花。先做灯光轨迹，再从下往上叠暗底、金丝、大小光斑、雪花、顶端星芒。空对象升高、绕 Y 转近三圈、同步缩小；灯光保持局部 X 偏移，切勿对灯光再做一次上升动画。
- 每个 Particular 都跟同一盏灯。发射器选 Light(s) 时按当前 Light Naming 核对前缀；也可用 Point 的三维位置读取灯光世界坐标。主体速度与继承运动归零，光点略漂移。登顶前一帧维持发射量，到顶归零；生命要覆盖所需的展示窗口。雪花在预合成内提取后才给纹理槽采样。
- [可选 JSX 示例](scripts/build.jsx) 在已打开工程中新建 960×540 / 25 fps / 5 秒示例，自绘黑底雪花并提取。调 `radius`、`turns`、`rise`（默认 193 px、3 圈、4 秒）。五个独立 Particular 点发射器读 `Emitter.toWorld`：三束偏移细粒子替代 Streaklet 菜单，两个实例做大小金斑。雪花实例按出生时间采样灯光投影，顶端持续跟踪并用原生 Glow 增亮，不调用 Sprite 或光晕预设面板。下文给出原教程的不同做法。
- 示例验收：**0.8 s** 底圈分出细金丝；**2.4 s** 腰部收窄，雪花离开轨迹；**4.6 s** 星芒停在树尖，底圈仍在。若只见中心亮团，先查灯光父级、局部偏移、位置表达式和继承速度；若雪花有黑框，单看提取合成的 Alpha。

源教程：**AE胡老师**《【AE教程】AE制作绚丽圣诞树粒子》（`BV17fUjzmEuG`）。本技能基于逐帧中文 OCR 与局部像素采样核验编写，严格区分视频录屏帧率与 AE 工程合成帧率。

![成片效果与五层结构总览](images/01_overview_hero.jpg)

## 核心工程规格（像素核验）

| 项目 | 核验值 | 说明 |
| --- | --- | --- |
| 视频录屏规格 | `1920×1080`，`30.00 fps`，`535.97 s` | 仅代表源视频封装参数，非 AE 工程帧率 |
| AE 合成（`合成 1`） | `1920×1080`，像素比 `1.00`，**`25.00 fps`** | 实证取自项目面板（切勿误设为 30 fps） |
| 合成时长 | `0:00:15:00`（15 秒） | 原例生命 `6 s`，若要从起点留满 15 秒需增加生命值 |
| 第三方插件 | 主体用 Trapcode Particular | 原片的 Optical Flares 仅做顶端光晕，可省略 |
| 内置原生效果 | 抠像 → 提取（`ADBE Extract`） | 用于去除雪花素材背景底色 |

## 像素采样真实配色（RGB / HEX）

| 视觉角色 | HEX | RGB | 采样位置与用途 |
| --- | --- | --- | --- |
| 深暖黑背景 | `#0C0805` | `(12, 8, 5)` | 成片暗部底色 |
| 暗金光斑阴影 | `#A36E20` | `(163, 110, 32)` | L2 / L3 散开光斑边缘暗调 |
| 金斑中调 | `#C98F23` | `(201, 143, 35)` | 大光斑主色，避免抢主金丝焦点 |
| 主体金丝中调 | `#ECD050` | `(236, 208, 80)` | L1 Streaklet 螺旋丝带主色 |
| 雪花高光 | `#EDD764` | `(237, 215, 100)` | L4 雪花 Sprite 精灵暖金着色 |
| 核心白金高光 | `#FFFEEE` | `(255, 254, 238)` | 树顶星芒与线条交叠过曝中心 |

## 制作流程（五层叠加架构）

### 步骤 1：搭建 3D 空对象与灯光螺旋锥轨迹

![合成参数与空对象螺旋轨迹原理](images/02_comp_and_null_spiral.jpg)

1. 新建合成 `合成 1`：`1920×1080`，`25.00 fps`，时长 `0:00:15:00`。
2. 新建 **空对象**（`空 1`，开启 3D 开关），再新建 **点光源/灯光** 并重命名为 **`发射器`**。
3. 复制 `空 1` 位置 `(960.0, 540.0, 0.0)` 粘贴给 `发射器`，随后在 X 轴拉开半径偏移（教程实测相对偏移约 `+503.8 px`），再将 `发射器` 的父级链接到 `空 1`。
4. 为 `空 1` 的 **位置（Y 轴）**、**Y 轴旋转** 与 **缩放** 添加关键帧，形成自下而上收尖的 3D 圆锥螺旋：
   - 起点：位置 `(960.0, 540.0, 0.0)`，缩放 `100%`，Y 旋转 `0x + 0.0°`。
   - 中段过渡（约 1/2 处）：缩放收至约 `55.8%`，Y 旋转约 `1x + 119.3°`。
   - 末段收尖：Y 坐标上移（`< 540`），缩放收至约 **`4.6%`**，Y 旋转约 **`2x + 339.8°`**（接近 3 整圈）。

> **原理提示**：只有同时改变「高度（Y 位移）+ 半径（缩放）+ 角度（Y 旋转）」，父子级绑定的灯光才会走出干净的 3D 圣诞树锥形螺旋轨迹。

### 步骤 2：第 1 层 — 主体金色流光条纹（Streaklet）

![第1层主体金色条纹参数核验](images/03_layer1_streaklet.jpg)

1. 新建纯色层（示例命名 `par`），添加 **Trapcode Particular**。
2. 发射器（Emitter）：
   - **Emitter Type（发射器类型）**：`Light(s)`（灯光），命名前缀与 `发射器` 一致才会跟随。
   - **Velocity / Velocity from Motion / Emitter Size Z**：归 **`0`**，使粒子留在路径上。Velocity Distribution 保留合法默认值即可，部分版本下限为 `0.01`。
   - **Particles/sec（粒子/秒）**：初调 `950` → 过渡 `580` → 终调加密至 **`1590`**，防止螺旋线条出现断层。
3. 粒子（Particle）：
   - **Life [sec]（生命[秒]）**：**`6`**（Life Random `0%`）。
   - **Particle Type（粒子类型）**：**`Streaklet`（条纹）**。
   - **Streak Feather（条纹羽化）**：**`50.0`**。
   - **Streak Count（条纹数）**：初设 `7` → 终调 **`10`**。
   - **Streak Size（条纹大小）**：图 03 左下可见 `14`，与上方粒子大小 `71` 分开；条纹数和宽度按实际间距调。
   - **Size（大小）**：初设 `38.0` → 终调 **`71.0`**。
   - **Opacity（不透明度）**：`100.0`，Color 调整为暖金色（参考 `#ECD050`）。
   - 叠加方式：使用相加/叠加混合模式增强光线穿透感。

### 步骤 3：第 2 / 3 层 — 大小金色光斑粒子层次

![第2/3层大小金色光斑对比](images/04_layer2_3_bokeh_dots.jpg)

1. **第 2 层（大光斑）**：新建或复制纯色层，添加 **Trapcode Particular**：
   - **Emitter Type**：`Light(s)`，**Particles/sec**：**`100`**，**Emitter Size Z**：**`155`**。
   - 给予轻微发射速度与惯性，使光斑离开轨迹后缓缓散开并带有微动（避免完全静止）。
   - **Life**：**`6`** s；**Particle Type**：球体 / 羽化球体（羽化 **`50.0`**）。
   - **Size**：**`21.0`**，**Size Random**：**`19.0%`**。
   - **Opacity**：`100.0`，**Opacity Random**：**`99.0%`**（产生粒子间明暗差，闪烁或真实景深需另设动画或相机）。
   - **Color**：偏暗金色（参考 `#C98F23` / `#A36E20`），避免喧宾夺主。
2. **第 3 层（小光点）**：直接复制第 2 层，调小粒子尺寸、维持 `19.0%` 大小随机度与 `99.0%` 不透明度随机度，作为萦绕圣诞树周围的细碎星尘。

### 步骤 4：第 4 层 — 雪花抠像提取与精灵粒子（Sprite）

![第4层雪花抠像提取与精灵粒子](images/05_layer4_snowflake_sprite.jpg)

1. 导入雪花图片素材，添加 AE 内置效果 **抠像 → 提取（`ADBE Extract`）**：
   - **黑场（Black Point）**：**`112`**
   - **白场（White Point）**：**`255`**
   - 用于快速抠出干净的白色雪花轮廓。
2. **关键避坑**：将提取效果和素材一起预合成，确认透明背景后把新预合成拖回 `合成 1` 并将图层隐藏（小眼睛关闭），同时**务必关闭该层的「持续栅格化 / 小太阳」开关**，否则 Particular 读取纹理层时可能渲染异常或空白。
3. 复制一层光斑粒子层作为雪花粒子层：
   - **Particles/sec**：**`20`**，**Emitter Size Z**：**`376`**。
   - **Velocity**：**`20.0`**，**Velocity Random**：**`20.0%`**，**Velocity Distribution**：**`0.5`**。
   - **Particle Type**：**`Sprite Colorize`（精灵着色）**。
   - **Texture Layer**：选择已抠像的雪花素材层；**Time Sampling**：`Random - Loop`（随机-循环播放），**Random Seed**：**`1`**。
   - **Rotation Random（旋转随机）**：**`100.0`**，分散初始朝向。若要持续自转，再加 Z 轴转速，例如 `20°/s`。
   - 保持 `Size Random: 19.0%`、`Opacity Random: 99.0%`。

### 步骤 5：第 5 层 — 顶部星芒 Optical Flares 跟踪灯光（可选）

![第5层 Optical Flares 跟踪灯光](images/06_layer5_optical_flares.jpg)

1. 在图层堆栈最上方新建纯色层（`白色 纯色 2`），添加 **Video Copilot Optical Flares**。
2. 在插件预设浏览器中选择带星芒/Iris 的暖色光晕预设（如 Multi Iris / Glow 类预设），点击确认回到合成。
3. 将该图层的混合模式改为 **`相加（Add）`**。
4. 参数设置：
   - **Brightness**：`100.0`
   - **Scale**：初始 `100.0`，末段可放大至 **`180.0`** 强化树顶之星视觉重心。
   - **Positioning Mode**：设为 **`Track Lights`（跟踪灯光）**。
   - **Track Light Options**：`Select Lights` = **`On`**，`Name Starts With` = **`Anything`**，`Light Color Mix` = **`100.0%`**。`Anything` 仅在单灯时能唯一锁定，多灯工程改用名称前缀。

## 最终图层堆栈与无第三方插件原生替代方案

![最终图层堆栈与原生替代方案](images/07_final_palette_and_stack.jpg)

若运行环境未安装 **Trapcode Particular** 或 **Video Copilot Optical Flares**，可按以下纯 AE 原生方案复刻核心效果：

| 目标效果 | 原教程插件 | 纯 AE 原生替代方案 | 核心实现思路 |
| --- | --- | --- | --- |
| 主体螺旋金丝 / 大小光斑 | Trapcode Particular | **CC Particle World**（`CC Particle World`） | 将 `Producer` X/Y/Z 用表达式映射至 `发射器` 灯光位置，粒子类型选 `Faded Sphere`，叠加强化辉光 |
| 雪花旋转精灵粒子 | Particular (Sprite) | **CC Particle World**（Textured QuadPolygon） | `Texture Layer` 绑定已应用 `ADBE Extract` 抠像且关闭小太阳的雪花层 |
| 顶部追踪灯光星芒 | Optical Flares | **镜头光晕**（`ADBE Lens Flare`）+ **发光**（`ADBE Glo2`） | 用表达式 `thisComp.layer("发射器").toComp([0,0,0])` 绑定 `Flare Center`，混合模式设为 `Add` |
| 全局柔化辉光增强 | 内置叠加 | **发光**（`ADBE Glo2`）调整图层 | `Threshold` 约 `65%`，`Radius` 约 `60`，`Intensity` 约 `0.8` 提亮金色交叠处 |

## 自动化边界

先检查能否添加 `tc Particular`，核对 `-0581` 三维位置、`-0146` 每秒数量、`-0013` 继承运动、`-0314` 条纹数量、`-0315` 条纹大小与 `-0066` 纹理源。条纹和精灵的类型菜单在不同代际有变化，不能根据旧版序号硬写。分组撤销，按上方三个时刻检查。仅在指定光晕预设等私有交互确有必要时，可选 ok-use → computer use（截图定位并回读）→ 模板或人工。

## 验收核查清单

- [ ] 合成参数为 `1920×1080`、**`25.00 fps`**、时长 `0:00:15:00`。
- [ ] `发射器` 灯光相对 `空 1` 具备 X 轴半径偏移，且 `空 1` 具备 Y 上移 + 缩放收尖 + Y 轴旋转关键帧。
- [ ] L1 主体条纹层的速度、从运动得速度与发射器 Z 大小均为 `0`，生命 `6 s`。
- [ ] L4 雪花素材已应用 `ADBE Extract`（`112 / 255`），并在主合成中隐藏且**关闭小太阳（持续栅格化）开关**。
- [ ] 若选用 Optical Flares，L5 光晕图层混合模式为 `Add`（相加），`Positioning Mode` 为 `Track Lights`，全程紧跟圣诞树顶点。
