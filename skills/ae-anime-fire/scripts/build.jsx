(function () {
    app.beginUndoGroup('Anime Fire | Four tongues');
    try {
        var W = 1920, H = 1080, fps = 25, duration = 5;
        var sway = 1, flowSpeed = 886, edgeLevel = 102, lagFrames = 4;
        var white = [1, 1, 1];
        var makeComp = function (name) {
            return app.project.items.addComp('AF | ' + name, W, H, 1, duration, fps);
        };
        var solid = function (c, name, rgb) {
            return c.layers.addSolid(rgb, name, W, H, 1, duration);
        };
        var effect = function (layer, id) {
            return layer.property('ADBE Effect Parade').addProperty(id);
        };
        var animate = function (p, a, b) {
            p.setValueAtTime(0, a);
            p.setValueAtTime(duration, b);
            p.setInterpolationTypeAtKey(1, KeyframeInterpolationType.LINEAR);
            p.setInterpolationTypeAtKey(2, KeyframeInterpolationType.LINEAR);
        };
        var noise = function (layer, contrast, brightness, scale, complexity) {
            var f = effect(layer, 'ADBE Fractal Noise');
            f.property(4).setValue(contrast);
            f.property(5).setValue(brightness);
            f.property(10).setValue(scale);
            f.property(16).setValue(complexity);
            return f;
        };
        var threshold = function (layer, level) {
            effect(layer, 'ADBE Threshold2').property(1).setValue(level / 255);
        };
        var matte = function (layer, source) {
            layer.setTrackMatte(source, TrackMatteType.LUMA);
            source.enabled = false;
        };
        var glow = function (layer, percent, radius, intensity) {
            var g = effect(layer, 'ADBE Glo2');
            g.property(2).setValue(Math.round(255 * percent / 100));
            g.property(3).setValue(radius);
            g.property(4).setValue(intensity);
        };

        // Fixed vertex order: four pointed tips alternate with rounded valleys.
        var outline = makeComp('01 Tongues');
        var flame = solid(outline, 'Four tips | animated path', white);
        var path = flame.property('ADBE Mask Parade').addProperty('ADBE Mask Atom').property('ADBE Mask Shape');
        var silhouette = function (t) {
            var a = sway * Math.sin(t * 6.7), b = sway * Math.sin(t * 8.1 + 1.8);
            var c = sway * Math.sin(t * 5.2 + 3.1), d = sway * Math.cos(t * 9.4);
            var s = new Shape();
            s.vertices = [[773 + 115*a, 178 + 62*b], [990 + 55*b, 438 + 47*a],
                          [362 + 126*b, 234 + 65*c], [816 + 70*c, 551 + 34*b],
                          [478 + 146*c, 432 + 59*d], [871 + 76*a, 689 + 30*c],
                          [355 + 115*d, 598 + 56*a], [1298 + 30*d, 846 + 27*b],
                          [1568 + 32*b, 699 + 38*c]];
            s.inTangents = [[310, 44], [141, -16], [203, 30 + 60*a], [116, 12],
                            [130, 64], [102, 8], [150, -28], [-423, 5], [8, 110]];
            s.outTangents = [[133, 90], [-168, 19], [115, 202], [-96, -10],
                             [70, 113], [-137, -11], [145, 163], [183, -2], [-12, -166]];
            s.closed = true;
            return s;
        };
        var frame;
        for (frame = 0; frame <= duration * fps; frame += 5) {
            path.setValueAtTime(frame / fps, silhouette(frame / fps));
        }

        var cut = makeComp('02 Cutout');
        var body = cut.layers.add(outline);
        var rough = effect(body, 'ADBE Roughen Edges');
        rough.property(3).setValue(76);
        rough.property(4).setValue(10);
        rough.property(6).setValue(252);
        rough.property(9).setValue(2);
        rough.property(10).setValue(275);
        var warp = effect(body, 'ADBE Turbulent Displace');
        warp.property(2).setValue(65);
        warp.property(3).setValue(75);
        warp.property(5).setValue(1);
        animate(warp.property(4), [1847, 1064], [1847 - 433.2*duration, 1064 - 247*duration]);
        var holes = solid(cut, 'Evolving luma holes', white);
        var inner = noise(holes, 670, 114, 311, 1);
        animate(inner.property(24), 0, 145.3 * duration);
        threshold(holes, 128);
        matte(body, holes);

        // Flow is rendered inside its own comp. Compensate local X for layer scale.
        var flow = makeComp('03 Flow');
        var wind = solid(flow, 'NW | travelling texture', white);
        var tr = wind.property('ADBE Transform Group');
        tr.property('ADBE Rotate Z').setValue(24.1);
        tr.property('ADBE Scale').setValue([140, 180]);
        var field = noise(wind, 165, 31, 154, 3);
        field.property(24).setValue(111);
        animate(field.property(13), [960, 540], [960 - flowSpeed*duration/1.4, 540]);

        var comp = makeComp('Anime Fire');
        solid(comp, 'Midnight | disable for alpha', [0.008, 0.024, 0.057]);
        var pair = function (name, rgb, level, delay) {
            var paint = comp.layers.add(cut);
            paint.name = name;
            var mask = comp.layers.add(flow);
            mask.name = name + ' | Luma ' + level;
            paint.startTime = delay / fps;
            mask.startTime = delay / fps;
            threshold(mask, level);
            matte(paint, mask);
            effect(paint, 'ADBE Fill').property(3).setValue(rgb);
            return paint;
        };
        var gold = pair('Gold', [1, 0.77, 0.26, 1], edgeLevel, 0);
        var ash = pair('Ash', [0.29, 0.36, 0.42, 1], 128, lagFrames);
        var jade = pair('Jade', [0.044, 0.68, 0.53, 1], 128, 0);
        var source = comp.layers.add(flow);
        source.name = 'Flow | smooth source only';
        source.enabled = false;
        var halo = solid(comp, 'Bloom | core + air', white);
        halo.adjustmentLayer = true;
        glow(halo, 42, 32, 0.64);
        glow(halo, 35, 190, 0.38);

        // Bind after the last layer insertion. Displace before the uniform fill.
        var colors = [gold, ash, jade], i, fx, disp;
        for (i = 0; i < colors.length; i++) {
            fx = colors[i].property('ADBE Effect Parade');
            fx.addProperty('ADBE Displacement Map').moveTo(1);
            disp = colors[i].property('ADBE Effect Parade').property(1);
            disp.property(1).setValue(source.index);
            disp.property(3).setValue(116);
            disp.property(5).setValue(84);
            disp.property(7).setValue(0);
            disp.property(8).setValue(1);
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
