(function(){
    app.beginUndoGroup('Orbital card fan');
    try {
        var fps = 25, duration = 5, count = 11;
        var sweep = 340, lag = 0.03, returnLag = 0.09;
        var paper = [1, 0.91, 0.68], ink = [0.036, 0.062, 0.13];
        var colors = [[0.08,0.44,0.51], [0.85,0.30,0.21], [0.28,0.23,0.65],
                      [0.12,0.54,0.39], [0.71,0.22,0.43], [0.18,0.33,0.63]];
        var folder = app.project.items.addFolder('Orbital Fan');
        var comp = app.project.items.addComp('Orbital Fan - Main',960,540,1,duration,fps);
        comp.parentFolder = folder;
        comp.motionBlur = true;
        comp.shutterAngle = 90;
        comp.shutterPhase = -45;

        function tile(layer, name, x, y, w, h, radius, angle, color) {
            var group = layer.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
            group.name = name;
            var paths = group.property('ADBE Vectors Group');
            var rect = paths.addProperty('ADBE Vector Shape - Rect');
            rect.property('ADBE Vector Rect Size').setValue([w,h]);
            rect.property('ADBE Vector Rect Roundness').setValue(radius);
            var fill = paths.addProperty('ADBE Vector Graphic - Fill');
            fill.property('ADBE Vector Fill Color').setValue(color);
            var tr = group.property('ADBE Vector Transform Group');
            tr.property('ADBE Vector Position').setValue([x,y]);
            tr.property('ADBE Vector Rotation').setValue(angle);
        }

        function face(id) {
            var card = app.project.items.addComp('Orbit - Face ' + id,154,214,1,duration,fps);
            card.parentFolder = folder;
            var art = card.layers.addShape();
            art.name = 'Compass ' + id;
            art.property('ADBE Transform Group').property('ADBE Position').setValue([77,107]);
            var c = colors[(id-1) % colors.length];
            // Vector groups paint from the top of Contents down the stack.
            tile(art,'North',0,-84,9,9,1,45,paper);
            tile(art,'South',0,84,9,9,1,45,paper);
            tile(art,'Core',0,0,10,10,1,45,c);
            tile(art,'Needle',0,0,8,91,4,0,paper);
            tile(art,'Beam',0,0,68,5,2,0,paper);
            tile(art,'Dial',0,0,65,65,5,45,ink);
            tile(art,'Rim',0,0,70,70,6,45,paper);
            tile(art,'Field',0,0,128,188,5,0,c);
            tile(art,'Inlay',0,0,132,192,7,0,paper);
            tile(art,'Band',0,0,146,206,9,0,ink);
            tile(art,'Paper',0,0,154,214,12,0,paper);
            return card;
        }

        var bg = comp.layers.addShape();
        bg.name = 'Midnight';
        bg.property('ADBE Transform Group').property('ADBE Position').setValue([480,270]);
        tile(bg,'Ground',0,0,960,540,0,0,[0.025,0.04,0.09]);
        // Add the tail first so the leading card stays on top. Delay only rotation.
        for (var i = count - 1; i >= 0; i--) {
            var layer = comp.layers.add(face(i+1));
            layer.name = i === 0 ? 'Lead' : 'Follow ' + i;
            layer.motionBlur = true;
            var t = layer.property('ADBE Transform Group');
            t.property('ADBE Anchor Point').setValue([77,255.5]);
            t.property('ADBE Position').setValue([480,270]);
            var r = t.property('ADBE Rotate Z');
            r.setValueAtTime(6/fps + i*lag, 0);
            r.setValueAtTime(19/fps + i*lag, sweep);
            r.setValueAtTime(45/fps + i*returnLag, sweep);
            r.setValueAtTime(95/fps + i*returnLag, 0);
            for (var k = 1; k <= r.numKeys; k++) {
                r.setInterpolationTypeAtKey(k,KeyframeInterpolationType.LINEAR,KeyframeInterpolationType.LINEAR);
            }
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
