(function () {
    app.beginUndoGroup('Spiral film | local tear');
    try {
        var fps = 25, duration = 5, hitFrame = 50, holdFrame = 9;
        var pitch = 23, radius = 104, repeats = 24;
        var hit = hitFrame / fps, hold = holdFrame / fps;
        var w = 1280, h = 800, items = app.project.items;
        var folder = items.addFolder('Spiral film | Sun pass');
        var ink = [0.035, 0.095, 0.17], ivory = [1, 0.94, 0.81];

        function scene(name, width, height, seconds) {
            var c = items.addComp(name, width, height, 1, seconds, fps);
            c.parentFolder = folder;
            return c;
        }
        function tr(layer, id) {
            return layer.property('ADBE Transform Group').property(id);
        }
        function effect(layer, id) {
            var stack = layer.property('ADBE Effect Parade');
            stack.addProperty(id);
            return stack.property(id);
        }
        function polygon(points) {
            var p = new Shape(), zero = [], i;
            for (i = 0; i < points.length; i++) { zero.push([0, 0]); }
            p.vertices = points;
            p.inTangents = zero;
            p.outTangents = zero;
            p.closed = true;
            return p;
        }
        function contents(layer) {
            return layer.property('ADBE Root Vectors Group');
        }
        function drawing(c, name, x, y) {
            var layer = c.layers.addShape();
            layer.name = name;
            tr(layer, 'ADBE Position').setValue([x, y]);
            return layer;
        }
        function fill(layer, rgb) {
            var paint = contents(layer).addProperty('ADBE Vector Graphic - Fill');
            paint.property('ADBE Vector Fill Color').setValue(rgb);
        }
        function ridge(c, title, points, color) {
            var l = drawing(c, title, 0, 0);
            var path = contents(l).addProperty('ADBE Vector Shape - Group');
            path.property('ADBE Vector Shape').setValue(polygon(points));
            fill(l, color);
        }
        function cut(layer, points, mode) {
            var mask = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            mask.maskMode = mode;
            mask.inverted = false;
            mask.property('ADBE Mask Shape').setValue(polygon(points));
        }

        // One illustrated exposure, with a clear gutter between successive prints.
        var cell = scene('01 | Exposure', 300, 204, duration);
        ridge(cell, 'Night', [[7,0],[293,0],[293,204],[7,204]], ink);
        var sun = drawing(cell, 'Apricot sun', 184, 92);
        contents(sun).addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([134,134]);
        fill(sun, [1,0.42,0.19]);
        ridge(cell, 'Far ridge', [[7,158],[94,46],[204,172],[256,109],[293,141],[293,204],[7,204]], [0.1,0.55,0.64]);
        ridge(cell, 'Snow', [[62,87],[94,46],[134,92],[105,80],[93,92],[86,77]], ivory);
        ridge(cell, 'Near ridge', [[7,171],[68,135],[108,164],[225,100],[293,158],[293,204],[7,204]], [0.04,0.23,0.34]);

        var strip = scene('02 | Perforated film', 2100, 330, duration);
        var base = strip.layers.addSolid(ivory, 'Warm stock', 2100, 330, 1, duration);
        var holes = drawing(strip, 'Twin rows | 28 pairs', 37.5, 165);
        var i, rect;
        for (i = -1; i <= 1; i += 2) {
            rect = contents(holes).addProperty('ADBE Vector Shape - Rect');
            rect.property('ADBE Vector Rect Size').setValue([40, 32]);
            rect.property('ADBE Vector Rect Position').setValue([0, i * 134]);
            rect.property('ADBE Vector Rect Roundness').setValue(4);
        }
        fill(holes, ink);
        var rep = contents(holes).addProperty('ADBE Vector Filter - Repeater');
        rep.property('ADBE Vector Repeater Copies').setValue(28);
        rep.property('ADBE Vector Repeater Transform').property('ADBE Vector Repeater Position').setValue([75,0]);
        base.setTrackMatte(holes, TrackMatteType.ALPHA_INVERTED);
        holes.enabled = false;
        var print = strip.layers.add(cell);
        var tile = effect(print, 'CC RepeTile');
        tile.property('CC RepeTile-0001').setValue(900);
        tile.property('CC RepeTile-0002').setValue(900);

        // Collapse the diagonal transform into transparent pixels BEFORE cylindrical mapping.
        var map = scene('03 | Diagonal map', w, h, duration);
        var film = map.layers.add(strip);
        tr(film, 'ADBE Scale').setValue([60,60]);
        tr(film, 'ADBE Rotate Z').setValue(pitch);
        var spiral = scene('04 | Single turn', w, h, duration);
        var cyl = effect(spiral.layers.add(map), 'CC Cylinder');
        cyl.property('CC Cylinder-0002').setValue(radius);
        cyl.property('CC Cylinder-0013').setValue(1);
        cyl.property('CC Cylinder-0021').setValue(66);
        cyl.property('CC Cylinder-0023').setValue(22);
        var yaw = cyl.property('CC Cylinder-0010');
        yaw.setValueAtTime(0, -76);
        yaw.setValueAtTime(hit, 0);
        yaw.setTemporalEaseAtKey(2, [new KeyframeEase(0, 60)], [new KeyframeEase(0, 33)]);

        // Sample the parked cylinder on both branches. Bake the patch's alpha before Shatter.
        var seam = [[290,0],[990,0],[990,252],[762,268],[724,239],[670,288],
                    [623,254],[564,302],[519,269],[452,310],[290,294]];
        var simLength = hold + 2 / fps;
        var patch = scene('05 | Upper tip alpha', w, h, simLength);
        var tip = patch.layers.add(spiral);
        tip.startTime = -hit;
        tip.inPoint = 0;
        tip.outPoint = simLength;
        cut(tip, seam, MaskMode.ADD);
        var tear = scene('06 | Short simulation', w, h, simLength);
        var rest = tear.layers.add(spiral);
        rest.startTime = -hit;
        rest.inPoint = 0;
        rest.outPoint = simLength;
        cut(rest, seam, MaskMode.SUBTRACT);
        var fx = effect(tear.layers.add(patch), 'APC Shatter');
        fx.property('APC Shatter-0002').setValue(1); // View: Rendered
        // Keep the built-in pattern. Glass is an optional menu choice, not an inferred ID.
        fx.property('APC Shatter-0010').setValue(repeats);
        fx.property('APC Shatter-0012').setValue(-28);
        fx.property('APC Shatter-0016').setValue(0);
        fx.property('APC Shatter-0024').setValue([640,184]);
        fx.property('APC Shatter-0028').setValue(0.36);
        fx.property('APC Shatter-0030').setValue(5);
        fx.property('APC Shatter-0040').setValue(0.43);
        fx.property('APC Shatter-0044').setValue(0.64);
        fx.property('APC Shatter-0046').setValue(1);
        fx.property('APC Shatter-0050').setValue(3);
        fx.property('APC Shatter-0052').setValue(287);
        fx.property('APC Shatter-0110').setValue(1);
        fx.property('APC Shatter-0112').setValue(0);

        var comp = scene('Spiral film | Sun pass', w, 720, duration);
        comp.layers.addSolid([0.018,0.034,0.073], 'Midnight', w, 720, 1, duration);
        var intact = comp.layers.add(spiral);
        intact.outPoint = hit;
        tr(intact, 'ADBE Scale').setValueAtTime(0, [78,78]);
        tr(intact, 'ADBE Scale').setValueAtTime(hit, [87,87]);
        var broken = comp.layers.add(tear);
        broken.startTime = hit;
        broken.timeRemapEnabled = true;
        broken.outPoint = duration;
        var clock = broken.property('ADBE Time Remapping');
        clock.removeKey(2);
        clock.setValueAtTime(hit, 0);
        clock.setValueAtTime(hit + 1.2, hold);
        clock.setInterpolationTypeAtKey(clock.numKeys, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.HOLD);
        tr(broken, 'ADBE Scale').setValueAtTime(hit, [87,87]);
        tr(broken, 'ADBE Scale').setValueAtTime(duration, [92,92]);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
