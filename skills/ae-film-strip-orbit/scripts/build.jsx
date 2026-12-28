(function () {
    app.beginUndoGroup('Film orbit - Postcards from space');
    try {
        var fps = 25, dur = 5, sw = 3840, sh = 1440;
        var radius = 104, tilt = 15, roll = -17, start = -15, travel = 360;
        var strip = app.project.items.addComp('Postcards | 01 - Film', sw, sh, 1, dur, fps);
        var comp = app.project.items.addComp('Postcards | 02 - Orbit', 1920, 1080, 1, dur, fps);
        var tr = 'ADBE Transform Group', parade = 'ADBE Effect Parade';
        var ink = [0.024, 0.045, 0.115], navy = [0.055, 0.105, 0.205];
        var ice = [0.94, 1, 0.97], gold = [1, 0.79, 0.29], red = [1, 0.24, 0.17];
        var mint = [0.23, 0.86, 0.81], teal = [0.04, 0.39, 0.5];
        var layerAt = function (c, name, x, y) {
            var layer = c.layers.addShape();
            layer.name = name;
            layer.property(tr).property('ADBE Position').setValue([x, y]);
            return layer;
        };
        // Each drawing operation adds one filled group above the previous artwork.
        var draw = function (layer, name, color, paths) {
            var root = layer.property('ADBE Root Vectors Group');
            var g = root.addProperty('ADBE Vector Group');
            g.name = name;
            var items = g.property('ADBE Vectors Group');
            for (var p = 0; p < paths.length; p++) {
                var a = paths[p], shape, path, j;
                if (typeof a[0] === 'number') {
                    var kind = a[4] ? 'Ellipse' : 'Rect';
                    path = items.addProperty('ADBE Vector Shape - ' + kind);
                    path.property('ADBE Vector ' + kind + ' Position').setValue([a[0], a[1]]);
                    path.property('ADBE Vector ' + kind + ' Size').setValue([a[2], a[3]]);
                } else {
                    shape = new Shape();
                    shape.vertices = a;
                    var zero = [];
                    for (j = 0; j < a.length; j++) { zero.push([0, 0]); }
                    shape.inTangents = zero;
                    shape.outTangents = zero;
                    shape.closed = true;
                    items.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(shape);
                }
            }
            items.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
            if (root.numProperties > 1) { root.property(root.numProperties).moveTo(1); }
        };
        comp.layers.addSolid(navy, 'Blue hour', 1920, 1080, 1, dur);
        var stars = layerAt(comp, 'Star chart', 960, 540), dots = [], sparks = [];
        var i, x, y;
        for (i = 1; i <= 85; i++) {
            x = (i * 401) % 1850 - 925;
            y = (i * i * 17 + 137 * i) % 1000 - 500;
            var d = 2 + i % 5;
            dots.push([x, y, d, d, true]);
            if (i % 13 === 0) {
                sparks.push([[x, y - 20], [x + 3, y - 3], [x + 14, y], [x + 3, y + 3],
                    [x, y + 20], [x - 3, y + 3], [x - 14, y], [x - 3, y - 3]]);
            }
        }
        draw(stars, 'Dust', [0.35, 0.5, 0.67], dots);
        draw(stars, 'Navigation stars', gold, sparks);
        var cylinder = function (name, mode) {
            var layer = comp.layers.add(strip);
            layer.name = name;
            layer.property(tr).property('ADBE Position').setValue([960, 540]);
            var fx = layer.property(parade).addProperty('CC Cylinder');
            fx.property('CC Cylinder-0010').setValue(30); // Avoid the seam and quarter points.
            fx.property('CC Cylinder-0013').setValue(mode);
            fx.property('CC Cylinder-0021').setValue(84);
            return layer;
        };
        // Identify the outside by comparing the opaque, head-on Full pixel with
        // both split modes. Only the new temporary chart and reference are removed.
        var chart = layerAt(strip, 'Calibration', sw / 2, sh / 2);
        draw(chart, 'Seam', red, [[0, 0, sw, 240]]);
        draw(chart, 'Middle', mint, [[0, 0, sw / 2, 240]]);
        var back = cylinder('B - Inside', 3);
        var ship = layerAt(comp, 'Subject - Comet', 960, 540);
        var front = cylinder('A - Outside', 2);
        var reference = cylinder('Reference', 1);
        var meter = ship.property(tr).property('ADBE Opacity');
        meter.expression = 'function pixel(n){var l=thisComp.layer(n);return l.sampleImage([l.width/2,l.height/2],[2,2],true,0);}\n' +
            'var f=pixel("Reference"), a=pixel("A - Outside"), b=pixel("B - Inside");\n' +
            'var delta=length(f,a)-length(f,b); Math.abs(delta)<0.05 ? 0 : (delta<0 ? 2 : 3);';
        var outside = Math.round(meter.valueAtTime(0, false));
        if (meter.expressionError || (outside !== 2 && outside !== 3)) {
            throw new Error('CC Cylinder: ambiguous Full / split samples. ' + meter.expressionError);
        }
        meter.expression = '';
        meter.setValue(100);
        reference.remove();
        chart.remove();

        // Perforations are empty alpha between the rails and crosspieces.
        var rails = layerAt(strip, 'Perforated stock', sw / 2, sh / 2);
        var stock = [[0, 0, sw, 192], [0, -120, sw, 8], [0, 120, sw, 8]];
        for (i = 0; i < 60; i++) {
            x = 32 + i * 64 - sw / 2;
            stock.push([x, -106, 32, 20], [x, 106, 32, 20]);
        }
        draw(rails, 'Gate', ink, stock);
        var skies = [mint, [1, 0.55, 0.35], [0.55, 0.58, 1], [1, 0.77, 0.42]];
        for (i = 0; i < 12; i++) {
            var card = layerAt(strip, 'Summit ' + (i + 1), 160 + i * 320, sh / 2);
            var peak = (i * 37) % 100 - 50;
            draw(card, 'Sky', skies[i % 4], [[0, 0, 306, 170]]);
            draw(card, 'Sun', i % 3 ? ice : gold, [[peak >= 0 ? -78 : 78, -32, 72, 72, true]]);
            draw(card, 'Ridge', i % 2 ? [0.65, 0.23, 0.29] : teal,
                [[[-153, 47], [peak, -62], [153, 50], [153, 85], [-153, 85]]]);
            draw(card, 'Snow', ice, [[[peak - 23, -35], [peak, -62], [peak + 26, -35], [peak + 6, -42], [peak, -34]]]);
            draw(card, 'Near shore', navy,
                [[[-153, 36], [-95, 10 + (i % 3) * 16], [10, 60], [108, 8], [153, 25], [153, 85], [-153, 85]]]);
        }
        draw(ship, 'Exhaust', red, [[[-76, 228], [76, 228], [0, 466]]]);
        draw(ship, 'Spark', gold, [[[-42, 238], [42, 238], [0, 390]]]);
        draw(ship, 'Fins', red, [[[-94, 12], [-209, 161], [-213, 307], [-72, 215]],
            [[94, 12], [209, 161], [213, 307], [72, 215]]]);
        draw(ship, 'Engine', ink, [[0, 233, 183, 51]]);
        draw(ship, 'Hull', ice, [[[0, -453], [79, -340], [124, -223], [142, -58], [130, 105],
            [97, 226], [-97, 226], [-130, 105], [-142, -58], [-124, -223], [-79, -340]]]);
        draw(ship, 'Cool side', [0.6, 0.83, 0.88], [[[79, -340], [124, -223], [142, -58], [130, 105],
            [97, 226], [48, 226], [88, 47], [100, -134]]]);
        draw(ship, 'Nose', red, [[[0, -453], [79, -340], [96, -296], [-96, -296], [-79, -340]]]);
        draw(ship, 'Port', ink, [[0, -150, 168, 168, true], [0, 21, 102, 17]]);
        draw(ship, 'Glass', mint, [[0, -150, 131, 131, true]]);
        draw(ship, 'Reflections', ice, [[-23, -175, 34, 34, true], [10, -188, 12, 12, true]]);

        var a = front.property(parade).property(1), b = back.property(parade).property(1);
        a.property(13).setValue(outside);
        b.property(13).setValue(outside === 2 ? 3 : 2);
        a.property(1).setValue(radius);
        a.property(8).setValue(tilt);
        a.property(10).setValue(roll);
        var spin = a.property(9);
        spin.setValueAtTime(0, start);
        spin.setValueAtTime(dur, start + travel);
        for (i = 1; i <= 2; i++) {
            spin.setInterpolationTypeAtKey(i, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
        }
        var linked = [1, 3, 4, 5, 8, 9, 10, 21];
        for (i = 0; i < linked.length; i++) {
            var prop = b.property(linked[i]);
            prop.expression = 'thisComp.layer("A - Outside").effect(1)(' + linked[i] + ')';
            if (prop.expressionError) { throw new Error(prop.expressionError); }
        }
        comp.time = 2.4;
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
