(function(){
    app.beginUndoGroup('Orbit Gallery - Form');
    try {
        var fps = 25, duration = 5, w = 960, h = 540;
        var items = app.project.items, i, found = false;
        var effects = app.effects;
        for (i = 0; i < effects.length; i++) {
            if (effects[i].matchName === 'tc Form') { found = true; break; }
        }
        if (!found) { throw new Error('Trapcode Form (tc Form) is required.'); }

        function transform(layer, id) {
            return layer.property('ADBE Transform Group').property(id);
        }
        function travel(p, startFrame, a, endFrame, b) {
            p.setValueAtTime(startFrame / fps, a);
            p.setValueAtTime(endFrame / fps, b);
            var k, j, zero, linear = KeyframeInterpolationType.LINEAR;
            for (k = 1; k <= p.numKeys; k++) {
                if (p.isSpatial) {
                    p.setSpatialAutoBezierAtKey(k, false);
                    p.setSpatialContinuousAtKey(k, false);
                    zero = [];
                    var count = p.keyInSpatialTangent(k).length;
                    for (j = 0; j < count; j++) { zero.push(0); }
                    p.setSpatialTangentsAtKey(k, zero, zero);
                }
                p.setInterpolationTypeAtKey(k, linear, linear);
            }
        }

        // Original portrait tile. Keep both dimensions below 500 px.
        var tile = items.addComp('22 - Meridian tile', 230, 400, 1, duration, fps);
        var ink = [0.035,0.095,0.19], mint = [0.42,0.97,0.84];
        var blue = [0.08,0.24,0.42], cream = [1,0.88,0.59];
        function mark(label, width, height, x, y, radius, angle, color) {
            var s = tile.layers.addShape();
            s.name = label;
            var root = s.property('ADBE Root Vectors Group');
            var path = root.addProperty('ADBE Vector Shape - Rect');
            path.property('ADBE Vector Rect Size').setValue([width,height]);
            path.property('ADBE Vector Rect Roundness').setValue(radius);
            var fill = root.addProperty('ADBE Vector Graphic - Fill');
            fill.property('ADBE Vector Fill Color').setValue(color);
            transform(s, 'ADBE Anchor Point').setValue([0,0]);
            transform(s, 'ADBE Position').setValue([x,y]);
            transform(s, 'ADBE Rotate Z').setValue(angle);
        }
        mark('Edge', 226,396,115,200,19,0,mint);
        mark('Field', 212,382,115,200,14,0,ink);
        mark('Meridian', 4,324,115,200,2,0,blue);
        mark('Disk', 166,166,115,200,83,0,blue);
        mark('Orbit', 136,136,115,200,68,0,mint);
        mark('Shadow', 118,118,115,200,59,0,ink);
        mark('Compass', 78,78,115,200,5,45,cream);
        mark('Core', 37,37,115,200,18,0,ink);
        mark('North', 30,30,115,52,15,0,cream);
        mark('South', 70,9,115,351,4,0,mint);

        // A moving feathered stripe controls both size and yaw.
        var map = items.addComp('22 - Sweep', w, h, 1, duration, fps);
        var g = 116 / 255;
        map.layers.addSolid([g,g,g], 'Size floor', w,h,1,duration);
        var band = map.layers.addSolid([1,1,1], 'White crest', w,h,1,duration);
        var mask = band.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
        var rect = new Shape();
        rect.vertices = [[405,-80],[555,-80],[555,620],[405,620]];
        rect.inTangents = [[0,0],[0,0],[0,0],[0,0]];
        rect.outTangents = [[0,0],[0,0],[0,0],[0,0]];
        rect.closed = true;
        mask.property('ADBE Mask Shape').setValue(rect);
        mask.property('ADBE Mask Feather').setValue([106,0]);
        travel(transform(band,'ADBE Position'), 0,[-153,270], 124,[1092,270]);

        var comp = items.addComp('22 - Orbit Gallery', w,h,1,duration,fps);
        comp.layers.addSolid([0.009,0.019,0.052], 'Midnight', w,h,1,duration);
        var field = comp.layers.add(map), art = comp.layers.add(tile);
        field.enabled = false;
        art.enabled = false;
        var plane = comp.layers.addSolid([0,0,0], 'Form - orbit Y', w,h,1,duration);
        var camera = comp.layers.addCamera('Gallery view', [480,270]);
        camera.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        transform(camera,'ADBE Position').setValue([480,42,-718]);
        transform(camera,'ADBE Anchor Point').setValue([480,284,0]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1100);

        // Resolve the primary system only, after all layers are in place.
        var stack = plane.property('ADBE Effect Parade');
        var index = stack.addProperty('tc Form').propertyIndex;
        function prop(id) {
            var p = stack.property(index).property(id);
            if (!p || p.matchName !== id) { throw new Error('Missing Form control: ' + id); }
            return p;
        }
        function set(id, value) {
            var p = prop(id);
            p.setValue(value);
            if (Math.abs(p.value - value) > 0.001) { throw new Error('Check Form value: ' + id); }
        }
        set('tc Form-0003', 3); // Sphere - Layered
        set('tc Form-0489', 1); // XYZ linked
        set('tc Form-0004', 500);
        set('tc Form-0007', 18);
        set('tc Form-0008', 1);
        set('tc Form-0009', 1);
        set('tc Form-0024', 9); // Textured Polygon
        set('tc Form-0027', art.index);
        set('tc Form-0033', 31);
        set('tc Form-0070', field.index); // Size map
        set('tc Form-0451', field.index); // Rotation map Y
        set('tc Form-0455', 392);
        set('tc Form-0303', 76); // Individual tile yaw
        travel(prop('tc Form-0013'), 19,109, 109,448);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
