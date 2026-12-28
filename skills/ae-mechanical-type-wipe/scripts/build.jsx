(function(){
    app.beginUndoGroup('Mechanical type wipe');
    try {
        var W = 960, H = 540, fps = 25, duration = 5;
        var first = 36, middle = first + 21, last = first + 42;
        var makeComp = function (name) {
            return app.project.items.addComp(name, W, H, 1, duration, fps);
        };
        var face = function (name, word, color) {
            var c = makeComp(name);
            var layer = c.layers.addText(word);
            var text = layer.property('ADBE Text Properties').property('ADBE Text Document');
            var doc = text.value;
            doc.resetCharStyle();
            doc.fontSize = 160;
            doc.fauxBold = true;
            doc.applyStroke = false;
            doc.applyFill = true;
            doc.fillColor = color;
            doc.justification = ParagraphJustification.CENTER_JUSTIFY;
            text.setValue(doc);
            var r = layer.sourceRectAtTime(0, false);
            var k = 100 * Math.min(612 / r.width, 146 / r.height);
            var tr = layer.property('ADBE Transform Group');
            tr.property('ADBE Anchor Point').setValue([r.left + r.width / 2, r.top + r.height / 2]);
            tr.property('ADBE Position').setValue([W / 2, H / 2]);
            tr.property('ADBE Scale').setValue([k, k]);
            return c;
        };
        var linearKeys = function (prop, frames, values) {
            var i;
            for (i = 0; i < frames.length; i++) {
                prop.setValueAtTime(frames[i] / fps, values[i]);
            }
            for (i = 1; i <= prop.numKeys; i++) {
                prop.setInterpolationTypeAtKey(i, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            }
        };
        var comp = makeComp('07 - Relay');
        comp.layers.addSolid([0.023, 0.044, 0.085], 'Ink', W, H, 1, duration);
        var back = comp.layers.add(face('07 - B', 'SHIFT', [0.33, 0.96, 0.89]));
        back.enabled = false;
        var front = comp.layers.add(face('07 - A', 'READY', [0.96, 0.97, 1]));

        // A brief screen-space accent. Use a native open path, not a plugin preset.
        var wire = comp.layers.addShape();
        wire.name = 'Pulse - optional';
        var wt = wire.property('ADBE Transform Group');
        wt.property('ADBE Anchor Point').setValue([0, 0]);
        wt.property('ADBE Position').setValue([0, 0]);
        linearKeys(wt.property('ADBE Opacity'), [middle-6, middle-3, middle-1, middle, middle+5], [0, 85, 16, 100, 0]);
        var root = wire.property('ADBE Root Vectors Group');
        root.addProperty('ADBE Vector Shape - Group');
        root.addProperty('ADBE Vector Graphic - Stroke');
        var stroke = root.property(2);
        stroke.property('ADBE Vector Stroke Color').setValue([1, 0.15, 0.66]);
        stroke.property('ADBE Vector Stroke Width').setValue(2.2);
        var path = root.property(1).property('ADBE Vector Shape');
        var guide = [[170,289],[233,230],[211,291],[304,269],[270,312],[395,228],[377,277],[507,249],[457,311],[547,279],[532,243],[666,305],[629,239],[716,278],[748,230],[789,253]];
        var bolt = function (phase) {
            var s = new Shape(), pts = [], zero = [], i, j, a, b, t;
            for (i = 1; i < guide.length; i++) {
                a = guide[i-1]; b = guide[i];
                for (j = 0; j < 6; j++) {
                    t = j / 6;
                    pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + (j ? 5 * Math.sin(i * 9 + j * 2.5 + phase) : 0)]);
                    zero.push([0, 0]);
                }
            }
            pts.push(guide[guide.length-1]);
            zero.push([0, 0]);
            s.vertices = pts;
            s.inTangents = zero;
            s.outTangents = zero;
            s.closed = false;
            return s;
        };
        linearKeys(path, [middle-6, middle-3, middle, middle+2, middle+5], [bolt(0), bolt(2), bolt(4), bolt(6), bolt(8)]);

        // Set layer references after the layer stack is complete.
        var fx = front.property('ADBE Effect Parade').addProperty('APC CardWipeCam');
        var field = function (suffix) { return fx.property('APC CardWipeCam-' + suffix); };
        field('0006').setValue(back.index);
        field('0004').setValue(50);
        field('0008').setValue(1); // Independent
        field('0010').setValue(12);
        field('0012').setValue(8);
        field('0014').setValue(1);
        field('0016').setValue(1); // X
        field('0018').setValue(1); // Positive
        field('0020').setValue(1); // Left to right
        field('0024').setValue(1);
        field('0026').setValue(1);
        linearKeys(field('0002'), [first, last], [0, 100]);
        var amounts = ['0074', '0078', '0082'], speeds = ['0076', '0080', '0084'];
        for (var axis = 0; axis < 3; axis++) {
            field(speeds[axis]).setValue(0);
            linearKeys(field(amounts[axis]), [first, middle, last], [0, 1, 0]);
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
