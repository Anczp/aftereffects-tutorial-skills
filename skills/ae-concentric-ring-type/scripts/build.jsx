(function () {
    app.beginUndoGroup('PV - Orbit funnel');
    try {
        var w = 960, h = 540, cx = w / 2, cy = h / 2;
        var fps = 25, seconds = 5, last = seconds - 1 / fps;
        var radius = 215, count = 8, pitch = 44, taper = 9.6, spin = 90;
        var phrase = 'ORBIT/01', repeats = 4, slots = phrase.length * repeats;
        var rad = Math.PI / 180;
        var ring = app.project.items.addComp('Orbit - letters', w, h, 1, seconds, fps);
        var comp = app.project.items.addComp('Orbit - funnel', w, h, 1, seconds, fps);
        var i, j, a, ch, letter, text, doc, rect, tr, row, prop, size, y, start;

        function key(p, t, value) {
            p.setValueAtTime(t, value);
            var n = p.nearestKeyIndex(t);
            p.setInterpolationTypeAtKey(n, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            if (p.isSpatial) {
                p.setSpatialAutoBezierAtKey(n, false);
                p.setSpatialTangentsAtKey(n, [0, 0, 0], [0, 0, 0]);
            }
        }

        // Tangents around a horizontal circle. The nearest glyph faces the camera.
        for (i = 0; i < slots; i++) {
            ch = phrase.charAt(i % phrase.length);
            if (ch === ' ') { continue; }
            a = 360 * i / slots;
            letter = ring.layers.addText(ch);
            letter.name = 'Slot ' + (i + 1) + ' - ' + ch;
            letter.threeDLayer = true;
            text = letter.property('ADBE Text Properties').property('ADBE Text Document');
            doc = text.value;
            doc.resetCharStyle();
            doc.fontSize = 39;
            doc.fauxBold = true;
            doc.applyStroke = false;
            doc.applyFill = true;
            doc.fillColor = ch === '/' ? [1, 0.47, 0.17] : (i % phrase.length >= 6 ? [0.27, 0.91, 1] : [0.88, 0.96, 1]);
            text.setValue(doc);
            rect = letter.sourceRectAtTime(0, false);
            tr = letter.property('ADBE Transform Group');
            tr.property('ADBE Anchor Point').setValue([rect.left + rect.width / 2, rect.top + rect.height / 2, 0]);
            tr.property('ADBE Position').setValue([cx + radius * Math.sin(a * rad), cy, -radius * Math.cos(a * rad)]);
            tr.property('ADBE Rotate Y').setValue(-a);
            // Dim the rear arc so that mirrored letters do not drown the front.
            prop = tr.property('ADBE Opacity');
            for (j = 0; j <= 4; j++) {
                key(prop, last * j / 4, 62 + 38 * Math.cos((a + spin * j / 4) * rad));
            }
        }

        comp.layers.addSolid([0.018, 0.032, 0.082], 'Ink', w, h, 1, seconds);
        // Build eight live instances. First reveal a cylinder, then taper it.
        for (i = count - 1; i >= 0; i--) {
            row = comp.layers.add(ring);
            row.name = 'Orbit ' + (i + 1);
            row.threeDLayer = true;
            row.collapseTransformation = true;
            tr = row.property('ADBE Transform Group');
            tr.property('ADBE Anchor Point').setValue([cx, cy, 0]);
            y = cy + (i - (count - 1) / 2) * pitch;
            prop = tr.property('ADBE Position');
            key(prop, 0.64, [cx, cy, 0]);
            key(prop, 1.84, [cx, y, 0]);
            if (i > 0) {
                start = 0.96 + i * 0.08;
                row.inPoint = start;
                key(tr.property('ADBE Opacity'), start, 0);
                key(tr.property('ADBE Opacity'), start + 0.28, 100);
                size = 100 - taper * i;
                prop = tr.property('ADBE Scale');
                key(prop, 2.12, [100, 100, 100]);
                key(prop, 3.32, [size, size, size]);
            }
            prop = tr.property('ADBE Rotate Y');
            key(prop, 0, 0);
            key(prop, last, -spin);
        }

        var cam = comp.layers.addCamera('Orbit - 24 mm', [cx, cy]);
        cam.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(w * 24 / 36);
        tr = cam.property('ADBE Transform Group');
        tr.property('ADBE Anchor Point').setValue([cx, cy, 0]);
        prop = tr.property('ADBE Position');
        key(prop, 0, [cx, cy - 285, -495]);
        key(prop, 0.64, [cx, cy - 285, -495]);
        key(prop, 1.84, [cx, cy - 214, -797]);
        key(prop, 3.32, [cx, cy - 280, -780]);
        key(prop, 4.16, [cx, cy - 514, -612]);
        key(prop, last, [cx, cy - 698, -325]);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
