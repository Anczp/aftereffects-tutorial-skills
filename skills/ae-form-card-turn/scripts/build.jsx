(function(){
    app.beginUndoGroup('Form - Orbit deck');
    try {
        var fps = 25, dur = 5, w = 960, h = 540;
        var items = app.project.items;
        function scene(name, width, height) {
            return items.addComp(name, width, height, 1, dur, fps);
        }
        function solid(c, name, rgb, width, height) {
            return c.layers.addSolid(rgb, name, width, height, 1, dur);
        }
        function tr(layer, key) {
            return layer.property('ADBE Transform Group').property(key);
        }
        var gold = [1, 0.78, 0.36], ink = [0.11, 0.075, 0.18];
        var card = scene('16 - Kite emblem', 180, 252);
        function tile(name, color, width, height, x, y, angle) {
            var layer = solid(card, name, color, width, height);
            tr(layer, 'ADBE Position').setValue([x, y]);
            tr(layer, 'ADBE Rotate Z').setValue(angle);
        }
        tile('Foil edge', gold, 180, 252, 90, 126, 0);
        tile('Ink', ink, 164, 236, 90, 126, 0);
        tile('Amber', [0.82, 0.31, 0.085], 148, 220, 90, 126, 0);
        tile('Diamond', gold, 94, 94, 90, 126, 45);
        tile('Inset', ink, 70, 70, 90, 126, 45);
        tile('Star', [1, 0.95, 0.74], 34, 34, 90, 126, 45);
        tile('Corner', ink, 21, 21, 38, 39, 45);
        tile('Countermark', gold, 21, 21, 142, 213, 45);

        // Both masks start on the same inscribed circle. Units are half HD.
        function circle(layer, mode, expansion, feather) {
            var r = h / 2, k = r * 0.55228475;
            var path = new Shape();
            path.vertices = [[r,0],[h,r],[r,h],[0,r]];
            path.inTangents = [[-k,0],[0,-k],[k,0],[0,k]];
            path.outTangents = [[k,0],[0,k],[-k,0],[0,-k]];
            path.closed = true;
            var mask = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            mask.maskMode = mode;
            mask.property('ADBE Mask Shape').setValue(path);
            mask.property('ADBE Mask Offset').setValue(expansion);
            mask.property('ADBE Mask Feather').setValue([feather, feather]);
        }
        function wave(isRing) {
            var c = scene(isRing ? '16 - Rim alpha' : '16 - Turn luma', h, h);
            if (!isRing) solid(c, 'Opaque floor', [0,0,0], h, h);
            var front = solid(c, 'Pulse', [1,1,1], h, h);
            circle(front, MaskMode.ADD, -38, 68);
            if (isRing) circle(front, MaskMode.SUBTRACT, -104, 78.5);
            var scale = tr(front, 'ADBE Scale');
            scale.setValueAtTime(8 / fps, [0,0]);
            scale.setValueAtTime(99 / fps, [295,295]);
            scale.setInterpolationTypeAtKey(1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            scale.setInterpolationTypeAtKey(2, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            return c;
        }
        var comp = scene('16 - Orbit deck', w, h);
        solid(comp, 'Midnight', [0.013,0.023,0.060], w, h);
        var turn = comp.layers.add(wave(false));
        var rim = comp.layers.add(wave(true));
        var art = comp.layers.add(card);
        turn.enabled = false;
        rim.enabled = false;
        art.enabled = false;
        var deck = solid(comp, 'Cards - Y map', [0,0,0], w, h);
        var light = solid(comp, 'Cyan - Y and alpha maps', [0,0,0], w, h);
        var camera = comp.layers.addCamera('35 mm', [w/2,h/2]);
        camera.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        tr(camera, 'ADBE Anchor Point').setValue([480,270,0]);
        tr(camera, 'ADBE Position').setValue([480,590,-870]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(w * 35 / 36);

        // Resolve layer indices only after the stack is complete.
        function makeDeck(layer, lit) {
            var effects = layer.property('ADBE Effect Parade');
            var form = effects.addProperty('tc Form');
            function put(id, val) {
                var p = form.property(id);
                if (!p) throw new Error('Missing Form field: ' + id);
                p.setValue(val);
            }
            put('tc Form-0003', 1); // Box grid
            put('tc Form-0489', 2); // Independent dimensions
            put('tc Form-0004', 760);
            put('tc Form-0005', 400);
            put('tc Form-0006', 250);
            put('tc Form-0007', 20);
            put('tc Form-0008', 10);
            put('tc Form-0009', 1);
            put('tc Form-0024', 9); // Textured Polygon
            put('tc Form-0027', art.index);
            put('tc Form-0033', 12.5);
            put('tc Form-0451', turn.index);
            put('tc Form-0453', 2); // XY, not Off
            put('tc Form-0455', 180);
            if (lit) {
                put('tc Form-0055', rim.index);
                put('tc Form-0056', 3); // Alpha to alpha
                put('tc Form-0057', 2);
                var tint = effects.addProperty('ADBE Tint');
                tint.property('ADBE Tint-0002').setValue([75/255,227/255,1,1]);
                // Native glow keeps the example independent of Deep Glow.
                var glow = effects.addProperty('ADBE Glo2');
                glow.property('ADBE Glo2-0002').setValue(10);
                glow.property('ADBE Glo2-0003').setValue(22);
                glow.property('ADBE Glo2-0004').setValue(2.6);
                layer.blendingMode = BlendingMode.ADD;
            }
        }
        makeDeck(deck, false);
        makeDeck(light, true);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
