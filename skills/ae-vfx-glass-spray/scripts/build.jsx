(function(){
    app.beginUndoGroup('Glass spray - cut edge');
    try {
        var fps = 25, duration = 5, w = 960, h = 540;
        var comp = app.project.items.addComp('17 Glass spray', w, h, 1, duration, fps);
        var white = [1, 1, 1], ice = [0.53, 0.82, 0.96];

        function keys(prop, frames, values) {
            var i;
            for (i = 0; i < frames.length; i++) {
                prop.setValueAtTime(frames[i] / fps, values[i]);
                prop.setInterpolationTypeAtKey(i + 1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            }
        }

        // Coordinates are local to the center. Keep every facet on its own layer.
        function facet(target, name, points, color, opacity, width) {
            var layer = target.layers.addShape();
            layer.name = name;
            var tr = layer.property('ADBE Transform Group');
            tr.property('ADBE Anchor Point').setValue([0, 0]);
            tr.property('ADBE Position').setValue([target.width / 2, target.height / 2]);
            tr.property('ADBE Opacity').setValue(opacity);
            var root = layer.property('ADBE Root Vectors Group');
            var shape = new Shape(), i, tangents = [];
            for (i = 0; i < points.length; i++) { tangents.push([0, 0]); }
            shape.vertices = points;
            shape.inTangents = tangents;
            shape.outTangents = tangents;
            shape.closed = true;
            root.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(shape);
            root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
            if (width) {
                var stroke = root.addProperty('ADBE Vector Graphic - Stroke');
                stroke.property('ADBE Vector Stroke Color').setValue(white);
                stroke.property('ADBE Vector Stroke Width').setValue(width);
            }
            return layer;
        }

        // The boundary key is outside the visible loop, so frame 0 is not doubled.
        function sprite(label, points, period) {
            var src = app.project.items.addComp('17 Prism ' + label, 160, 160, 1, period / fps, fps);
            var face = facet(src, 'Smoked glass', points, ice, 100, 2);
            var flash = facet(src, 'Reflection', [points[0], points[1], [-3, 9]], white, 100, 0);
            var rim = facet(src, 'Bevel', [points[0], points[3], [points[3][0] + 6, points[3][1] - 6]], white, 100, 0);
            var times = [0, period / 4, period / 2, period * 3 / 4, period];
            var layers = [face, flash, rim], i;
            for (i = 0; i < layers.length; i++) {
                keys(layers[i].property('ADBE Transform Group').property('ADBE Scale'), times,
                    [[100, 100], [9, 100], [77, 100], [9, 100], [100, 100]]);
            }
            keys(face.property('ADBE Transform Group').property('ADBE Opacity'), times, [34, 72, 15, 65, 34]);
            keys(flash.property('ADBE Transform Group').property('ADBE Opacity'), times, [12, 2, 80, 8, 12]);
            var sourceLayer = comp.layers.add(src);
            sourceLayer.enabled = false;
            return sourceLayer;
        }

        var matte = app.project.items.addComp('17 Birth strip', w, h, 1, duration, fps);
        facet(matte, 'Chipped edge', [[178,-109],[215,-85],[171,-16],[188,20],[141,112],[99,91],[132,19],[118,-7]], white, 100, 0);
        var emitter = comp.layers.add(matte);
        emitter.threeDLayer = true;
        emitter.enabled = false;
        var thin = sprite('Needle', [[-10,-66],[17,-25],[5,65],[-13,15]], 32);
        var broad = sprite('Plate', [[-31,-54],[39,-21],[21,59],[-39,9]], 52);
        var chip = sprite('Chip', [[-19,-63],[32,4],[-3,60],[-26,47]], 40);

        function control(fx, id) {
            var field = fx.property('tc Particular-' + id);
            if (!field) { throw new Error('Missing tc Particular-' + id); }
            return field;
        }

        function spray(name, src, seed, size, rate) {
            var layer = comp.layers.addSolid([0,0,0], name, w, h, 1, duration);
            var parade = layer.property('ADBE Effect Parade');
            if (!parade.canAddProperty('tc Particular')) { throw new Error('Trapcode Particular required'); }
            var fx = parade.addProperty('tc Particular');
            // Main system: Layer emitter, then Sprite. Read layer indices after insertion.
            control(fx, '0782').setValue(5);
            control(fx, '0115').setValue(emitter.index);
            control(fx, '0016').setValue(0);
            control(fx, '0011').setValue(56);
            control(fx, '0012').setValue(20);
            control(fx, '0230').setValue(seed);
            control(fx, '0703').setValue(6);
            control(fx, '0066').setValue(src.index);
            control(fx, '0067').setValue(7);
            control(fx, '0002').setValue(3);
            control(fx, '0027').setValue(size);
            control(fx, '0074').setValue(78);
            control(fx, '0137').setValue(100);
            control(fx, '0279').setValue(0.5);
            control(fx, '0017').setValue(0);
            control(fx, '0018').setValue(0);
            control(fx, '0749').setValue(-125);
            control(fx, '0750').setValue(-36);
            keys(control(fx, '0146'), [5, 7, 36, 56], [0, rate, rate, 0]);
            keys(layer.property('ADBE Transform Group').property('ADBE Opacity'), [103,124], [100,0]);
        }

        spray('17 Needles', thin, 100000, 23, 1050);
        spray('17 Chips', chip, 100810, 16, 1250);
        spray('17 Plates', broad, 101360, 36, 460);
        var grade = comp.layers.addSolid(white, '17 Silver - Tint', w, h, 1, duration);
        grade.adjustmentLayer = true;
        grade.property('ADBE Effect Parade').addProperty('ADBE Tint');
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
