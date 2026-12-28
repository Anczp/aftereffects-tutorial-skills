(function () {
    app.beginUndoGroup('Impact - Slipstream');
    try {
        var W = 1280, H = 720, fps = 25, duration = 5;
        var stripeHeight = 7, peak = 120, blendPercent = 38;
        // Start frame and exclusive end frame. The middle hit is held for inspection.
        var hits = [[20, 25], [50, 66], [96, 102]];
        function scene(name) {
            return app.project.items.addComp('Impact / ' + name, W, H, 1, duration, fps);
        }
        function effect(layer, id) {
            var i = layer.property('ADBE Effect Parade').addProperty(id).propertyIndex;
            return layer.property('ADBE Effect Parade').property(i);
        }
        function polygon(points) {
            var path = new Shape(), tangents = [], i;
            for (i = 0; i < points.length; i++) { tangents.push([0, 0]); }
            path.vertices = points;
            path.inTangents = tangents;
            path.outTangents = tangents;
            path.closed = true;
            return path;
        }
        function piece(target, name, color, points, circle) {
            var layer = target.layers.addShape();
            layer.name = name;
            var t = layer.property('ADBE Transform Group');
            t.property('ADBE Anchor Point').setValue([0, 0]);
            t.property('ADBE Position').setValue([0, 0]);
            var root = layer.property('ADBE Root Vectors Group');
            if (circle) {
                var disk = root.addProperty('ADBE Vector Shape - Ellipse');
                disk.property('ADBE Vector Ellipse Size').setValue([circle[2], circle[2]]);
                disk.property('ADBE Vector Ellipse Position').setValue([circle[0], circle[1]]);
            } else {
                root.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(polygon(points));
            }
            layer.property('ADBE Root Vectors Group').addProperty('ADBE Vector Graphic - Fill')
                .property('ADBE Vector Fill Color').setValue(color);
        }
        var art = scene('01 Fold'), source = scene('02 Colour');
        var ink = [0.035, 0.055, 0.14], blue = [0.13, 0.23, 0.57], flame = [1, 0.23, 0.105];
        var paper = [1, 0.96, 0.84], gold = [1, 0.79, 0.16], ice = [0.31, 0.88, 0.95];
        source.layers.addSolid(paper, 'Warm paper', W, H, 1, duration);
        piece(source, 'Orbit', ink, null, [623, 356, 582]);
        piece(source, 'Orbit inset', paper, null, [623, 356, 578]);
        piece(source, 'Solar disc', flame, null, [623, 356, 510]);
        piece(source, 'Satellite', ink, null, [869, 199, 26]);
        piece(source, 'Satellite', ink, null, [376, 511, 14]);
        piece(art, 'Trailing edge', blue, [[86,451],[554,297],[500,382]]);
        piece(art, 'Long fold', ink, [[143,512],[612,135],[572,320],[1115,155],[618,601],[668,393]]);
        piece(art, 'Upper facet', ice, [[143,512],[612,135],[515,306]]);
        piece(art, 'Inner fold', blue, [[515,306],[612,135],[572,320],[484,397]]);
        piece(art, 'Lower facet', blue, [[618,601],[751,349],[1115,155]]);
        piece(art, 'Light edge', paper, [[618,601],[751,349],[719,423]]);
        piece(art, 'Split', gold, [[275,477],[742,284],[615,368],[959,245],[513,462],[593,382]]);
        piece(art, 'Slash', ink, [[782,493],[1144,291],[928,434]]);
        piece(art, 'Short slash', ink, [[835,502],[1013,423],[948,474]]);
        piece(art, 'Spark', flame, [[938,506],[1047,459],[992,503]]);
        piece(art, 'Upstroke', ink, [[184,352],[414,203],[329,289]]);
        var fold = source.layers.add(art);
        var zoom = fold.property('ADBE Transform Group').property('ADBE Scale');
        zoom.setValueAtTime(0, [86,86]);
        var i, f, end;
        for (i = 0; i < hits.length; i++) {
            f = hits[i][0];
            zoom.setValueAtTime((f - 2) / fps, [94,94]);
            zoom.setValueAtTime(f / fps, [107,107]);
            zoom.setValueAtTime((f + 5) / fps, [100,100]);
        }
        zoom.setValueAtTime(duration, [89,89]);

        var base = scene('03 Grey'), grey = base.layers.add(source);
        effect(grey, 'ADBE Tint').property(3).setValue(100);
        var cc = effect(grey, 'CC Threshold');
        cc.property(1).setValue(0.5);
        cc.property(2).setValue(1);
        cc.property(3).setValue(0);
        var blend = cc.property(4);
        blend.setValue(blend.hasMax && blend.maxValue === 1 ? blendPercent / 100 : blendPercent);

        var strokes = scene('04 Ink'), patch = strokes.layers.add(base);
        var mask = patch.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
        mask.property('ADBE Mask Shape').setValue(polygon([[374,410],[705,202],[1160,94],[1230,516],[558,659]]));
        effect(patch, 'ADBE Threshold2').property(1).setValue(0.5);
        var extract = effect(patch, 'ADBE Extract');
        // Slot 1 is the histogram, not Channel. Keep the dark end only.
        extract.property(2).setValue(1);
        extract.property(3).setValue(0);
        extract.property(4).setValue(63);

        var map = scene('05 Stripes');
        var field = map.layers.addSolid([0.5,0.5,0.5], 'Anisotropic noise', W, H, 1, duration);
        var noise = effect(field, 'ADBE Fractal Noise');
        noise.property(4).setValue(302);
        noise.property(5).setValue(-37);
        noise.property(9).setValue(0);
        noise.property(11).setValue(816);
        noise.property(12).setValue(stripeHeight);
        noise.property('ADBE Fractal Noise-0023').setValueAtTime(0, 0);
        noise.property('ADBE Fractal Noise-0023').setValueAtTime(duration, 180 * duration);

        var flash = scene('06 Impact');
        var driver = flash.layers.add(map);
        driver.enabled = false;
        flash.layers.add(base);
        var top = flash.layers.add(strokes);
        var displace = effect(top, 'ADBE Displacement Map');
        displace.property(1).setValue(driver.index);
        displace.property(2).setValue(1);
        displace.property(4).setValue(2);
        displace.property(5).setValue(0);
        displace.property(7).setValue(0);
        displace.property(8).setValue(1);
        var horizontal = displace.property(3);
        var comp = scene('Slipstream');
        comp.layers.add(source);
        var gate = comp.layers.add(flash).property('ADBE Transform Group').property('ADBE Opacity');
        gate.setValueAtTime(0, 0);
        for (i = 0; i < hits.length; i++) {
            f = hits[i][0];
            end = hits[i][1];
            gate.setValueAtTime(f / fps, 100);
            gate.setValueAtTime(end / fps, 0);
            horizontal.setValueAtTime((f - 1) / fps, 0);
            horizontal.setValueAtTime(f / fps, peak);
            horizontal.setValueAtTime((f + 3) / fps, 48);
            horizontal.setValueAtTime(end / fps, 0);
        }
        for (i = 1; i <= gate.numKeys; i++) {
            gate.setInterpolationTypeAtKey(i, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD);
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
