(function () {
    app.beginUndoGroup('Helix | Signal tower');
    try {
        var comp = app.project.items.addComp('Helix | Signal tower', 960, 540, 1, 5, 25);
        var end = 124 / 25;
        var line = 'RISE + NORTH + RISE + NORTH + RISE + NORTH';
        var radius = 267, turns = 1.6, low = 134, high = 300;
        var xf = function (layer) { return layer.property('ADBE Transform Group'); };
        var keys = function (prop, a, b) {
            prop.setValueAtTime(0, a);
            prop.setValueAtTime(end, b);
            var lin = KeyframeInterpolationType.LINEAR;
            prop.setInterpolationTypeAtKey(1, lin, lin);
            prop.setInterpolationTypeAtKey(2, lin, lin);
            if (prop.isSpatial) {
                prop.setSpatialTangentsAtKey(1, [0, 0, 0], [0, 0, 0]);
                prop.setSpatialTangentsAtKey(2, [0, 0, 0], [0, 0, 0]);
            }
        };
        comp.layers.addSolid([0.023, 0.048, 0.105], 'Midnight', 960, 540, 1, 5);

        // One opaque 3D card, with transparent space around the silhouette.
        var tower = comp.layers.addShape();
        tower.name = 'Beacon | center plane';
        tower.threeDLayer = true;
        xf(tower).property('ADBE Anchor Point').setValue([0, 0, 0]);
        xf(tower).property('ADBE Position').setValue([480, 270, 0]);
        var facet = function (name, pts, rgb) {
            var root = tower.property('ADBE Root Vectors Group');
            var group = root.addProperty('ADBE Vector Group');
            group.name = name;
            var contents = group.property('ADBE Vectors Group');
            var path = new Shape(), k, zero = [];
            for (k = 0; k < pts.length; k++) { zero.push([0, 0]); }
            path.vertices = pts;
            path.inTangents = zero;
            path.outTangents = zero;
            path.closed = true;
            contents.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(path);
            contents.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(rgb);
        };
        var top = [0, -185], left = [-99, -14], right = [99, -14], bottom = [0, 190], joint = [-18, 38];
        facet('Sun', [top, left, joint], [1, 0.62, 0.21]);
        facet('Flame', [top, joint, right], [1, 0.27, 0.10]);
        facet('Rust', [left, bottom, joint], [0.67, 0.14, 0.15]);
        facet('Ember', [joint, bottom, right], [0.40, 0.07, 0.17]);
        facet('Tip', [[0, -231], [-10, -214], [0, -197], [10, -214]], [1, 0.82, 0.4]);

        // The parent rotates around world Y. Each glyph has its own depth.
        var rig = comp.layers.addNull(5);
        rig.name = 'ORBIT | Y rotation and lift';
        rig.threeDLayer = true;
        xf(rig).property('ADBE Anchor Point').setValue([0, 0, 0]);
        xf(rig).property('ADBE Position').setValue([480, 270, 0]);
        var i, c, u, deg, rad, x, z, layer, text, doc, bounds, tr;
        for (i = 0; i < line.length; i++) {
            c = line.charAt(i);
            if (c === ' ') { continue; }
            u = i / (line.length - 1);
            deg = 40 - 360 * turns * u;
            rad = deg * Math.PI / 180;
            x = -radius * Math.sin(rad);
            z = -radius * Math.cos(rad);
            layer = comp.layers.addText(c);
            layer.name = 'Orbit ' + (i + 1) + ' | ' + c;
            layer.threeDLayer = true;
            layer.parent = rig;
            text = layer.property('ADBE Text Properties').property('ADBE Text Document');
            doc = text.value;
            doc.resetCharStyle();
            doc.fontSize = 42;
            doc.applyStroke = false;
            doc.applyFill = true;
            doc.fillColor = c === '+' ? [0.27, 1, 0.84] : [1, 0.96, 0.86];
            text.setValue(doc);
            bounds = layer.sourceRectAtTime(0, false);
            tr = xf(layer);
            tr.property('ADBE Anchor Point').setValue([bounds.left + bounds.width / 2, bounds.top + bounds.height / 2, 0]);
            tr.property('ADBE Rotate Y').setValue(deg);
            // Linear character weight is the equivalent of Ramp Up.
            keys(tr.property('ADBE Position'), [x, low * (0.5 - u), z], [x, high * (0.5 - u), z]);
        }
        keys(xf(rig).property('ADBE Rotate Y'), 0, -315);
        keys(xf(rig).property('ADBE Position'), [480, 318, 0], [480, 245, 0]);
        var camera = comp.layers.addCamera('View | slight elevation', [480, 270]);
        camera.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        xf(camera).property('ADBE Anchor Point').setValue([480, 270, 0]);
        xf(camera).property('ADBE Position').setValue([480, 190, -1170]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1100);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
