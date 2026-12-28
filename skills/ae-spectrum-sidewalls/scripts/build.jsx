(function () {
    app.beginUndoGroup('Spectrum Sidewalls');
    try {
        var p = app.project, input = null, i, j, item;
        for (i = 1; i <= p.numItems; i++) {
            item = p.item(i);
            if ((item instanceof FootageItem || item instanceof CompItem) &&
                item.name === 'INPUT_AUDIO' && item.hasAudio && !item.footageMissing) {
                input = item;
                break;
            }
        }
        var white = [1, 1, 1], cyan = [0.15, 0.9, 1];
        function make(name, w, h) {
            return p.items.addComp(name, w, h, 1, 5, 30);
        }
        function tr(layer, key) {
            return layer.property('ADBE Transform Group').property('ADBE ' + key);
        }
        function box(c, name, x, y, w, h, color) {
            var l = c.layers.addShape(), root = l.property('ADBE Root Vectors Group');
            l.name = name;
            var r = root.addProperty('ADBE Vector Shape - Rect');
            r.property('ADBE Vector Rect Size').setValue([w, h]);
            root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
            tr(l, 'Position').setValue([x, y]);
            return l;
        }
        function plane(l, anchor, pos, rx, ry, ext) {
            l.threeDLayer = true;
            tr(l, 'Anchor Point').setValue(anchor);
            tr(l, 'Position').setValue(pos);
            tr(l, 'Rotate X').setValue(rx);
            tr(l, 'Rotate Y').setValue(ry);
            var tile = l.property('ADBE Effect Parade').addProperty('CC RepeTile');
            for (var k = 0; k < 4; k++) tile.property(k + 1).setValue(ext[k]);
        }
        var road = make('Runway | tile', 960, 960);
        box(road, 'Asphalt', 480, 480, 960, 960, [0.025, 0.04, 0.12]);
        for (i = 0; i < 8; i++) box(road, 'Crossbar', 480, 60 + i * 120, 960, 3, [0.12, 0.18, 0.37]);
        for (i = -1; i <= 1; i += 2) {
            box(road, 'Rail', 480 + i * 449, 480, 9, 960, cyan);
            box(road, 'Arrow', 480 + i * 92, 350, 237, 30, [1, 0.28, 0.49]).property('ADBE Transform Group').property('ADBE Rotate Z').setValue(i * 38);
        }
        var text = road.layers.addText('VECTOR / 07'), src = text.property('ADBE Text Properties').property('ADBE Text Document');
        var doc = src.value;
        doc.fontSize = 86;
        doc.applyFill = true;
        doc.fillColor = white;
        doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        src.setValue(doc);
        tr(text, 'Position').setValue([480, 650]);
        var wall = make(input ? 'Wall | live' : 'Wall | silent keys', 960, 480);
        if (input) {
            var audio = wall.layers.add(input);
            audio.enabled = false;
            audio.audioEnabled = true;

            // Use a comp-sized AV layer for effect coordinates, independent of shape bounds.
            var plate = make('Spectrum | source', 960, 480);
            box(plate, 'Source', 480, 240, 960, 480, white);

            var fxLayer = wall.layers.add(plate);
            var fx = fxLayer.property('ADBE Effect Parade').addProperty('ADBE AudSpect');
            fx.property(1).setValue(audio.index);
            fx.property(2).setValue([0, 475]);
            fx.property(3).setValue([960, 475]);
            fx.property(6).setValue(20);
            fx.property(7).setValue(2000);
            fx.property(8).setValue(64);
            fx.property(9).setValue(6200);
            fx.property(12).setValue(16);
            for (i = 1; i <= fx.numProperties; i++) {
                if (fx.property(i).propertyValueType === PropertyValueType.COLOR) fx.property(i).setValue([1, 1, 1, 1]);
            }
        } else {
            for (i = 0; i < 48; i++) {
                var bar = box(wall, 'Band ' + (i + 1), 10 + i * 20, 480, 21, 100, white);
                tr(bar, 'Anchor Point').setValue([0, 50]);
                var scale = tr(bar, 'Scale');
                for (j = 0; j <= 30; j++) {
                    var wave = Math.sin(i * 0.23 - j * 0.55) * Math.cos(i * 0.07 + j * 0.3);
                    scale.setValueAtTime(j / 6, [100, 26 + 225 * wave * wave + 19 * Math.sin(i * 3 + j)]);
                }
            }
        }
        var comp = make('VECTOR | Sidewalls', 1920, 1080);
        comp.bgColor = [0.008, 0.012, 0.035];
        plane(comp.layers.add(road), [480, 480, 0], [960, 690, 960], -90, 0, [0, 0, 2400, 3840]);
        for (i = -1; i <= 1; i += 2) {
            var side = comp.layers.add(wall);
            side.name = i < 0 ? 'Left' : 'Right';
            if (input && i > 0) side.audioEnabled = false;
            plane(side, [480, 480, 0], [960 + i * 480, 690, 960], 0, 90, [2400, 3840, 0, 0]);
        }
        var cam = comp.layers.addCamera('Dolly', [960, 540]);
        cam.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1350);
        for (i = 0; i <= 5; i += 5) {
            tr(cam, 'Position').setValueAtTime(i, [960, 40, -1450 + 220 * i]);
            tr(cam, 'Anchor Point').setValueAtTime(i, [960, 510, 800 + 220 * i]);
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
