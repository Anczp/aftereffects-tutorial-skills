# 模型与实景合成 · Models & compositing

`E3D / GLB` 两路按模型选。整件看造型，围绕铰链动或逐块出现就查分件。用高级 3D 时，先确认 AE 把文件识别成模型层并实际出图。遇到导入器抢占，先选「所有文件」，再把「格式」设为「3D 模型」，「导入为」保留「素材」。

## 导入、跟踪与视差 · Import / tracking / parallax

| 画面或问题 → 教程 | 借用的做法 | 主要路线 |
| --- | --- | --- |
| [导入带动作的 FBX、GLB 后模型静止](../../ae-2027-import-model-anim/SKILL.md) | 确认文件含烘焙动画，再查动画选项和 Take 名称 | 核对 AE 版本、格式和动画支持 |
| [铠甲分件飞入并扣合](../../ae-armor-assemble-anim/SKILL.md) | 每件先对齐终点，再反推进入路径与错帧 | E3D / GLB |
| [镜头绕真人时铠甲贴身不穿帮](../../ae-tracked-armor-comp/SKILL.md) | 人体代理和跟踪相机决定远侧遮挡 | E3D / GLB |
| [手掌托着微缩街区](../../ae-palm-city-effect/SKILL.md) | 场景对准掌心，手指作为前景遮挡 | E3D / GLB |
| [电脑屏幕变成有视差的房间](../../ae-desktop-pc-perspective/SKILL.md) | 解算机位，屏幕开口后放置内景 | E3D / GLB |
| [实拍路面向纵深拧成螺旋](../../ae-ground-illusion-spiral/SKILL.md) | 分清实时扭曲与固定机位投射 | E3D / GLB · 原片用 BR Projection |
| [人脸面具分片掀开露出内页](../../ae-face-morph-effect/SKILL.md) | 按面片边缘错时翻开，连续卷曲另做 | E3D / GLB |

## 地表、阵列与生长 · Terrain / grid / growth

| 画面 → 教程 | 借用的做法 | 示例依赖或主要路线 |
| --- | --- | --- |
| [方块风海岸与阶梯山地](../../ae-mc-cartoon-map/SKILL.md) | 地表颜色和高度图独立控制 | JSX · Mir 3 |
| [城堡从一点逐圈长出](../../ae-mc-castle-growth/SKILL.md) | 按各部件到起点的距离延时 | E3D / GLB |
| [冰屋从门基向上搭到塔尖](../../ae-mc-igloo-growth/SKILL.md) | 按高度分组，叠加小幅错时 | E3D / GLB |
| [地砖随蓝光起伏，再落成暗金属](../../ae-ground-growth-anim/SKILL.md) | 扫描位置同时对应高度变化和亮边 | E3D / GLB |
| [踏面和立面从碎片逐级展开](../../ae-staircase-growth-anim/SKILL.md) | 每级配对两面，错帧显现 | E3D / GLB |
| [金属柱阵像波浪起伏](../../ae-rhythm-cube-wave/SKILL.md) | 按行列改变相位，检查波峰传播方向 | E3D / GLB |
| [像素方块撞碎坍塌](../../ae-mc-shatter-effect/SKILL.md) | 分开静态碰撞体与参与解算的块 | Physic3D |

## 材质、铰链与刚体 · Materials / pivots / physics

| 画面 → 教程 | 借用的做法 | 主要路线 |
| --- | --- | --- |
| [紫晶苹果内有裂纹，光丝贯穿](../../ae-crystal-apple-effect/SKILL.md) | 外壳与内裂分层，折射另合成 | E3D / GLB |
| [切面玻璃心跳动，虹彩和金属线放射](../../ae-chromatic-heart-effect/SKILL.md) | 心体节拍与反光、线条分开控制 | E3D / GLB |
| [红宝石镶金托，亮斑扫过](../../ae-soul-gem-effect/SKILL.md) | 金属托与折射通道对齐，再扫光 | E3D / GLB |
| [黑心群上升翻滚，白色硬高光](../../ae-stylized-scene-v2/SKILL.md) | 先做散布和自转，再提取高光与轮廓 | E3D / GLB |
| [双层白色线环雕塑扭转](../../ae-concept-line-motion/SKILL.md) | 内外两束环独立旋转 | E3D / GLB |
| [糖果色白边魔方分层转动](../../ae-candy-rubik-anim/SKILL.md) | 以切片中心为轴旋转整层 | E3D / GLB |
| [十字纸面折成立方礼盒](../../ae-gift-box-fold/SKILL.md) | 面片沿折线转动，疾转时换成品 | E3D / GLB |
| [玻璃牛顿摆两端交替弹起](../../ae-cartoon-pendulum-balls/SKILL.md) | 固定挂架，端摆绕挂点错时转动 | E3D / GLB |
| [双面硬币下落、碰撞、堆积](../../ae-coin-drop-op/SKILL.md) | 少量逐枚排时，密集堆积另做刚体解算 | E3D / GLB · 原片用 Physic3D |
| [金币落到环形币堆前弹起](../../ae-gold-burst-effect/SKILL.md) | 固定币堆与前景单币分开控制 | E3D / GLB · 原片用 Physic3D |
