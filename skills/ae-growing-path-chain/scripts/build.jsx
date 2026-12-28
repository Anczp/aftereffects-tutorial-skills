(function () {
    app.beginUndoGroup('Growing path chain');
    try {
        var fps = 25, duration = 6, change = 69 / fps;
        var items = app.project.items;
        var comp = items.addComp('14 - Growing path chain', 960, 540, 1, duration, fps);

        function tr(layer, name) {
            var prop = layer.property('ADBE Transform Group').property('ADBE ' + name);
            if (name === 'Position' && prop.dimensionsSeparated) {
                prop.dimensionsSeparated = false;
            }
            return prop;
        }

        function disc(layer, name, x, y, w, h, color) {
            var root = layer.property('ADBE Root Vectors Group');
            var ix = root.addProperty('ADBE Vector Group').propertyIndex;
            var group = root.property(ix);
            group.name = name;
            var contents = group.property('ADBE Vectors Group');
            var e = contents.addProperty('ADBE Vector Shape - Ellipse').propertyIndex;
            contents.property(e).property('ADBE Vector Ellipse Size').setValue([w, h]);
            contents.property(e).property('ADBE Vector Ellipse Position').setValue([x, y]);
            var f = contents.addProperty('ADBE Vector Graphic - Fill').propertyIndex;
            contents.property(f).property('ADBE Vector Fill Color').setValue(color);
            // New overlays go above the opaque outline, not behind it.
            if (ix > 1) root.property(ix).moveTo(1);
        }

        function makeBead(name, warm) {
            var src = items.addComp(name, 96, 96, 1, duration, fps);
            var art = src.layers.addShape();
            art.name = 'Enamel';
            tr(art, 'Anchor Point').setValue([0, 0]);
            tr(art, 'Position').setValue([48, 48]);
            disc(art, 'Edge', 0, 0, 92, 92, [0.025, 0.065, 0.14]);
            disc(art, 'Base', 0, 0, 86, 86, warm ? [0.9, 0.25, 0.12] : [0.05, 0.32, 0.53]);
            disc(art, 'Rim', 0, -4, 83, 78, warm ? [1, 0.91, 0.53] : [0.52, 1, 0.91]);
            disc(art, 'Face', 0, -2, 78, 74, warm ? [1, 0.57, 0.12] : [0.04, 0.77, 0.77]);
            disc(art, 'Inlay', 0, 0, 51, 51, warm ? [1, 0.78, 0.25] : [0.12, 0.9, 0.81]);
            disc(art, 'Center', 0, 0, 24, 24, warm ? [1, 0.98, 0.82] : [0.47, 1, 0.88]);
            disc(art, 'Glimmer', -16, -22, 16, 9, [1, 1, 0.97]);
            return src;
        }

        function slider(layer, name, initial) {
            var effects = layer.property('ADBE Effect Parade');
            var ix = effects.addProperty('ADBE Slider Control').propertyIndex;
            effects.property(ix).name = name;
            effects.property(ix).property(1).setValue(initial);
        }

        function step(prop, small, large) {
            prop.setValueAtTime(0, small);
            prop.setValueAtTime(change, large);
            prop.setInterpolationTypeAtKey(1, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
            prop.setInterpolationTypeAtKey(2, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }

        var amber = makeBead('14 - Amber tip', true);
        var jade = makeBead('14 - Jade link', false);
        comp.layers.addSolid([0.032, 0.067, 0.137], 'Midnight', 960, 540, 1, duration);
        var links = [], i;
        for (i = 7; i >= 1; i--) {
            links[i] = comp.layers.add(jade);
            links[i].name = 'Link 0' + i;
        }
        var head = comp.layers.add(amber);
        head.name = 'HEAD';
        slider(head, 'Lag frames', 5);
        slider(head, 'Copies', 6);
        step(head.property('ADBE Effect Parade').property('Copies').property(1), 6, 7);
        step(tr(head, 'Scale'), [65, 65], [81, 81]);

        // Frame, position, incoming handle, outgoing handle. All handles are relative.
        var route = [
            [0,   [120, 270], [0, 0],    [0, -88]],
            [23,  [280, 110], [-88, 0],  [130, 0]],
            [59,  [671, 110], [-130, 0], [88, 0]],
            [82,  [831, 270], [0, -88],  [0, 88]],
            [105, [671, 430], [88, 0],   [-146, 0]],
            [145, [233, 430], [146, 0],  [0, 0]]
        ];
        var p = tr(head, 'Position');
        for (i = 0; i < route.length; i++) {
            p.setValueAtTime(route[i][0] / fps, route[i][1]);
        }
        var linear = KeyframeInterpolationType.LINEAR;
        for (i = 1; i <= route.length; i++) {
            p.setInterpolationTypeAtKey(i, linear, linear);
            p.setSpatialAutoBezierAtKey(i, false);
            p.setSpatialContinuousAtKey(i, false);
            var inT = route[i - 1][2].slice(0), outT = route[i - 1][3].slice(0);
            if (p.keyInSpatialTangent(i).length === 3) { inT.push(0); outT.push(0); }
            p.setSpatialTangentsAtKey(i, inT, outT);
        }

        // One direct lookup per link. Delay position only; change size on the same frame.
        var ref = 'var h = thisComp.layer("HEAD");\n';
        for (i = 1; i <= 7; i++) {
            tr(links[i], 'Position').expression = ref +
                'var dt = Math.max(0, h.effect("Lag frames")(1)) * thisComp.frameDuration;\n' +
                'h.transform.position.valueAtTime(Math.max(0, time - ' + i + ' * dt));';
            tr(links[i], 'Scale').expression = 'thisComp.layer("HEAD").transform.scale;';
            tr(links[i], 'Opacity').expression = ref +
                'Math.round(h.effect("Copies")(1)) >= ' + i + ' ? 100 : 0;';
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
