(function () {
    app.beginUndoGroup('Meridian - radial spectrum');
    try {
        var W = 1920, H = 1080, X = W / 2, Y = H / 2, D = 5, FPS = 25;
        var BANDS = 263, SIDE = 0, HEIGHT = 8160, FOV = 137.4; // 0: choose the outward side
        var GRID_SCALE = 73, ARC_RADIUS = 540 * 0.54, DEMO_GAIN = 1;
        var PI = Math.PI, TAU = PI * 2, white = [1, 1, 1];
        var source = null, i, item;
        for (i = 1; i <= app.project.numItems; i++) {
            item = app.project.item(i);
            if (item instanceof FootageItem && item.name === 'INPUT_AUDIO' &&
                    item.hasAudio && !item.footageMissing) {
                source = item;
                break;
            }
        }
        var makeComp = function (name) {
            return app.project.items.addComp('Meridian | ' + name, W, H, 1, D, FPS);
        };
        var comp = makeComp(source ? 'Spectrum' : 'Silent study');
        var flat = makeComp(source ? 'Linear - INPUT_AUDIO' : 'Linear - drawn bars');
        var ring = makeComp('Feathered annulus');
        var tr = function (layer, prop) { return layer.property('ADBE Transform Group').property(prop); };
        var effect = function (layer, id) { return layer.property('ADBE Effect Parade').addProperty(id); };
        var key = function (prop, times, values) {
            var j;
            for (j = 0; j < times.length; j++) {
                prop.setValueAtTime(times[j], values[j]);
                prop.setInterpolationTypeAtKey(j + 1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            }
        };
        var path = function (points, closed, ins, outs) {
            var p = new Shape(), zeros = [], j;
            for (j = 0; j < points.length; j++) { zeros.push([0, 0]); }
            p.vertices = points;
            p.inTangents = ins || zeros;
            p.outTangents = outs || zeros;
            p.closed = closed;
            return p;
        };
        var box = function (y1, y2) { return path([[0, y1], [W, y1], [W, y2], [0, y2]], true); };
        var mask = function (layer, shape, mode) {
            var m = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.maskMode = mode;
            m.property('ADBE Mask Shape').setValue(shape);
            return m;
        };
        var vector = function (parent, name) {
            var layer = parent.layers.addShape();
            layer.name = name;
            tr(layer, 'ADBE Anchor Point').setValue([0, 0]);
            tr(layer, 'ADBE Position').setValue([X, Y]);
            return layer;
        };
        var contents = function (layer) { return layer.property('ADBE Root Vectors Group'); };
        var addPath = function (layer, shape) {
            var v = contents(layer).addProperty('ADBE Vector Shape - Group');
            v.property('ADBE Vector Shape').setValue(shape);
        };
        var stroke = function (layer, width, gray) {
            var s = contents(layer).addProperty('ADBE Vector Graphic - Stroke');
            s.property('ADBE Vector Stroke Color').setValue([gray, gray, gray, 1]);
            s.property('ADBE Vector Stroke Width').setValue(width);
            return s;
        };
        var bg = comp.layers.addSolid([0, 0, 0], 'Graphite', W, H, 1, D);
        var ramp = effect(bg, 'ADBE Ramp');
        ramp.property(5).setValue(2);
        ramp.property(1).setValue([X, Y + 65]);
        ramp.property(2).setValue([0.079, 0.086, 0.104, 1]);
        ramp.property(3).setValue([X + 780, Y + 65]);
        ramp.property(4).setValue([0.008, 0.009, 0.014, 1]);

        // Calibrate with the future matte, before adding audio or optics. Only
        // Rect to Polar sends one entire horizontal edge to the centre.
        var disk = ring.layers.addSolid(white, 'Add / subtract', W, H, 1, D);
        var outer = mask(disk, box(0, H / 8), MaskMode.ADD);
        var rays = comp.layers.add(ring);
        var tint = effect(rays, 'ADBE Tint');
        tint.property(3).setValue(100);
        var polar = effect(rays, 'ADBE Polar Coordinates');
        polar.property(1).setValue(polar.property(1).maxValue);
        var test = tr(bg, 'ADBE Opacity');
        var measure = function (type, top) {
            outer.property('ADBE Mask Shape').setValue(top ? box(0, H / 8) : box(H * 7 / 8, H));
            polar.property(2).setValue(type);
            test.expression = '100*thisComp.layer(' + rays.index + ').sampleImage([960,540],[14,14],true,0)[3]';
            var alpha = test.valueAtTime(0, false);
            if (test.expressionError) { throw new Error(test.expressionError); }
            test.expression = '';
            return alpha;
        };
        var best = 0, rectToPolar = 0, outward = 0, delta;
        for (i = 1; i <= 2; i++) {
            delta = measure(i, true) - measure(i, false);
            if (Math.abs(delta) > best) {
                best = Math.abs(delta);
                rectToPolar = i;
                outward = delta > 0 ? 1 : -1;
            }
        }
        if (best < 50) { throw new Error('Polar calibration: no horizontal edge mapped to the centre.'); }
        polar.property(2).setValue(rectToPolar);
        rays.replaceSource(flat, false);
        rays.name = 'Radial | Rect to Polar ' + rectToPolar;
        var optics = effect(rays, 'ADBE Optics Compensation');
        optics.property(1).setValue(FOV);
        optics.property(2).setValue(1);
        optics.property(4).setValue([X, Y]);

        if (source) {
            // A rises above a left-to-right baseline; B extends below it.
            if (SIDE === 0) { SIDE = outward > 0 ? 2 : 1; }
            // Reference only the existing footage. Neither picture nor sound is passed through.
            var audio = flat.layers.add(source);
            audio.audioEnabled = false;
            if (source.hasVideo) { audio.enabled = false; }
            var generator = flat.layers.addSolid(white, 'Digital | side ' + SIDE, W, H, 1, D);
            var spec = effect(generator, 'ADBE AudSpect');
            spec.property(1).setValue(audio.index);
            spec.property(2).setValue([4, Y]);
            spec.property(3).setValue([1914, Y]);
            spec.property(6).setValue(20);
            spec.property(7).setValue(2000);
            spec.property(8).setValue(BANDS);
            spec.property(9).setValue(HEIGHT);
            spec.property(10).setValue(90);
            spec.property(12).setValue(3);
            spec.property(13).setValue(0);
            spec.property(14).setValue([1, 1, 1, 1]);
            spec.property(15).setValue([0.76, 0.8, 0.88, 1]);
            spec.property(20).setValue(1);
            spec.property(21).setValue(SIDE);
            spec.property(23).setValue(0);
        } else {
            // A single editable, open comb path. No waveform, sound or audio data.
            var comb = vector(flat, 'Silent | travelling crests');
            var shapeProp = contents(comb).addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape');
            var frame, phase, pts, a, x, h, crest, grain, pulse;
            for (frame = 0; frame <= 125; frame += 5) {
                phase = TAU * frame / 125;
                pulse = 0.36 + 0.64 * Math.pow(Math.cos(phase * 1.25), 8);
                pts = [];
                for (i = 0; i < BANDS; i++) {
                    a = TAU * i / BANDS;
                    x = 4 - X + i * 1910 / (BANDS - 1);
                    crest = Math.pow(0.5 + 0.5 * Math.cos(3 * a - 2 * phase), 5);
                    grain = 0.5 + 0.5 * Math.cos(89 * a + 1.7 * Math.sin(23 * a + 3 * phase));
                    h = 15 + 16 * grain + 28 * Math.pow(Math.cos(7 * a + phase), 6);
                    h += (65 + 176 * pulse) * crest * (0.32 + 0.68 * grain);
                    pts.push([x, 0], [x, outward * h * DEMO_GAIN], [x, 0]);
                }
                shapeProp.setValueAtTime(frame / FPS, path(pts, false));
            }
            stroke(comb, 3.6, 0.96);
        }

        var k = 0.55228475 * Y;
        var circle = path([[X, 0], [X + Y, Y], [X, H], [X - Y, Y]], true,
            [[-k, 0], [0, -k], [k, 0], [0, k]], [[k, 0], [0, k], [-k, 0], [0, -k]]);
        outer.property('ADBE Mask Shape').setValue(circle);
        var inner = mask(disk, circle, MaskMode.SUBTRACT);
        inner.property('ADBE Mask Feather').setValue([196, 196]);
        inner.property('ADBE Mask Offset').setValue(-98);
        var lower = function (name) {
            var l = comp.layers.add(ring);
            l.name = name;
            mask(l, box(Y, H), MaskMode.ADD);
            tr(l, 'ADBE Scale').setValue([GRID_SCALE, GRID_SCALE]);
            return l;
        };
        var mist = lower('Soft underlight');
        key(tr(mist, 'ADBE Opacity'), [0, 1, 2, 3, 4, 5], [43, 21, 49, 21, 43, 21]);
        var matte = lower('Alpha | lower half');
        var mesh = comp.layers.addSolid(white, 'Grid | 8.4 px', W, H, 1, D);
        tr(mesh, 'ADBE Scale').setValue([GRID_SCALE, GRID_SCALE]);
        var grid = effect(mesh, 'ADBE Grid');
        // Default Corner Point mode; use equal offsets and an explicit alpha matte.
        grid.property(1).setValue([X, Y]);
        grid.property(3).setValue([X + 8.4, Y + 8.4]);
        grid.property(6).setValue(1);
        mesh.setTrackMatte(matte, TrackMatteType.ALPHA);
        matte.enabled = false;

        // Open lower semicircle: the ends are exactly on the horizontal diameter.
        var arc = vector(comp, 'Inner crescent | taper');
        var r = ARC_RADIUS, t = r * 0.55228475;
        addPath(arc, path([[-r, 0], [0, r], [r, 0]], false,
            [[0, 0], [-t, 0], [0, t]], [[0, t], [t, 0], [0, 0]]));
        var line = stroke(arc, 3.9, 1);
        var taper = line.property('ADBE Vector Stroke Taper');
        if (taper && taper.property('ADBE Vector Taper Start Length') &&
                taper.property('ADBE Vector Taper End Length') && taper.property('ADBE Vector Taper Start Width') &&
                taper.property('ADBE Vector Taper End Width')) {
            taper.property('ADBE Vector Taper Start Length').setValue(50);
            taper.property('ADBE Vector Taper End Length').setValue(50);
            taper.property('ADBE Vector Taper Start Width').setValue(0);
            taper.property('ADBE Vector Taper End Width').setValue(0);
        } else {
            // Hosts without the native taper group: outline both sides of the same arc.
            arc.name = 'Inner crescent | outlined';
            line.enabled = false;
            var edge = [], angle, radius;
            for (i = 0; i < 360; i++) {
                angle = (i <= 180 ? i : 360 - i) * PI / 180;
                radius = r + (i <= 180 ? 1.95 : -1.95) * Math.sin(angle);
                edge.push([radius * Math.cos(angle), radius * Math.sin(angle)]);
            }
            contents(arc).property(1).property('ADBE Vector Shape').setValue(path(edge, true));
            contents(arc).addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([1, 1, 1, 1]);
        }

        // Two fine moving marks across the negative space, clear of the grid.
        var orbit = vector(comp, 'Twin markers | orbit');
        for (i = 0; i < 2; i++) {
            r = (i ? -1 : 1) * 251;
            addPath(orbit, path([[r, -22], [r, 22]], false, [[0, 0], [2.57 * (i ? -1 : 1), -14.6]],
                [[2.57 * (i ? -1 : 1), 14.6], [0, 0]]));
        }
        stroke(orbit, 2, 0.8);
        key(tr(orbit, 'ADBE Rotate Z'), [0, D], [0, 180]);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
