(function () {
    app.beginUndoGroup('Twin Atlas Flip');
    try {
        var order = 'radial'; // radial | columns | inward
        var spread = 72, flight = 20, jitter = 3; // frames, flight must be even
        var fps = 25, cols = 11, rows = 5, w = 116, h = 144;
        var make = function (name) {
            return app.project.items.addComp(name, w * cols, h * rows, 1, 5, fps);
        };
        var front = make('Atlas - Solar'), back = make('Atlas - Lunar');
        var comp = make('Twin Atlas Flip');
        comp.bgColor = [0.025, 0.04, 0.09];
        var ink = [0.04, 0.1, 0.21], paper = [1, 0.94, 0.78];
        var rect = function (layer, size, offset, radius, color) {
            var root = layer.property('ADBE Root Vectors Group');
            // Put each accent above the solid face and reacquire it after reordering.
            root.addProperty('ADBE Vector Group').moveTo(1);
            var paths = root.property(1).property('ADBE Vectors Group');
            var p = paths.addProperty('ADBE Vector Shape - Rect');
            p.property('ADBE Vector Rect Size').setValue(size);
            p.property('ADBE Vector Rect Position').setValue(offset);
            p.property('ADBE Vector Rect Roundness').setValue(radius);
            paths.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
        };
        var tile = function (atlas, isBack, r, c, start) {
            var x = (c + 0.5) * w, y = (r + 0.5) * h;
            var id = (r + 1) + ':' + (c + 1);
            var art = atlas.layers.addShape();
            art.name = id;
            art.property('ADBE Transform Group').property('ADBE Position').setValue([x, y]);
            var base = isBack ? paper : [0.08 + r * 0.03, 0.21 + c * 0.023, 0.51 + r * 0.05];
            var accent = isBack ? ink : [1, 0.5 + c * 0.032, 0.22];
            rect(art, [106, 134], [0, 0], 12, base);
            rect(art, [58, 58], [0, -4], 29, accent);
            if (isBack) {
                rect(art, [48, 48], [11, -12], 24, base);
            } else {
                rect(art, [74, 5], [0, 9], 2, paper);
            }
            rect(art, [14 + c * 4, 4], [0, 46], 2, accent);
            rect(art, [7, 7], [-38 + r * 7, -48], 4, accent);
            var layer = comp.layers.add(atlas);
            layer.name = (isBack ? 'B ' : 'F ') + id;
            var mask = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            var s = new Shape(), a = c * w, b = r * h;
            s.vertices = [[a,b],[a+w,b],[a+w,b+h],[a,b+h]];
            s.inTangents = s.outTangents = [[0,0],[0,0],[0,0],[0,0]];
            s.closed = true;
            mask.property('ADBE Mask Shape').setValue(s);
            var tr = layer.property('ADBE Transform Group');
            tr.property('ADBE Anchor Point').setValue([x, y]);
            var pos = tr.property('ADBE Position'), scale = tr.property('ADBE Scale');
            var mid = (start + flight / 2) / fps;
            if (isBack) { layer.inPoint = mid; } else { layer.outPoint = mid; }
            var k, t, u, lift;
            for (k = isBack ? flight / 2 : 0; k <= (isBack ? flight : flight / 2); k++) {
                t = (start + k) / fps;
                u = k / flight;
                lift = Math.sin(Math.PI * u);
                scale.setValueAtTime(t, [100 * Math.abs(Math.cos(Math.PI * u)), 100 + 6 * lift]);
                pos.setValueAtTime(t, [x, y - 9 * lift]);
            }
        };
        var r, c, rank, start;
        for (r = 0; r < rows; r++) {
            for (c = 0; c < cols; c++) {
                rank = Math.sqrt(Math.pow((c - 5) * w, 2) + Math.pow((r - 2) * h, 2)) / Math.sqrt(Math.pow(5 * w, 2) + Math.pow(2 * h, 2));
                if (order === 'columns') { rank = c / 10; }
                if (order === 'inward') { rank = 1 - rank; }
                start = 12 + Math.round(spread * rank + jitter * ((r * 17 + c * 7) % 13) / 12);
                tile(front, false, r, c, start);
                tile(back, true, r, c, start);
            }
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
