(function(){
    app.beginUndoGroup('Terrace Pulse');
    try {
        var fps = 25, duration = 5, pitch = 44, delay = 4, repeat = 56;
        var items = app.project.items;
        var unit = items.addComp('Terrace - pulse cell', 1080, 240, 1, duration, fps);
        var comp = items.addComp('Terrace - ascending field', 960, 540, 1, duration, fps);
        var ridge = [[-530,16],[-370,16],[-328,-14],[-217,-14],[-170,18],
                     [-54,18],[4,-22],[140,-22],[190,12],[287,12],
                     [324,-14],[412,-14],[461,16],[530,16]];
        var below = ridge.concat([[530,118],[-530,118]]);

        function transform(layer, id) {
            return layer.property('ADBE Transform Group').property(id);
        }
        function shapeLayer(host, name, points, solid, color, width) {
            var layer = host.layers.addShape();
            layer.name = name;
            transform(layer, 'ADBE Anchor Point').setValue([0,0]);
            transform(layer, 'ADBE Position').setValue([host.width/2,host.height/2]);
            var path = new Shape(), tangents = [], j;
            for (j = 0; j < points.length; j++) { tangents.push([0,0]); }
            path.vertices = points;
            path.inTangents = tangents;
            path.outTangents = tangents;
            path.closed = solid;
            var root = layer.property('ADBE Root Vectors Group');
            root.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(path);
            if (solid) {
                root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
            } else {
                var ink = root.addProperty('ADBE Vector Graphic - Stroke');
                ink.property('ADBE Vector Stroke Color').setValue(color);
                ink.property('ADBE Vector Stroke Width').setValue(width);
            }
            return layer;
        }
        function straight(p, k) {
            var zero = [], n = p.keyInSpatialTangent(k).length, j;
            for (j = 0; j < n; j++) { zero.push(0); }
            p.setSpatialAutoBezierAtKey(k, false);
            p.setSpatialContinuousAtKey(k, false);
            p.setSpatialTangentsAtKey(k, zero, zero);
            p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            p.setTemporalEaseAtKey(k, [new KeyframeEase(0, 35)], [new KeyframeEase(0, 42)]);
        }
        function linear(p) {
            var j;
            for (j = 1; j <= p.numKeys; j++) {
                p.setInterpolationTypeAtKey(j, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            }
        }

        var teal = [0.12,0.53,0.62], ice = [0.80,1,0.94];
        var soft = shapeLayer(unit, 'Wash - Directional Blur', ridge, false, [0.04,0.92,0.73], 46);
        var blur = soft.property('ADBE Effect Parade').addProperty('ADBE Motion Blur');
        blur.property(1).setValue(0);
        blur.property(2).setValue(86);
        var matte = shapeLayer(unit, 'Alpha - below edge', below, true, [1,1,1]);
        soft.trackMatteType = TrackMatteType.ALPHA;
        matte.enabled = false;
        var edge = shapeLayer(unit, 'Ridge - pulse width', ridge, false, teal, 2);
        var stroke = edge.property('ADBE Root Vectors Group').property('ADBE Vector Graphic - Stroke');
        var w = stroke.property('ADBE Vector Stroke Width');
        var tint = stroke.property('ADBE Vector Stroke Color');
        var alpha = transform(soft, 'ADBE Opacity');
        var wave, i, t, j, y, row, pos, sourceTime;
        for (wave = 0; wave < 2; wave++) {
            t = 6 + wave * repeat;
            for (j = 0; j < 3; j++) {
                w.setValueAtTime((t + 6*j)/fps, j === 1 ? 6 : 2);
                tint.setValueAtTime((t + 6*j)/fps, j === 1 ? ice : teal);
                alpha.setValueAtTime((t + 6*j)/fps, j === 1 ? 100 : 0);
            }
        }
        linear(w); linear(tint); linear(alpha);
        shapeLayer(comp, 'Ink ground', [[-480,-270],[480,-270],[480,270],[-480,270]], true, [0.023,0.045,0.105]);
        for (i = 10; i >= 0; i--) {
            row = comp.layers.add(unit);
            row.name = 'Terrace ' + (i < 10 ? '0' : '') + i;
            transform(row, 'ADBE Anchor Point').setValue([540,120]);
            // Keep every line visible until its own pulse begins.
            row.timeRemapEnabled = true;
            sourceTime = row.property('ADBE Time Remapping');
            sourceTime.setValueAtKey(2, sourceTime.keyTime(2) - i*delay/fps);
            if (i > 0) { sourceTime.setValueAtTime(i*delay/fps, 0); }
            linear(sourceTime);
            y = 472 - pitch*i;
            pos = transform(row, 'ADBE Position');
            for (wave = 0; wave < 2; wave++) {
                t = 6 + i*delay + wave*repeat;
                pos.setValueAtTime(t/fps, [480,y]);
                pos.setValueAtTime((t+6)/fps, [480,y+16]);
                pos.setValueAtTime((t+12)/fps, [480,y-4]);
                pos.setValueAtTime((t+18)/fps, [480,y]);
            }
            for (j = 1; j <= pos.numKeys; j++) { straight(pos, j); }
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
