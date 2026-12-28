(function () {
    app.beginUndoGroup('Cartoon | Twin shutters');
    try {
        var W = 1920, H = 1080, fps = 25, duration = 5;
        var rows = 5, step = 5, stretch = 223, feather = 296;
        var white = [1, 1, 1], coral = [1, 115 / 255, 115 / 255], blue = [109 / 255, 144 / 255, 238 / 255];
        var make = function (name) {
            return app.project.items.addComp('Shutters | ' + name, W, H, 1, duration, fps);
        };
        var solid = function (c, name, rgb) {
            return c.layers.addSolid(rgb, name, W, H, 1, duration);
        };
        var disc = function (c, name, rgb, x, y, r, blur) {
            var layer = solid(c, name, rgb), path = new Shape(), k = r * 0.55228475;
            path.vertices = [[x, y - r], [x + r, y], [x, y + r], [x - r, y]];
            path.inTangents = [[-k, 0], [0, -k], [k, 0], [0, k]];
            path.outTangents = [[k, 0], [0, k], [-k, 0], [0, -k]];
            path.closed = true;
            var masks = layer.property('ADBE Mask Parade');
            masks.addProperty('ADBE Mask Atom');
            masks.property(1).property('ADBE Mask Shape').setValue(path);
            masks.property(1).property('ADBE Mask Feather').setValue([blur, blur]);
            return layer;
        };
        var tint = function (layer, rgb) {
            var fx = layer.property('ADBE Effect Parade');
            fx.addProperty('ADBE Fill');
            fx.property('ADBE Fill').property('ADBE Fill-0002').setValue([rgb[0], rgb[1], rgb[2], 1]);
        };
        var map = make('01 Radial');
        solid(map, 'Opaque black', [0, 0, 0]);
        disc(map, 'Feathered white', white, W / 2, H / 2, 540, feather);

        var core = make('02 Card Wipe');
        var guide = core.layers.add(map);
        guide.enabled = false;
        var face = solid(core, 'Front only', white);
        var effects = face.property('ADBE Effect Parade');
        effects.addProperty('APC CardWipeCam');
        tint(face, white);
        var wipe = effects.property('APC CardWipeCam');
        wipe.property(2).setValue(50);
        wipe.property(4).setValue(1);
        wipe.property(5).setValue(rows);
        wipe.property(6).setValue(2);
        wipe.property(8).setValue(2); // Y
        wipe.property(9).setValue(1); // Forward
        wipe.property(12).setValue(0);
        // Set the order before assigning the layer selector. Bind only after the stack is final.
        var order = wipe.property(10);
        order.setValue(order.maxValue); // Gradient (last menu item)
        wipe.property(3).setValue(0);
        wipe.property(11).setValue(guide.index);
        if (wipe.property(3).value !== 0 || wipe.property(11).value !== guide.index ||
            wipe.property(5).value !== rows || wipe.property(6).value !== 2) {
            throw new Error('Check Card Wipe grid and radial layer binding');
        }
        wipe.property(1).setValuesAtTimes([5 / fps, 45 / fps, 65 / fps, 105 / fps], [100, 0, 0, 100]);

        // Two replaceable shots. Their cut falls inside the fully covered interval.
        var plate = function (night) {
            var c = make(night ? 'A Moonrise' : 'B Sunrise');
            var sky = night ? [0.08, 0.10, 0.26] : [1, 0.75, 0.58];
            solid(c, 'Sky', sky);
            disc(c, 'Halo', night ? [0.15, 0.19, 0.43] : [1, 0.83, 0.62], 960, 498, 403, 0);
            disc(c, 'Orb', night ? [0.83, 0.94, 1] : [1, 0.98, 0.76], 960, 498, 252, 0);
            if (night) {
                disc(c, 'Crescent', [0.15, 0.19, 0.43], 1052, 418, 224, 0);
            }
            disc(c, 'Far hill', night ? [0.34, 0.42, 0.84] : coral, 1200, 1540, 930, 0);
            disc(c, 'Near hill', night ? [0.18, 0.24, 0.58] : [0.79, 0.27, 0.39], 250, 1640, 980, 0);
            disc(c, 'Foreground', night ? [0.06, 0.07, 0.21] : [0.37, 0.15, 0.32], 1840, 2090, 1380, 0);
            return c;
        };
        var comp = make('03 Night to Day');
        var cut = 62 / fps;
        comp.layers.add(plate(false)).inPoint = cut;
        comp.layers.add(plate(true)).outPoint = cut;
        // Blue arrives last but must leave first, or it will hide both other colors.
        var inks = [white, coral, blue], labels = ['White', 'Coral', 'Blue'];
        var pass, i, band;
        for (pass = 0; pass < 2; pass++) {
            for (i = 0; i < 3; i++) {
                band = comp.layers.add(core);
                band.name = (pass ? 'Open | ' : 'Close | ') + labels[i];
                band.startTime = (pass ? 2 - i : i) * step / fps;
                band.inPoint = pass ? cut : band.startTime;
                band.outPoint = pass ? duration : cut;
                band.property('ADBE Transform Group').property('ADBE Scale').setValue([stretch, 100]);
                if (i > 0) { tint(band, inks[i]); }
            }
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
