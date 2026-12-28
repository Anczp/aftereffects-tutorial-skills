(function(){
    app.beginUndoGroup('Snowfall - letterpress');
    try {
        var duration = 5.6, fps = 25, w = 960, h = 540;
        var fxName = 'tc Particular';
        var comp = app.project.items.addComp('Snowfall - landing', w, h, 1, duration, fps);
        var paper = comp.layers.addSolid([0.016,0.045,0.092], 'Midnight', w, h, 1, duration);
        if (!paper.property('ADBE Effect Parade').canAddProperty(fxName)) {
            throw new Error('Trapcode Particular is required.');
        }
        function tr(layer, id) {
            return layer.property('ADBE Transform Group').property(id);
        }
        function level(layer, y) {
            layer.threeDLayer = true;
            tr(layer, 'ADBE Rotate X').setValue(-90);
            tr(layer, 'ADBE Position').setValue([w/2,y,0]);
        }
        function particleLayer(label) {
            var layer = comp.layers.addSolid([0,0,0], label, w, h, 1, duration);
            layer.property('ADBE Effect Parade').addProperty(fxName);
            return layer;
        }
        function field(layer, id) {
            var key = fxName + '-' + id;
            var p = layer.property('ADBE Effect Parade').property(fxName).property(key);
            if (!p) { throw new Error('Missing control: ' + key); }
            return p;
        }
        function put(layer, id, value) {
            field(layer, id).setValue(value);
        }
        function flakes(layer, life, radius, variation, opacity, opacityRand, gravity) {
            put(layer, '0011', 0);
            put(layer, '0013', 0);
            put(layer, '0703', 1);
            put(layer, '0002', life);
            put(layer, '0027', radius);
            put(layer, '0074', variation);
            put(layer, '0033', opacity);
            put(layer, '0075', opacityRand);
            put(layer, '0017', gravity);
        }

        // Keep the transparent source cropped closely around the glyphs.
        var source = app.project.items.addComp('Snowfall - type', 144, 460, 1, duration, fps);
        var word = 'SNOW', i, glyph, text, doc, bounds, fit;
        for (i = 0; i < word.length; i++) {
            glyph = source.layers.addText(word.charAt(i));
            text = glyph.property('ADBE Text Properties').property('ADBE Text Document');
            doc = text.value;
            doc.resetCharStyle();
            doc.fontSize = 120;
            doc.fauxBold = true;
            doc.applyFill = true;
            doc.fillColor = [0.84,0.96,1];
            doc.applyStroke = false;
            text.setValue(doc);
            bounds = glyph.sourceRectAtTime(0, false);
            fit = 100 * Math.min(122/bounds.width, 91/bounds.height);
            tr(glyph, 'ADBE Anchor Point').setValue([bounds.left+bounds.width/2,bounds.top+bounds.height/2]);
            tr(glyph, 'ADBE Scale').setValue([fit,fit]);
            tr(glyph, 'ADBE Position').setValue([72,57.5+i*115]);
        }
        var stencil = comp.layers.add(source);
        level(stencil, -20);
        var camera = comp.layers.addCamera('Snowfall - overhead', [480,270]);
        camera.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        camera.transform.pointOfInterest.setValue([480,305,0]);
        tr(camera, 'ADBE Position').setValueAtTime(0, [660,-495,-830]);
        tr(camera, 'ADBE Position').setValueAtTime(4.8, [480,-495,-830]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1020);
        var floor = comp.layers.addSolid([0.35,0.42,0.5], 'Catch plane', w, h, 1, duration);
        level(floor, 382);
        var snow = particleLayer('01 - Letter snow');
        var air = particleLayer('02 - Fine snow');

        // Layer emitter and the first layer collider, not the built-in ground.
        put(snow, '0782', 5);
        put(snow, '0115', stencil.index);
        put(snow, '0016', 0);
        flakes(snow, 6, 2.25, 46, 100, 73, 270);
        put(snow, '0690', 1);
        put(snow, '0123', floor.index);
        put(snow, '0124', 1);
        put(snow, '0125', 3);
        if (field(snow, '0115').value !== stencil.index || field(snow, '0123').value !== floor.index) {
            throw new Error('Check the Particular emitter and bounce layer links.');
        }
        stencil.enabled = false;
        floor.enabled = false;
        var rate = field(snow, '0146');
        rate.setValueAtTime(0, 2400);
        rate.setValueAtTime(0.6, 8000);
        rate.setValueAtTime(2.8, 8000);
        rate.setValueAtTime(3.4, 0);

        // Independent box: faint moving grains remain after the letters settle.
        put(air, '0782', 2);
        put(air, '0581', [480,100,0]);
        put(air, '0577', 1);
        put(air, '0014', 1120);
        put(air, '0146', 760);
        flakes(air, 4, 1.15, 75, 58, 46, 58);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
