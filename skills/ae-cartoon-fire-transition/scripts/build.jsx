(function () {
    app.beginUndoGroup('Ember Gate | Dual burn');
    try {
        var W = 1920, H = 1080, fps = 25, duration = 5;
        var ignite = 1, finish = 3, hotFrames = 2, emberFrames = 6;
        var white = [1, 1, 1], black = [0, 0, 0];
        var makeComp = function (name) {
            return app.project.items.addComp('EG | ' + name, W, H, 1, duration, fps);
        };
        var solid = function (c, name, rgb) {
            return c.layers.addSolid(rgb, name, W, H, 1, duration);
        };
        var effect = function (layer, id) {
            return layer.property('ADBE Effect Parade').addProperty(id);
        };
        var opacity = function (layer) {
            return layer.property('ADBE Transform Group').property('ADBE Opacity');
        };
        var animate = function (p, start, end) {
            p.setValueAtTime(ignite, start);
            p.setValueAtTime(finish, end);
            p.setInterpolationTypeAtKey(1, KeyframeInterpolationType.LINEAR);
            p.setInterpolationTypeAtKey(2, KeyframeInterpolationType.LINEAR);
        };
        var matte = function (layer, source, inverted) {
            layer.setTrackMatte(source, inverted ? TrackMatteType.ALPHA_INVERTED : TrackMatteType.ALPHA);
            source.enabled = false;
        };
        var mask = function (layer, points, ins, outs) {
            var shape = new Shape();
            shape.vertices = points;
            var k;
            if (!ins) {
                ins = [];
                outs = [];
                for (k = 0; k < points.length; k++) {
                    ins.push([0,0]);
                    outs.push([0,0]);
                }
            }
            shape.inTangents = ins;
            shape.outTangents = outs;
            shape.closed = true;
            layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom').property('ADBE Mask Shape').setValue(shape);
        };
        var circle = function (layer, x, y, r) {
            var k = r * 0.55228475;
            mask(layer, [[x,y-r],[x+r,y],[x,y+r],[x-r,y]],
                 [[-k,0],[0,-k],[k,0],[0,k]], [[k,0],[0,k],[-k,0],[0,-k]]);
        };
        var ramp = function (layer, p, a, q, b, radial) {
            var f = effect(layer, 'ADBE Ramp');
            f.property(1).setValue(p);
            f.property(2).setValue(a);
            f.property(3).setValue(q);
            f.property(4).setValue(b);
            if (radial) { f.property(5).setValue(2); }
        };
        var glow = function (layer, percent, radius, intensity) {
            var g = effect(layer, 'ADBE Glo2');
            g.property(2).setValue(Math.round(255 * percent / 100));
            g.property(3).setValue(radius);
            g.property(4).setValue(intensity);
        };

        // Two self-contained postcard plates. Replace their contents to use footage.
        var plate = function (night) {
            var c = makeComp(night ? 'B | Moon valley' : 'A | Sun ridge');
            var sky = solid(c, 'Sky', black);
            ramp(sky, [960, 0], night ? [0.025,0.042,0.19,1] : [0.32,0.063,0.21,1],
                 [960, 780], night ? [0.23,0.67,0.82,1] : [1,0.54,0.23,1], false);
            var i, x, y, r, dust, points, heights, colors, j;
            if (night) {
                dust = solid(c, 'Starlight', [0.79,0.97,1]);
                for (i = 1; i <= 64; i++) {
                    x = 18 + (i * 493) % 1880;
                    y = 22 + (i * i * 71 + 57*i) % 520;
                    r = i % 8 === 0 ? 6 : 1.4 + (i % 4) * 0.45;
                    mask(dust, [[x,y-r*1.65],[x+r,y],[x,y+r*1.65],[x-r,y]]);
                }
            }
            var orb = solid(c, night ? 'Moon' : 'Sun', night ? [0.89,1,0.97] : [1,0.87,0.58]);
            circle(orb, night ? 1060 : 755, night ? 375 : 498, night ? 121 : 217);
            glow(orb, 52, 145, 0.54);
            heights = night ? [[480,584,397,536,658,545,603,465,555,400,524],
                               [699,553,627,690,744,700,598,653,584,703,648],
                               [650,745,761,839,884,816,774,699,766,654,598]] :
                              [[511,427,560,622,697,608,561,407,525,425,391],
                               [536,605,722,757,673,749,704,557,638,590,617],
                               [717,800,787,909,935,844,765,792,678,727,657]];
            colors = night ? [[0.16,0.33,0.55],[0.09,0.18,0.33],[0.027,0.066,0.143]] :
                             [[0.69,0.22,0.20],[0.42,0.10,0.18],[0.16,0.039,0.13]];
            for (j = 0; j < 3; j++) {
                points = [[0,H]];
                for (i = 0; i <= 10; i++) { points.push([i*192, heights[j][i]]); }
                points.push([W,H]);
                mask(solid(c, 'Ridge ' + (j+1), colors[j]), points);
            }
            var forest = solid(c, 'Pines', colors[2]);
            for (i = 0; i < 50; i++) {
                x = i*39 + 6;
                j = Math.floor(x/192);
                y = heights[2][j] + (heights[2][j+1] - heights[2][j]) * (x/192 - j) + 25;
                r = 45 + (i*67) % 110;
                mask(forest, [[x,y-r],[x+r*0.18,y],[x-r*0.18,y]]);
            }
            return c;
        };
        var before = plate(false), after = plate(true);

        // Oversize the solid so distortion works on transparent margins, not its frame.
        var disk = makeComp('01 | Reveal alpha');
        var base = disk.layers.addSolid(white, 'Expanding disc', 1800, 1800, 1, duration);
        circle(base, 900, 900, 670);
        animate(base.property('ADBE Transform Group').property('ADBE Scale'), [0,0], [245,245]);
        var rough = effect(base, 'ADBE Roughen Edges');
        rough.property(3).setValue(104);
        rough.property(4).setValue(4);
        rough.property(6).setValue(134);
        animate(rough.property(10), 0, 300);
        var warp = effect(base, 'ADBE Turbulent Displace');
        warp.property(2).setValue(78);
        warp.property(3).setValue(151);
        animate(warp.property(6), 0, 210);

        // Each band has its own delayed inner edge. Grade the already-matted result.
        var band = function (name, delay, hot) {
            var ring = makeComp(name + ' | Difference');
            var outer = ring.layers.add(disk), inner = ring.layers.add(disk);
            inner.name = 'Inner | +' + delay + 'f';
            inner.startTime = delay / fps;
            matte(outer, inner, true);
            var sparks = makeComp(name + ' | Sparks');
            solid(sparks, 'Black for Add', black);
            var texture = solid(sparks, 'Fire grain', white);
            var noise = effect(texture, 'ADBE Fractal Noise');
            noise.property(4).setValue(402);
            noise.property(5).setValue(hot ? -38 : -75);
            noise.property(10).setValue(hot ? 52 : 76);
            animate(noise.property(24), hot ? 0 : 93, hot ? 540 : 573);
            var color = effect(texture, 'ADBE Tint');
            color.property(1).setValue(hot ? [0.29,0.057,0.006,1] : [0.035,0.003,0,1]);
            color.property(2).setValue(hot ? [1,0.65,0.21,1] : [1,0.235,0.035,1]);
            matte(texture, sparks.layers.add(ring), false);
            return sparks;
        };
        var embers = band('02 | Embers', emberFrames, false);
        var core = band('03 | Gold', hotFrames, true);
        var comp = makeComp('Dual Fire Transition');
        comp.layers.add(before);
        var target = comp.layers.add(after);
        var shade = solid(comp, 'Radial char', white);
        ramp(shade, [960,540], [1,1,1,1], [1470,540], [0,0,0,1], true);
        shade.blendingMode = BlendingMode.MULTIPLY;
        opacity(shade).setValueAtTime(ignite, 58);
        opacity(shade).setValueAtTime(ignite + (finish - ignite)*0.5, 48);
        opacity(shade).setValueAtTime(finish, 0);
        var reveal = comp.layers.add(disk);
        matte(target, reveal, false);
        matte(shade, reveal, false);
        var wide = comp.layers.add(embers);
        wide.blendingMode = BlendingMode.ADD;
        opacity(wide).setValue(77);
        glow(wide, 20, 20, 1.3);
        glow(wide, 12, 155, 0.78);
        var narrow = comp.layers.add(core);
        narrow.blendingMode = BlendingMode.ADD;
        glow(narrow, 35, 13, 1.45);
        glow(narrow, 22, 93, 0.56);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
