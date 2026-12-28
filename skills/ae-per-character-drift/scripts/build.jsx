(function () {
    app.beginUndoGroup('Per-character drift');
    try {
        var comp = app.project.items.addComp('Drift | Evening tide', 1920, 1080, 1, 5, 25);
        comp.bgColor = [0.025, 0.045, 0.09];
        var zoom = 1920 * 35 / 36;
        var column = function (line, ranks, x, delay, color) {
            var i, j, layer, text, doc, box, tr, first, last, p, ease;
            for (i = line.length - 1; i >= 0; i--) {
                layer = comp.layers.addText(line.charAt(i));
                layer.threeDLayer = true;
                text = layer.property('ADBE Text Properties').property('ADBE Text Document');
                doc = text.value;
                doc.resetCharStyle();
                doc.fontSize = 92;
                doc.applyFill = true;
                doc.fillColor = color;
                doc.applyStroke = false;
                text.setValue(doc);
                box = layer.sourceRectAtTime(0, false);
                tr = layer.property('ADBE Transform Group');
                tr.property('ADBE Anchor Point').setValue([box.left + box.width / 2, box.top + box.height / 2, 0]);
                // Fixed permutation; each glyph travels for half the sweep.
                first = delay + Math.round(32 * ranks[i] / (line.length - 1));
                last = first + 32;
                p = tr.property('ADBE Position');
                p.setValueAtTime(first / 25, [x, 200 + i * 114, -1308]);
                p.setValueAtTime(last / 25, [x, 200 + i * 114, 0]);
                ease = [new KeyframeEase(0, 50)];
                for (j = 1; j <= 2; j++) {
                    p.setSpatialTangentsAtKey(j, [0, 0, 0], [0, 0, 0]);
                    p.setTemporalEaseAtKey(j, ease, ease);
                }
                var names = ['ADBE Rotate X', 'ADBE Rotate Y', 'ADBE Rotate Z'];
                var angles = [44, 10, -16];
                for (j = 0; j < 3; j++) {
                    p = tr.property(names[j]);
                    p.setValueAtTime(first / 25, angles[j]);
                    p.setValueAtTime(last / 25, 0);
                    p.setTemporalEaseAtKey(1, ease, ease);
                    p.setTemporalEaseAtKey(2, ease, ease);
                }
            }
        };
        column('\u66ae\u8272\u6cbf\u6f6e\u7ebf\u62fe\u5149', [2, 6, 0, 4, 1, 5, 3], 1040, 0, [1, 0.94, 0.80]);
        column('\u661f\u5b50\u843d\u8239\u5934', [3, 1, 4, 0, 2], 880, 24, [0.49, 0.87, 1]);
        var camera = comp.layers.addCamera('35 mm | Drift', [960, 540]);
        camera.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        var view = camera.property('ADBE Transform Group');
        view.property('ADBE Anchor Point').setValue([960, 540, 0]);
        view.property('ADBE Position').setValue([1540, 340, -zoom]);
        var optics = camera.property('ADBE Camera Options Group');
        optics.property('ADBE Camera Zoom').setValue(zoom);
        optics.property('ADBE Camera Depth of Field').setValue(0);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
