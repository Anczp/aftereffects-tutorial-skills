(function () {
    app.beginUndoGroup('Wave Space Cut');
    try {
        var fps = 25, dur = 5, radius = 520, zoom = 900;
        var useDeepGlow = false;
        var items = app.project.items;
        var comp = items.addComp('Wave Space Cut', 960, 540, 1, dur, fps);
        comp.bgColor = [0.012, 0.019, 0.053];
        var ink = [0.028, 0.04, 0.12], light = [0.95, 0.99, 1];
        var colors = [[1,0.46,0.23], [0.18,0.88,1], [1,0.32,0.58], [0.64,0.53,1]];

        function tr(layer, key) {
            return layer.property('ADBE Transform Group').property('ADBE ' + key);
        }
        function tween(prop, frame, value, influence) {
            var t = frame / fps;
            prop.setValueAtTime(t, value);
            var k = prop.nearestKeyIndex(t);
            if (prop.isSpatial) {
                var zero = prop.keyInSpatialTangent(k).length === 3 ? [0,0,0] : [0,0];
                prop.setSpatialAutoBezierAtKey(k, false);
                prop.setSpatialContinuousAtKey(k, false);
                prop.setSpatialTangentsAtKey(k, zero, zero);
            }
            var ease = new KeyframeEase(0, influence);
            prop.setTemporalEaseAtKey(k, [ease], [ease]);
        }
        function art(scene, name, pos) {
            var l = scene.layers.addShape();
            l.name = name;
            tr(l, 'Anchor Point').setValue([0,0]);
            tr(l, 'Position').setValue(pos);
            return l;
        }
        function paint(layer, color, width) {
            var root = layer.property('ADBE Root Vectors Group');
            var op = root.addProperty(width ? 'ADBE Vector Graphic - Stroke' : 'ADBE Vector Graphic - Fill');
            if (width) {
                op.property('ADBE Vector Stroke Color').setValue(color);
                op.property('ADBE Vector Stroke Width').setValue(width);
            } else {
                op.property('ADBE Vector Fill Color').setValue(color);
            }
        }
        function polygon(scene, name, pts, color) {
            var l = art(scene, name, [0,0]);
            var path = new Shape(), handles = [], j;
            for (j = 0; j < pts.length; j++) { handles.push([0,0]); }
            path.vertices = pts;
            path.inTangents = handles;
            path.outTangents = handles;
            path.closed = true;
            l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(path);
            paint(l, color, 0);
        }
        function disc(scene, name, p, size, color, width) {
            var l = art(scene, name, p);
            l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue(size);
            paint(l, color, width);
            return l;
        }
        function landscape(i) {
            var scene = items.addComp('Horizon ' + (i+1), 960, 540, 1, dur, fps);
            var c = colors[i], x = 575 - i * 78;
            polygon(scene, 'Sky', [[0,0],[960,0],[960,540],[0,540]], [0.07,0.10,0.24]);
            disc(scene, 'Orbit', [x,235], [450,450], c, 3);
            disc(scene, 'Sun', [x,235], [320,320], c, 0);
            var moon = disc(scene, 'Transit', [x,235], [264,264], ink, 0);
            tween(tr(moon,'Position'), 0, [x-120,270], 40);
            tween(tr(moon,'Position'), 124, [x+70,180], 40);
            disc(scene, 'Satellite', [x+190,115], [21,21], light, 0);
            polygon(scene, 'Ridge', [[0,315],[180,235],[420,391],[688,259],[960,354],[960,540],[0,540]], [0.19,0.24,0.46]);
            polygon(scene, 'Valley', [[0,395],[275,324],[515,410],[810,263],[960,308],[960,540],[0,540]], ink);
            polygon(scene, 'Reflection', [[75,452],[885,452],[760,458],[240,458]], c);
            polygon(scene, 'Glint', [[345,479],[615,479],[520,484],[380,484]], light);
            return scene;
        }

        // Pre-roll the generator so several wave ages coexist at frame zero.
        var pool = items.addComp('Wave field', 1440, 1440, 1, dur+2, fps);
        var solid = pool.layers.addSolid([0,0,0], 'Emitter', 1440, 1440, 1, dur+2);
        var wave = solid.property('ADBE Effect Parade').addProperty('APC Radio Waves');
        wave.property('APC Radio Waves-0004').setValue([720,720]);
        wave.property('APC Radio Waves-0034').setValue(1);
        wave.property('APC Radio Waves-0036').setValue(5);
        wave.property('APC Radio Waves-0056').setValue(4);
        wave.property('APC Radio Waves-0060').setValue(1.6);
        wave.property('APC Radio Waves-0046').setValue([0.72,0.95,1,1]);
        wave.property('APC Radio Waves-0050').setValue(5);
        wave.property('APC Radio Waves-0052').setValue(2);
        var floor = comp.layers.add(pool);
        floor.startTime = -2;
        floor.outPoint = dur;
        floor.threeDLayer = true;
        tr(floor,'Rotate X').setValue(90);
        tr(floor,'Position').setValue([480,434,0]);
        var fx = floor.property('ADBE Effect Parade');
        if (useDeepGlow) {
            var deep = fx.addProperty('PEDG');
            deep.property('PEDG-0001').setValue(100);
            deep.property('PEDG-0002').setValue(0.5);
            deep.property('PEDG-0013').setValue(1);
            deep.property('PEDG-0015').setValue(0.25);
        } else {
            var glow = fx.addProperty('ADBE Glo2');
            glow.property('ADBE Glo2-0002').setValue(80);
            glow.property('ADBE Glo2-0003').setValue(26);
            glow.property('ADBE Glo2-0004').setValue(1.45);
        }

        var beacon = items.addComp('Beacon', 240, 340, 1, dur, fps);
        disc(beacon, 'Halo', [120,144], [211,211], colors[1], 4);
        polygon(beacon, 'Facet L', [[120,6],[38,144],[120,324],[102,144]], colors[1]);
        polygon(beacon, 'Facet R', [[120,6],[202,144],[120,324],[138,144]], colors[0]);
        polygon(beacon, 'Core', [[120,6],[138,144],[120,324],[102,144]], light);
        var hero = comp.layers.add(beacon);
        hero.threeDLayer = true;
        tween(tr(hero,'Position'), 0, [480,248,0], 45);
        tween(tr(hero,'Position'), 46, [480,217,0], 45);
        tween(tr(hero,'Position'), 90, [480,248,0], 45);

        // Same radius for every card. The hub rotates; child positions are local.
        var hub = comp.layers.addNull(dur);
        hub.name = 'Ring - Y phase';
        hub.threeDLayer = true;
        tr(hub,'Anchor Point').setValue([0,0,0]);
        tr(hub,'Position').setValue([480,270,0]);
        var i, card, panel, target;
        for (i = 0; i < 4; i++) {
            card = landscape(i);
            if (i === 0) { target = card; }
            panel = comp.layers.add(card);
            panel.threeDLayer = true;
            panel.setParentWithJump(hub);
            tr(panel,'Position').setValue([0,0,0]);
            tr(panel,'Scale').setValue([50,50,50]);
            tr(panel,'Anchor Point').setValue([480,270,2*radius]);
            tr(panel,'Rotate Y').setValue(90*i);
        }
        tween(tr(hub,'Rotate Y'), 0, 37, 40);
        tween(tr(hub,'Rotate Y'), 41, 49, 45);
        tween(tr(hub,'Rotate Y'), 86, 0, 58);

        var cam = comp.layers.addCamera('Approach', [480,270]);
        cam.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(zoom);
        tr(cam,'Anchor Point').setValue([480,270,0]);
        tween(tr(cam,'Position'), 0, [480,-210,-1310], 40);
        tween(tr(cam,'Position'), 109, [480,270,-radius-zoom*0.5], 48);
        // The projected card width is 480 * 900 / 450 = 960 px.
        var handoff = comp.layers.add(target);
        handoff.name = 'Cut - Horizon 1';
        handoff.inPoint = 110/fps;
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
