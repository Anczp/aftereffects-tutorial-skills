(function () {
    app.beginUndoGroup('Text trail - Twin signals');
    try {
        var w = 1920, h = 1080, fps = 25, duration = 5;
        var gap = 374, stop = 104 / fps, echoTime = -0.383, echoes = 7, decay = 0.89;
        var zoom = w * 24 / 36, blue = [79 / 255, 166 / 255, 1];
        var scene = app.project.items.addComp('Twin signals | 01 - Flight', w, h, 1, duration, fps);
        scene.renderer = 'ADBE Advanced 3d';
        var tr = 'ADBE Transform Group';
        var letter = function (glyph, side) {
            var layer = scene.layers.addText(glyph);
            var text = layer.property('ADBE Text Properties').property('ADBE Text Document');
            var doc = text.value;
            doc.resetCharStyle();
            doc.resetParagraphStyle();
            doc.fontSize = 416;
            doc.fauxBold = true;
            doc.tracking = 42;
            doc.applyFill = true;
            doc.fillColor = [1, 1, 1];
            doc.applyStroke = true;
            doc.strokeColor = blue;
            doc.strokeWidth = 9;
            doc.strokeOverFill = true;
            text.setValue(doc);
            var box = layer.sourceRectAtTime(0, false);
            if (box.width <= 0 || box.height <= 0) { throw new Error('No glyph bounds: ' + glyph); }
            layer.threeDLayer = true;
            var transform = layer.property(tr);
            transform.property('ADBE Anchor Point').setValue([box.left + box.width / 2, box.top + box.height / 2, 0]);
            transform.property('ADBE Scale').setValue([100 * 246 / box.width, 100 * 320 / box.height, 100]);
            var x = w / 2 + gap * side, pos = transform.property('ADBE Position');
            pos.setValueAtTime(0, [x, h / 2, 1940]);
            pos.setValueAtTime(stop, [x, h / 2, -516]);
            for (var k = 1; k <= 2; k++) {
                var zero = pos.keyInSpatialTangent(k);
                for (var j = 0; j < zero.length; j++) { zero[j] = 0; }
                pos.setSpatialAutoBezierAtKey(k, false);
                pos.setSpatialContinuousAtKey(k, false);
                pos.setSpatialTangentsAtKey(k, zero, zero);
                pos.setInterpolationTypeAtKey(k, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            }
        };
        letter('A', -1);
        letter('E', 1);
        var camera = scene.layers.addCamera('24 mm | 36 mm gate', [w / 2, h / 2]);
        camera.property(tr).property('ADBE Position').setValue([w / 2, h / 2, -zoom]);
        camera.property(tr).property('ADBE Anchor Point').setValue([w / 2, h / 2, 0]);
        var options = camera.property('ADBE Camera Options Group');
        options.property('ADBE Camera Zoom').setValue(zoom);
        options.property('ADBE Camera Depth of Field').setValue(0);

        // Keep registration marks and opaque background outside the sampled scene.
        var comp = app.project.items.addComp('Twin signals | 02 - Echo', w, h, 1, duration, fps);
        comp.layers.addSolid([0.012, 0.027, 0.088], 'Midnight', w, h, 1, duration);
        var marks = comp.layers.addShape();
        marks.name = 'Optical register';
        marks.property(tr).property('ADBE Position').setValue([w / 2, h / 2]);
        var root = marks.property('ADBE Root Vectors Group');
        var tick = function (x, y, width, height) {
            var rect = root.addProperty('ADBE Vector Shape - Rect');
            rect.property('ADBE Vector Rect Position').setValue([x, y]);
            rect.property('ADBE Vector Rect Size').setValue([width, height]);
        };
        tick(0, 0, 24, 2);
        tick(0, 0, 2, 24);
        for (var i = -1; i <= 1; i += 2) {
            for (var s = -1; s <= 1; s += 2) {
                tick(i * 876, s * 465, 42, 2);
                tick(i * 896, s * 455, 2, 22);
            }
        }
        root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(blue);
        var plate = comp.layers.add(scene);
        plate.collapseTransformation = false;
        var echo = plate.property('ADBE Effect Parade').addProperty('ADBE Echo');
        // Sample t, t - 0.383, ... ; front-to-back, never additive.
        echo.property('ADBE Echo-0001').setValue(echoTime);
        echo.property('ADBE Echo-0002').setValue(echoes);
        echo.property('ADBE Echo-0003').setValue(1);
        echo.property('ADBE Echo-0004').setValue(decay);
        echo.property('ADBE Echo-0005').setValue(6);
        comp.time = 100 / fps;
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
