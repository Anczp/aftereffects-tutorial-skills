(function () {
    app.beginUndoGroup('Ink | Phase Loom');
    try {
        var W = 1920, H = 1080, fps = 25;
        var src = app.project.items.addComp('Phase Loom | Type', W, H, 1, 5, fps);
        var comp = app.project.items.addComp('Phase Loom | Sweep', W, H, 1, 5, fps);
        comp.bgColor = [0.018, 0.024, 0.05];
        var text = src.layers.addText('PHASE LOOM');
        var prop = text.property('ADBE Text Properties').property('ADBE Text Document');
        var doc = prop.value;
        doc.fontSize = 220;
        doc.applyFill = true;
        doc.fillColor = [1, 1, 1];
        doc.applyStroke = false;
        doc.tracking = 35;
        prop.setValue(doc);
        var rect = text.sourceRectAtTime(0, false);
        var scale = Math.min(144000 / rect.width, 34000 / rect.height);
        var tr = text.property('ADBE Transform Group');
        tr.property('ADBE Anchor Point').setValue([rect.left + rect.width / 2, rect.top + rect.height / 2]);
        tr.property('ADBE Position').setValue([960, 540]);
        tr.property('ADBE Scale').setValue([scale, scale]);

        // Equal values of y + 0.24 * (x - 960) lie along one streak.
        function strip(top, bottom) {
            var s = new Shape();
            s.vertices = [[0, top + 230.4], [W, top - 230.4], [W, bottom - 230.4], [0, bottom + 230.4]];
            s.inTangents = [[0,0],[0,0],[0,0],[0,0]];
            s.outTangents = [[0,0],[0,0],[0,0],[0,0]];
            s.closed = true;
            return s;
        }
        function pass(name, color) {
            var layer = comp.layers.add(src);
            layer.name = name;
            layer.property('ADBE Effect Parade').addProperty('ADBE Fill').property('ADBE Fill-0002').setValue(color);
            return layer;
        }
        function maskPath(layer) {
            var mask = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            mask.maskMode = MaskMode.ADD;
            return mask.property('ADBE Mask Shape');
        }
        var ink = pass('Ink | persistent', [0.93, 0.19, 0.24]);
        var path = maskPath(ink);
        path.setValueAtTime(0.60, strip(-300, 180));
        path.setValueAtTime(3.48, strip(-300, 900));
        var colors = [[0.03,0.53,1], [1,0.12,0.035], [1,0.96,0.88]];
        var offsets = [14, -12, 0];
        var labels = ['Blue', 'Vermilion', 'Flash'];
        function fragment(i, channel) {
            var t = (5 + i * 2) / fps;
            var y = 180 + i * 20;
            var dx = ((i * 37) % 11 - 5) * 16;
            var layer = pass(labels[channel] + ' | ' + i, colors[channel]);
            layer.inPoint = t;
            layer.outPoint = t + 0.60;
            maskPath(layer).setValue(strip(y, y + 19));
            var group = layer.property('ADBE Transform Group');
            var pos = group.property('ADBE Position');
            var alpha = group.property('ADBE Opacity');
            function move(frame, shift) {
                pos.setValueAtTime(t + frame / fps, [960 + shift, 540 - shift * 0.24]);
            }
            move(0, dx * 1.8 + offsets[channel]);
            move(4, dx + offsets[channel]);
            move(8, -dx * 0.32 + offsets[channel]);
            move(12, 0);
            alpha.setValueAtTime(t, 0);
            alpha.setValueAtTime(t + 0.12, 100);
            alpha.setValueAtTime(t + 0.44, 100);
            alpha.setValueAtTime(t + 0.56, 0);
        }
        for (var c = 0; c < 3; c++) {
            for (var i = 0; i < 36; i++) fragment(i, c);
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
