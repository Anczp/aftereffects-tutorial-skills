(function () {
    app.beginUndoGroup('Spark to double counter');
    try {
        var comp = app.project.items.addComp('Spark to Sun', 1280, 720, 1, 5, 30);
        var ink = comp.layers.addSolid([1, 0.78, 0.33], 'Sun | outline and counters', 1280, 720, 1, 5);
        var masks = ink.property('ADBE Mask Parade');
        function polygon(points) {
            var s = new Shape(), v = [], z = [], i;
            for (i = 0; i < points.length; i++) {
                v.push([640 + points[i][0], 360 + points[i][1]]);
                z.push([0, 0]);
            }
            s.vertices = v;
            s.inTangents = z;
            s.outTangents = z;
            s.closed = true;
            return s;
        }
        function morph(label, mode, a, b, start) {
            if (a.length !== b.length) { throw new Error(label + ': vertex count'); }
            var m = masks.addProperty('ADBE Mask Atom');
            m.name = label;
            m.maskMode = mode;
            var p = m.property('ADBE Mask Shape');
            p.setValueAtTime(start, polygon(a));
            p.setValueAtTime(3.6, polygon(b));
            if (mode === MaskMode.SUBTRACT) {
                var opacity = m.property('ADBE Mask Opacity');
                opacity.setValueAtTime(start, 0);
                opacity.setValueAtTime(start + 0.3, 100);
            }
        }
        // Clockwise in screen coordinates. Tips become side midpoints.
        morph('Body', MaskMode.ADD,
            [[0,-290],[82,-82],[300,0],[82,82],[0,290],[-82,82],[-300,0],[-82,-82]],
            [[0,-250],[180,-250],[180,0],[180,250],[0,250],[-180,250],[-180,0],[-180,-250]], 0.6);
        morph('Upper window', MaskMode.SUBTRACT,
            [[-2,-56],[2,-56],[2,-52],[-2,-52]],
            [[-108,-180],[108,-180],[108,-34],[-108,-34]], 1.2);
        morph('Lower window', MaskMode.SUBTRACT,
            [[-2,52],[2,52],[2,56],[-2,56]],
            [[-108,34],[108,34],[108,180],[-108,180]], 1.5);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
