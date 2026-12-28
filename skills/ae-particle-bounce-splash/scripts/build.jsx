(function(){
    app.beginUndoGroup('Bounce Splash - double impact');
    try {
        var fps = 25, duration = 5, ground = 410, radius = 30;
        var hits = [16, 84], sites = [[694, ground - radius, 65], [266, ground - radius, -50]];
        var cyan = [0.16, 0.84, 1], ice = [0.84, 1, 1];
        var comp = app.project.items.addComp('27 | Twin landings', 960, 540, 1, duration, fps);
        var layers = comp.layers;
        function tr(layer, name) {
            return layer.property('ADBE Transform Group').property('ADBE ' + name);
        }
        function plane(layer, point) {
            layer.threeDLayer = true;
            tr(layer, 'Position').setValue(point);
            tr(layer, 'Rotate X').setValue(-90);
        }
        function shapes(name) {
            var layer = layers.addShape();
            layer.name = name;
            tr(layer, 'Anchor Point').setValue([0, 0]);
            return layer;
        }
        function primitive(layer, ellipse, xy, size, rgb, width) {
            var root = layer.property('ADBE Root Vectors Group');
            var group = root.addProperty('ADBE Vector Group').property('ADBE Vectors Group');
            var kind = ellipse ? 'Ellipse' : 'Rect';
            var path = group.addProperty('ADBE Vector Shape - ' + kind);
            path.property('ADBE Vector ' + kind + ' Size').setValue(size);
            path.property('ADBE Vector ' + kind + ' Position').setValue(xy);
            var paint = width ? 'Stroke' : 'Fill';
            var style = group.addProperty('ADBE Vector Graphic - ' + paint);
            style.property('ADBE Vector ' + paint + ' Color').setValue(rgb);
            if (width) { style.property('ADBE Vector Stroke Width').setValue(width); }
        }
        function keys(p, frames, values) {
            var i;
            for (i = 0; i < frames.length; i++) { p.setValueAtTime(frames[i] / fps, values[i]); }
        }
        function corner(p, k, incoming, outgoing, entry, exit) {
            var n = p.keyInSpatialTangent(k).length;
            p.setSpatialAutoBezierAtKey(k, false);
            p.setSpatialContinuousAtKey(k, false);
            p.setSpatialTangentsAtKey(k, incoming.slice(0, n), outgoing.slice(0, n));
            p.setInterpolationTypeAtKey(k, KeyframeInterpolationType.BEZIER, KeyframeInterpolationType.BEZIER);
            p.setTemporalContinuousAtKey(k, false);
            p.setTemporalEaseAtKey(k, [new KeyframeEase(entry, 33)], [new KeyframeEase(exit, 33)]);
        }
        function ring(site, frame, index) {
            var wave = shapes('Shock ring ' + index);
            primitive(wave, true, [0, 0], [220, 220], cyan, 2.3);
            plane(wave, [site[0], ground - 2, site[2]]);
            keys(tr(wave, 'Scale'), [frame, frame + 5, frame + 21], [[20,20,100], [96,96,100], [162,162,100]]);
            keys(tr(wave, 'Opacity'), [frame - 1, frame, frame + 5, frame + 21], [0,100,65,0]);
        }
        var bg = layers.addSolid([0.012, 0.028, 0.073], 'Midnight', 960, 540, 1, duration);
        var floor = layers.addSolid([0.026,0.076,0.141], 'Deck | collider', 1440, 960, 1, duration);
        plane(floor, [480,ground,0]);
        var grid = shapes('Grid | visual only'), i;
        for (i = -12; i <= 12; i++) {
            primitive(grid, false, [60*i,0], [1.2,960], [0.062,0.255,0.37], 0);
        }
        for (i = -8; i <= 8; i++) {
            primitive(grid, false, [0,60*i], [1440,1.2], [0.062,0.255,0.37], 0);
        }
        plane(grid, [480,ground - 1,0]);
        ring(sites[0], hits[0], 1);
        ring(sites[1], hits[1], 2);
        var cam = layers.addCamera('Deck view', [480,270]);
        tr(cam, 'Position').setValue([320,-105,-1120]);
        tr(cam, 'Anchor Point').setValue([480,255,0]);
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1120);
        var ball = shapes('Orb');
        primitive(ball, true, [0,0], [60,60], cyan, 0);
        primitive(ball, true, [-3,-4], [53,53], ice, 0);
        primitive(ball, true, [-10,-12], [18,18], [1,1,1], 0);
        ball.threeDLayer = true;
        ball.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        var pos = tr(ball, 'Position'), zero = [0,0,0];
        keys(pos, [0,hits[0],50,hits[1],124], [[752,88,80],sites[0],[488,95,5],sites[1],[105,163,-65]]);
        corner(pos, 1, zero, [-28,24,0], 0, 130);
        corner(pos, 2, [15,-120,4], [-62,-183,-20], 840, 550);
        corner(pos, 3, [73,0,19], [-73,0,-19], 130, 130);
        corner(pos, 4, [68,-182,18], [-34,-143,-8], 550, 420);
        corner(pos, 5, [61,0,0], zero, 55, 0);

        // Keep the effect carrier 2D. Bounce uses the actual deck layer index.
        var fx = layers.addSolid([0,0,0], 'Two pulses | Particular', 960, 540, 1, duration);
        fx.blendingMode = BlendingMode.ADD;
        var stack = fx.property('ADBE Effect Parade');
        var part = stack.addProperty('tc Particular');
        function field(id) { return part.property('tc Particular-' + id); }
        field('0782').setValue(1);
        field('0581').expression = 'thisComp.layer("Orb").transform.position + [0,14,0]';
        field('0011').setValue(264);
        field('0012').setValue(24);
        field('0013').setValue(20);
        field('0002').setValue(1.28);
        field('0065').setValue(24);
        field('0027').setValue(4.5);
        field('0074').setValue(64);
        field('0029').setValue(24);
        field('0070').setValue([0.25,0.82,1,1]);
        field('0017').setValue(514);
        field('0690').setValue(1);
        field('0123').setValue(floor.index);
        field('0124').setValue(1);
        field('0125').setValue(1);
        field('0121').setValue(30);
        field('0145').setValue(30);
        field('0122').setValue(15);
        var rate = field('0146');
        for (i = 0; i < hits.length; i++) {
            var h = hits[i], amount = i === 0 ? 400 : 500;
            keys(rate, [h-3,h-2,h+2,h+3], [0,amount,amount,0]);
        }
        for (i = 1; i <= rate.numKeys; i++) {
            rate.setInterpolationTypeAtKey(i, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
        }
        stack.addProperty('ADBE Glo2');
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
