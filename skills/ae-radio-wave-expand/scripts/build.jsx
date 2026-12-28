(function () {
    app.beginUndoGroup('Radio Waves - horizontal echo');
    try {
        var w = 1920, h = 1080, fps = 25, duration = 5, lead = 2;
        var center = [w / 2, h / 2], black = [0, 0, 0];
        var mainFrequency = 1, echoFrequency = 2, xPixels = 24;
        var matteBrightness = -13, coreBlack = 0.43;
        var makeComp = function (name, seconds) {
            return app.project.items.addComp(name, w, h, 1, seconds, fps);
        };
        var solid = function (scene, name) {
            return scene.layers.addSolid(black, name, w, h, 1, scene.duration);
        };
        var effect = function (layer, id) {
            var index = layer.property('ADBE Effect Parade').addProperty(id).propertyIndex;
            return layer.property('ADBE Effect Parade').property(index);
        };
        var noise = function (layer, contrast, brightness, scale, detail) {
            var fx = effect(layer, 'ADBE Fractal Noise');
            fx.property(4).setValue(contrast);
            fx.property(5).setValue(brightness);
            fx.property(9).setValue(1);
            fx.property(10).setValue(scale);
            fx.property(13).setValue(center);
            fx.property(16).setValue(detail);
        };
        var glow = function (layer, fraction, radius, intensity) {
            var fx = effect(layer, 'ADBE Glo2');
            fx.property(2).setValue(255 * fraction);
            fx.property(3).setValue(radius);
            fx.property(4).setValue(intensity);
        };
        var tint = function (layer, white) {
            var fx = effect(layer, 'ADBE Tint');
            fx.property(1).setValue([0, 0, 0, 1]);
            fx.property(2).setValue(white);
            fx.property(3).setValue(100);
        };

        // Render the texture before using it as a map. Only X moves on the rings.
        var field = makeComp('RW - X field', duration + lead);
        var texture = solid(field, 'Fine turbulence');
        noise(texture, 205, 0, 14, 1.5);
        var turbulence = effect(texture, 'ADBE Turbulent Displace');
        turbulence.property(2).setValue(419);
        turbulence.property(3).setValue(4);
        turbulence.property(4).setValue(center);
        turbulence.property(5).setValue(1);
        turbulence.property(6).setValue(283);

        var makeWave = function (name, frequency, expansion, color) {
            var mono = makeComp(name + ' - luma', duration + lead);
            // White on a real black solid converts fading alpha to luminance.
            solid(mono, 'Black');
            var rings = solid(mono, 'Radio Waves');
            var map = mono.layers.add(field);
            map.enabled = false;
            var wave = effect(rings, 'APC Radio Waves');
            wave.property(1).setValue(center);
            wave.property(26).setValue(frequency);
            wave.property(27).setValue(expansion);
            wave.property(32).setValue(6);
            wave.property(37).setValue([1, 1, 1, 1]);
            wave.property(38).setValue(1);
            wave.property(39).setValue(0);
            wave.property(40).setValue(5);
            wave.property(41).setValue(8);
            wave.property(42).setValue(4);
            var shift = effect(rings, 'ADBE Displacement Map');
            shift.property(1).setValue(map.index);
            shift.property(3).setValue(xPixels);
            shift.property(5).setValue(0);

            var colored = makeComp(name + ' - color', duration + lead);
            var body = colored.layers.add(mono);
            body.name = 'Cold bands';
            effect(body, 'ADBE Easy Levels2').property(4).setValue(0.56);
            tint(body, color);
            effect(body, 'ADBE HUE SATURATION').property(3).setValue(183);
            var core = colored.layers.add(mono);
            core.name = 'Warm peaks';
            core.blendingMode = BlendingMode.ADD;
            var levels = effect(core, 'ADBE Easy Levels2');
            levels.property(3).setValue(coreBlack);
            levels.property(4).setValue(0.86);
            tint(core, [1, 0.61, 0.18, 1]);
            return colored;
        };
        var comp = makeComp('Radio Waves - Echo', duration);
        var addBand = function (name, frequency, expansion, color) {
            var layer = comp.layers.add(makeWave(name, frequency, expansion, color));
            layer.startTime = -lead;
            layer.inPoint = 0;
            layer.outPoint = duration;
            glow(layer, 0.12, 14, 1.5);
            glow(layer, 0.08, 62, 1.25);
            return layer;
        };
        addBand('RW Main', mainFrequency, 5, [0.84, 0.44, 0.02, 1]);
        var echo = addBand('RW Echo', echoFrequency, 34.10, [0.84, 0.04, 0.16, 1]);
        echo.blendingMode = BlendingMode.ADD;
        var matte = solid(comp, 'Fracture - luma matte');
        noise(matte, 731, matteBrightness, 42, 6);
        echo.setTrackMatte(matte, TrackMatteType.LUMA);
        matte.enabled = false;
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
