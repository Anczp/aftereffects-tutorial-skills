(function(){
    app.beginUndoGroup('Orbit / Twin Cut');
    try {
        var W = 960, H = 540, D = 5, FPS = 25;
        var ink = [0.036, 0.089, 0.18], white = [1, 0.99, 0.9];
        var gold = [1, 0.77, 0.21], coral = [1, 0.32, 0.21];
        var project = app.project;
        if (!project) { throw new Error('An open project is required.'); }

        function transform(layer, id) {
            return layer.property('ADBE Transform Group').property(id);
        }
        function animate(prop, a, b, endFrame) {
            prop.setValueAtTime(0, a);
            prop.setValueAtTime(endFrame / FPS, b);
            for (var i = 1; i <= 2; i++) {
                prop.setInterpolationTypeAtKey(i, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
                if (prop.isSpatial) {
                    prop.setSpatialAutoBezierAtKey(i, false);
                    prop.setSpatialTangentsAtKey(i, [0, 0, 0], [0, 0, 0]);
                }
            }
        }
        function solid(c, name, color) {
            return c.layers.addSolid(color, name, W, H, 1, D);
        }
        function shape(c, name, position) {
            var layer = c.layers.addShape();
            layer.name = name;
            transform(layer, 'ADBE Position').setValue(position);
            return layer;
        }
        function disc(layer, diameter, color) {
            var root = layer.property('ADBE Root Vectors Group');
            var vectors = root.addProperty('ADBE Vector Group').property('ADBE Vectors Group');
            var circle = vectors.addProperty('ADBE Vector Shape - Ellipse');
            circle.property('ADBE Vector Ellipse Size').setValue([diameter, diameter]);
            vectors.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
        }
        function paper(c) {
            solid(c, 'Midnight', ink);
            var grid = shape(c, 'Grid / 40', [0, 0]);
            var root = grid.property('ADBE Root Vectors Group');
            var i, rect;
            for (i = 0; i < 38; i++) {
                rect = root.addProperty('ADBE Vector Shape - Rect');
                rect.property('ADBE Vector Rect Size').setValue(i < 24 ? [1, H] : [W, 1]);
                rect.property('ADBE Vector Rect Position').setValue(i < 24 ? [20.5 + 40 * i, H / 2] : [W / 2, 10.5 + 40 * (i - 24)]);
            }
            root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([0.09, 0.18, 0.29]);
        }
        function emitter(c, hub, tag, radius) {
            var light = c.layers.addLight('Tip ' + tag, [0, 0]);
            light.lightType = LightType.POINT;
            light.parent = hub;
            transform(light, 'ADBE Position').setValue([radius, 0, 0]);
            var layer = solid(c, 'P / ' + tag, [0, 0, 0]);
            var effects = layer.property('ADBE Effect Parade');
            if (!effects.canAddProperty('tc Particular')) { throw new Error('Trapcode Particular is required.'); }
            var p = effects.addProperty('tc Particular');
            // New instance: point emitter, sphere particle. Use world space, not local Position.
            p.property('tc Particular-0146').setValue(160);
            p.property('tc Particular-0011').setValue(0);
            p.property('tc Particular-0012').setValue(0);
            p.property('tc Particular-0013').setValue(0);
            p.property('tc Particular-0002').setValue(6);
            p.property('tc Particular-0027').setValue(22);
            p.property('tc Particular-0029').setValue(0);
            var pos = p.property('tc Particular-0581');
            if (!pos || !pos.canSetExpression) { throw new Error('Particular 3D Position is not available.'); }
            pos.expression = 'thisComp.layer("Tip ' + tag + '").toWorld([0,0,0]);';
            if (pos.expressionError) { throw new Error(pos.expressionError); }
        }
        function marker(c, tag) {
            var tip = shape(c, 'Locator ' + tag, [0, 0]);
            disc(tip, 30, white);
            disc(tip, 22, ink);
            disc(tip, 9, white);
            var pos = transform(tip, 'ADBE Position');
            pos.expression = 'var p = thisComp.layer("Trails").source.layer("Tip ' + tag + '").toWorld([0,0,0]); [p[0],p[1]];';
            if (pos.expressionError) { throw new Error(pos.expressionError); }
        }

        var trails = project.items.addComp('Orbit / Alpha', W, H, 1, D, FPS);
        var hub = trails.layers.addNull(D);
        hub.name = 'Hub / XY + Z';
        hub.threeDLayer = true;
        transform(hub, 'ADBE Anchor Point').setValue([0, 0, 0]);
        animate(transform(hub, 'ADBE Position'), [180, 170, 0], [766, 328, 0], 98);
        animate(transform(hub, 'ADBE Rotate Z'), 0, 540, 124);
        emitter(trails, hub, 'A', 106);
        emitter(trails, hub, 'B', -78);

        var cover = project.items.addComp('Orbit / Paper', W, H, 1, D, FPS);
        paper(cover);
        var comp = project.items.addComp('Orbit / Twin Cut', W, H, 1, D, FPS);
        solid(comp, 'Underprint / Amber', gold);
        var target = shape(comp, 'Underprint / Rings', [555, 310]);
        disc(target, 712, coral);
        disc(target, 504, gold);
        disc(target, 298, coral);
        disc(target, 126, gold);
        var face = comp.layers.add(cover);
        var matte = comp.layers.add(trails);
        matte.name = 'Trails';
        if (typeof face.setTrackMatte === 'function') {
            face.setTrackMatte(matte, TrackMatteType.ALPHA_INVERTED);
        } else {
            face.trackMatteType = TrackMatteType.ALPHA_INVERTED;
        }
        matte.enabled = false;
        marker(comp, 'A');
        marker(comp, 'B');
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
