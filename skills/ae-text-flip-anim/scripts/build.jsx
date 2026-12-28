(function () {
    app.beginUndoGroup('Type | Flip and RGB echoes');
    try {
        var W = 1920, H = 1080, fps = 25, duration = 5;
        var words = ['PULSE', 'SHIFT'], stroke = 7, lag = 9, noiseScale = 52;
        var peaks = [1.16, 2.23, 6.42];
        var make = function (name) {
            return app.project.items.addComp('Type | ' + name, W, H, 1, duration, fps);
        };
        var effect = function (layer, id) {
            var fx = layer.property('ADBE Effect Parade');
            fx.addProperty(id);
            return fx.property(id);
        };
        var map = make('01 Noise');
        var noise = effect(map.layers.addSolid([1, 1, 1], 'Static luma', W, H, 1, duration), 'ADBE Fractal Noise');
        noise.property(4).setValue(398);
        noise.property(5).setValue(-45);
        noise.property(9).setValue(1);
        noise.property(10).setValue(noiseScale);

        // Keep gradient and outline on separate, transparent sources with identical type metrics.
        var makePair = function (side) {
            var label = side ? 'Back' : 'Front';
            var art = make(label + ' gradient'), line = make(label + ' stroke');
            var text = art.layers.addText(words[side]);
            var source = text.property('ADBE Text Properties').property('ADBE Text Document');
            var doc = source.value;
            doc.resetCharStyle();
            doc.fontSize = 360;
            doc.fauxBold = true;
            doc.tracking = 45;
            doc.justification = ParagraphJustification.CENTER_JUSTIFY;
            doc.applyFill = true;
            doc.fillColor = [1, 1, 1];
            doc.applyStroke = false;
            source.setValue(doc);
            var box = text.sourceRectAtTime(0, false);
            var scale = 100 * Math.min(1470 / box.width, 300 / box.height);
            var anchor = [box.left + box.width / 2, box.top + box.height / 2];
            var outline = line.layers.addText(words[side]);
            doc = source.value;
            doc.applyStroke = true;
            doc.strokeColor = [1, 1, 1];
            doc.strokeWidth = stroke * 100 / scale;
            doc.applyFill = false;
            outline.property('ADBE Text Properties').property('ADBE Text Document').setValue(doc);
            var layers = [text, outline], j, tr;
            for (j = 0; j < layers.length; j++) {
                tr = layers[j].property('ADBE Transform Group');
                tr.property('ADBE Anchor Point').setValue(anchor);
                tr.property('ADBE Position').setValue([W / 2, H / 2]);
                tr.property('ADBE Scale').setValue([scale, scale]);
            }
            var ramp = effect(text, 'ADBE Ramp');
            ramp.property(1).setValue([960, side ? 365 : 295]);
            ramp.property(2).setValue(side ? [215 / 255, 243 / 255, 253 / 255, 1] : [1, 212 / 255, 1, 1]);
            ramp.property(3).setValue([960, 644]);
            ramp.property(4).setValue(side ? [138 / 255, 249 / 255, 231 / 255, 1] : [250 / 255, 136 / 255, 133 / 255, 1]);
            return [art, line];
        };
        var front = makePair(0), back = makePair(1);
        var flip = function (mode) {
            var c = make(mode ? '03 Outline flip' : '02 Solid flip');
            var control = c.layers.add(map), reverse = c.layers.add(back[mode]), face = c.layers.add(front[mode]);
            control.enabled = false;
            reverse.enabled = false;
            var wipe = effect(face, 'APC CardWipeCam');
            wipe.property(2).setValue(24);
            wipe.property(4).setValue(1);
            wipe.property(5).setValue(19);
            wipe.property(6).setValue(33);
            wipe.property(8).setValue(1); // X
            wipe.property(9).setValue(wipe.property(9).maxValue); // Random
            wipe.property(10).setValue(wipe.property(10).maxValue); // Gradient before layer selection
            wipe.property(12).setValue(0);
            wipe.property(13).setValue(1);
            wipe.property(3).setValue(reverse.index);
            wipe.property(11).setValue(control.index);
            if (wipe.property(3).value !== reverse.index || wipe.property(11).value !== control.index ||
                wipe.property(5).value !== 19 || wipe.property(6).value !== 33) {
                throw new Error('Check Card Wipe source layers and grid in ' + c.name);
            }
            wipe.property(1).setValuesAtTimes([15 / fps, 95 / fps], [0, 100]);
            var axis;
            for (axis = 0; axis < 3; axis++) {
                wipe.property(47 + 2 * axis).setValue(0.5);
                wipe.property(46 + 2 * axis).setValuesAtTimes([15 / fps, 51 / fps, 91 / fps], [0, peaks[axis], 0]);
            }
            return c;
        };
        var main = flip(0), edges = flip(1), comp = make('04 RGB Shift');
        comp.layers.addSolid([0.028, 0.035, 0.085], 'Ink', W, H, 1, duration);
        var colors = [[1, 0, 0, 1], [0, 1, 30 / 255, 1], [0, 116 / 255, 1, 1]];
        var names = ['Red', 'Green', 'Blue'], i, trail;
        for (i = 0; i < 3; i++) {
            trail = comp.layers.add(edges);
            trail.name = names[i] + ' | +' + (i * lag) + 'f';
            trail.startTime = i * lag / fps;
            effect(trail, 'ADBE Fill').property('ADBE Fill-0002').setValue(colors[i]);
            trail.property('ADBE Transform Group').property('ADBE Opacity').setValuesAtTimes(
                [20 / fps, 32 / fps, 94 / fps, 116 / fps], [0, 100, 100, 0]);
        }
        comp.layers.add(main);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
