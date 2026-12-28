(function () {
    app.beginUndoGroup('Glass Slice - Transit');
    try {
        var columns = 31, peakJitter = 1.51, speed = 2, overlay = 42;
        var shiftPx = 24; // Set to 0 to omit the demo-only displacement pass.
        var W = 1920, H = 1080, period = 200, duration = 5, fps = 25;
        var items = app.project.items;
        var makeComp = function (name, width) {
            return items.addComp('Glass / ' + name, width, H, 1, duration, fps);
        };
        var transform = function (layer, key) {
            return layer.property('ADBE Transform Group').property(key);
        };
        var effect = function (layer, id) {
            var stack = layer.property('ADBE Effect Parade');
            if (!stack.canAddProperty(id)) {
                throw new Error('Missing AE effect: ' + id);
            }
            var index = stack.addProperty(id).propertyIndex;
            return layer.property('ADBE Effect Parade').property(index);
        };
        var ramp = function (layer, from, to, a, b) {
            var fx = effect(layer, 'ADBE Ramp');
            fx.property('ADBE Ramp-0001').setValue(from);
            fx.property('ADBE Ramp-0002').setValue(a);
            fx.property('ADBE Ramp-0003').setValue(to);
            fx.property('ADBE Ramp-0004').setValue(b);
            fx.property('ADBE Ramp-0005').setValue(1);
        };
        var envelope = function (prop, peak) {
            prop.setValueAtTime(0.4, 0);
            prop.setValueAtTime(1.6, peak);
            prop.setValueAtTime(3.2, peak);
            prop.setValueAtTime(4.4, 0);
        };

        // Map: one left-white, right-black sawtooth period.
        var stripe = makeComp('01 Stripe', period);
        var black = [0, 0, 0];
        var base = stripe.layers.addSolid(black, 'Ramp', period, H, 1, duration);
        ramp(base, [period, H / 2], [0, H / 2], [0, 0, 0, 1], [1, 1, 1, 1]);

        // Expand in source pixels, then scale. Center a seam for even counts.
        var tiles = makeComp('02 Tiles', W);
        var unit = tiles.layers.add(stripe);
        var pitch = W / columns;
        var margin = Math.ceil(columns / 2) * period;
        var rep = effect(unit, 'CC RepeTile');
        rep.property('CC RepeTile-0001').setValue(Math.max(3508, margin));
        rep.property('CC RepeTile-0002').setValue(Math.max(4334, margin));
        rep.property('CC RepeTile-0005').setValue(1);
        rep.property('CC RepeTile-0006').setValue(0);
        transform(unit, 'ADBE Scale').setValue([100 * pitch / period, 100]);
        transform(unit, 'ADBE Position').setValue([W / 2 + (columns % 2 ? 0 : pitch / 2), H / 2]);

        var map = makeComp('03 Jitter', W);
        map.layers.addSolid(black, 'Gap fill', W, H, 1, duration);
        var cards = map.layers.add(tiles);
        var wipe = effect(cards, 'APC CardWipeCam');
        wipe.property('APC CardWipeCam-0002').setValue(0);
        wipe.property('APC CardWipeCam-0006').setValue(cards.index);
        wipe.property('APC CardWipeCam-0008').setValue(1);
        wipe.property('APC CardWipeCam-0010').setValue(1);
        wipe.property('APC CardWipeCam-0012').setValue(columns);
        // Gradient Layer stays on this layer; the default flip order does not use it.
        envelope(wipe.property('APC CardWipeCam-0074'), peakJitter);
        wipe.property('APC CardWipeCam-0076').setValue(speed);
        wipe.property('APC CardWipeCam-0078').setValue(0);
        wipe.property('APC CardWipeCam-0082').setValue(0);
        if (wipe.property('APC CardWipeCam-0010').value !== 1 ||
                wipe.property('APC CardWipeCam-0012').value !== columns) {
            throw new Error('Card Wipe: expected independent rows and columns');
        }

        // Replaceable plate. Curves and thin diagonal rails show actual sampling offsets.
        var art = makeComp('Input - Transit', W);
        var sky = art.layers.addSolid(black, 'Indigo to lagoon', W, H, 1, duration);
        ramp(sky, [790, 0], [1130, H], [0.045, 0.052, 0.21, 1], [0.02, 0.54, 0.62, 1]);
        var draw = function (name, ellipse, w, h, color, stroke, angle, x, y, dx, dy) {
            var layer = art.layers.addShape();
            layer.name = name;
            var root = layer.property('ADBE Root Vectors Group');
            var kind = ellipse ? 'Ellipse' : 'Rect';
            root.addProperty('ADBE Vector Shape - ' + kind);
            root.property(1).property('ADBE Vector ' + kind + ' Size').setValue([w, h]);
            var paint = stroke ? 'Stroke' : 'Fill';
            root.addProperty('ADBE Vector Graphic - ' + paint);
            root.property(2).property('ADBE Vector ' + paint + ' Color').setValue(color);
            if (stroke) {
                root.property(2).property('ADBE Vector Stroke Width').setValue(stroke);
            }
            transform(layer, 'ADBE Anchor Point').setValue([0, 0]);
            transform(layer, 'ADBE Rotate Z').setValue(angle);
            var pos = transform(layer, 'ADBE Position');
            if (dx || dy) {
                pos.setValueAtTime(0, [x, y]);
                pos.setValueAtTime(duration - 1 / fps, [x + dx, y + dy]);
            } else {
                pos.setValue([x, y]);
            }
        };
        var ice = [0.67, 1, 0.95, 1], cream = [1, 0.93, 0.72, 1];
        var ink = [0.04, 0.09, 0.26, 1], aqua = [0.06, 0.87, 0.85, 1];
        draw('Orbit - far', true, 2210, 835, aqua, 6, -21, 960, 540, 0, 0);
        draw('Orbit - near', true, 2060, 760, ice, 11, -21, 960, 540, 0, 0);
        draw('Solar rim', true, 780, 780, cream, 8, 0, 420, 670, 1080, -260);
        draw('Solar disc', true, 710, 710, [1, 0.21, 0.29, 1], 0, 0, 420, 670, 1080, -260);
        draw('Amber', true, 608, 608, [1, 0.58, 0.15, 1], 0, 0, 398, 630, 1080, -260);
        draw('Core', true, 430, 430, cream, 0, 0, 358, 565, 1080, -260);
        draw('Eclipse', true, 430, 430, ink, 0, 0, 1540, 276, -1160, 528);
        draw('Moon', true, 328, 328, aqua, 0, 0, 1576, 256, -1160, 528);
        draw('Rail', false, 2400, 36, ink, 0, -21, 960, 760, 0, 0);
        draw('Glint', false, 2400, 10, ice, 0, -21, 960, 805, 0, 0);
        draw('Satellite', true, 92, 92, cream, 0, 0, 180, 1070, 1560, -599);

        var comp = makeComp('04 Glass Slice', W);
        comp.layers.addSolid([0.025, 0.04, 0.12], 'Underlay', W, H, 1, duration);
        var image = comp.layers.add(art);
        var ridges = comp.layers.add(map);
        ridges.blendingMode = BlendingMode.OVERLAY;
        transform(ridges, 'ADBE Opacity').setValue(overlay);
        if (shiftPx !== 0) {
            var shift = effect(image, 'ADBE Displacement Map');
            shift.property('ADBE Displacement Map-0001').setValue(ridges.index);
            envelope(shift.property('ADBE Displacement Map-0003'), shiftPx);
            shift.property('ADBE Displacement Map-0005').setValue(0);
            shift.property('ADBE Displacement Map-0007').setValue(1);
            shift.property('ADBE Displacement Map-0008').setValue(0);
        }
        var blob = effect(image, 'CC Blobbylize');
        blob.property('CC Blobbylize-0002').setValue(ridges.index);
        blob.property('CC Blobbylize-0003').setValue(6);
        blob.property('CC Blobbylize-0004').setValue(7.8);
        blob.property('CC Blobbylize-0005').setValue(1);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
