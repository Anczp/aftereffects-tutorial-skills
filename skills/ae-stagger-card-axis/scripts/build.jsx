(function () {
    app.beginUndoGroup('Offset axis - eleven cards');
    try {
        var fps = 25, duration = 4.2;
        var copies = 10, delay = 0.10, step = [1.6, 1.35, -5];
        var radius = 164, frames = [0, 15, 44, 61], y = [-127, -14, -14, -96];
        var comp = app.project.items.addComp('21 - Orbit and return', 960, 540, 1, duration, fps);
        var art = app.project.items.addComp('21 - Compass tile', 78, 116, 1, duration, fps);
        var ink = [0.045, 0.115, 0.19], gold = [1, 0.79, 0.44], teal = [0.17, 0.81, 0.76];

        // One independent shape layer per editable motif. No retained indexed siblings.
        function motif(scene, label, size, center, angle, color, roundness, oval) {
            var layer = scene.layers.addShape();
            layer.name = label;
            var tr = layer.property('ADBE Transform Group');
            tr.property('ADBE Anchor Point').setValue([0, 0]);
            tr.property('ADBE Position').setValue(center);
            tr.property('ADBE Rotate Z').setValue(angle);
            var root = layer.property('ADBE Root Vectors Group');
            var path = root.addProperty(oval ? 'ADBE Vector Shape - Ellipse' : 'ADBE Vector Shape - Rect');
            path.property(oval ? 'ADBE Vector Ellipse Size' : 'ADBE Vector Rect Size').setValue(size);
            if (!oval) { path.property('ADBE Vector Rect Roundness').setValue(roundness); }
            var fill = root.addProperty('ADBE Vector Graphic - Fill');
            fill.property('ADBE Vector Fill Color').setValue(color);
        }

        var c = [39, 58];
        motif(art, 'Rim', [78, 116], c, 0, gold, 7, false);
        motif(art, 'Ink', [73, 111], c, 0, ink, 5, false);
        motif(art, 'Inset line', [65, 103], c, 0, teal, 3, false);
        motif(art, 'Inset', [62, 100], c, 0, ink, 2, false);
        motif(art, 'Dial', [43, 43], c, 0, gold, 0, true);
        motif(art, 'Dial field', [40, 40], c, 0, ink, 0, true);
        motif(art, 'Compass', [24, 24], c, 45, teal, 1, false);
        motif(art, 'Needle', [5, 50], c, 0, gold, 2, false);
        motif(art, 'North', [10, 10], [39, 21], 45, gold, 1, false);
        motif(art, 'South', [5, 5], [39, 96], 0, teal, 0, true);
        motif(comp, 'Backdrop', [960, 540], [480, 270], 0, [0.028, 0.047, 0.105], 0, false);

        function linearKeys(prop, spatial) {
            var k, linear = KeyframeInterpolationType.LINEAR;
            for (k = 1; k <= prop.numKeys; k++) {
                prop.setInterpolationTypeAtKey(k, linear, linear);
                if (spatial) {
                    prop.setSpatialAutoBezierAtKey(k, false);
                    prop.setSpatialContinuousAtKey(k, false);
                    prop.setSpatialTangentsAtKey(k, [0, 0, 0], [0, 0, 0]);
                }
            }
        }

        // Bake the instance translation and the time shift, not the layer in-point.
        var i, k, card, transform, pos, turn, dt;
        for (i = copies; i >= 0; i--) {
            card = comp.layers.add(art);
            card.name = 'Card ' + (i < 10 ? '0' : '') + i;
            card.threeDLayer = true;
            transform = card.property('ADBE Transform Group');
            transform.property('ADBE Anchor Point').setValue([art.width / 2, art.height / 2 - radius, 0]);
            pos = transform.property('ADBE Position');
            turn = transform.property('ADBE Rotate Z');
            dt = i * delay;
            for (k = 0; k < frames.length; k++) {
                pos.setValueAtTime(dt + frames[k] / fps, [480 + step[0] * i, 270 + y[k] + step[1] * i, step[2] * i]);
            }
            turn.setValueAtTime(dt + frames[1] / fps, 0);
            turn.setValueAtTime(dt + frames[2] / fps, 359);
            linearKeys(pos, true);
            linearKeys(turn, false);
        }
        var camera = comp.layers.addCamera('Front view', [480, 270]);
        camera.property('ADBE Transform Group').property('ADBE Position').setValue([480, 270, -1200]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1200);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
