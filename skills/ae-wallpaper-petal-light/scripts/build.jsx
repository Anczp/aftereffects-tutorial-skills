(function(){
    app.beginUndoGroup('10 - Petal currents');
    try {
        var project = app.project, w = 960, h = 540, fps = 25, dur = 5, lead = 4;
        var group = project.items.addFolder('10 - Petal currents');
        function scene(name, width, height, seconds) {
            var c = project.items.addComp(name, width, height, 1, seconds, fps);
            c.parentFolder = group;
            return c;
        }
        function solid(c, name, rgb) {
            var layer = c.layers.addSolid(rgb, name, c.width, c.height, 1, c.duration);
            layer.source.parentFolder = group;
            return layer;
        }
        function mask(layer, verts, handlesIn, handlesOut, closed) {
            var s = new Shape();
            s.vertices = verts;
            s.inTangents = handlesIn;
            s.outTangents = handlesOut;
            s.closed = closed;
            var m = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.maskMode = closed ? MaskMode.ADD : MaskMode.NONE;
            m.property('ADBE Mask Shape').setValue(s);
        }
        function effect(layer, id) {
            var fx = layer.property('ADBE Effect Parade');
            if (!fx.canAddProperty(id)) { throw new Error('Missing effect: ' + id); }
            return fx.addProperty(id);
        }
        function set(fx, id, value) {
            var p = fx.property(id);
            if (!p) { throw new Error('Missing control: ' + id); }
            p.setValue(value);
        }
        function glow(layer, radius, power) {
            var fx = effect(layer, 'ADBE Glo2');
            set(fx, 'ADBE Glo2-0002', 62);
            set(fx, 'ADBE Glo2-0003', radius);
            set(fx, 'ADBE Glo2-0004', power);
        }
        // A two-tone cutout. Keep the corners transparent for sprite sampling.
        var tile = scene('10 - Folded seed', 96, 96, dur + lead);
        mask(solid(tile, 'Shell', [1,0.19,0.49]),
            [[48,5],[83,60],[64,89],[47,79],[24,86],[13,56]],
            [[-12,5],[-2,-24],[14,2],[9,0],[9,1],[-3,15]],
            [[12,5],[1,18],[-6,-1],[-8,0],[-9,-2],[5,-25]], true);
        mask(solid(tile, 'Fold', [1,0.77,0.82]),
            [[48,5],[47,79],[24,86],[13,56]],
            [[-12,5],[-4,-16],[9,1],[-3,15]],
            [[-3,15],[-8,0],[-9,-2],[5,-25]], true);

        var silk = scene('10 - Twin arcs', w,h,dur);
        var arcs = solid(silk, 'Two open masks', [0,0,0]);
        mask(arcs, [[-15,301],[396,249],[979,55]],
            [[0,0],[-155,65],[-265,-83]], [[129,-81],[154,-65],[0,0]], false);
        mask(arcs, [[-15,438],[568,336],[979,147]],
            [[0,0],[-199,81],[-171,9]], [[161,-120],[139,-57],[0,0]], false);
        var stroke = effect(arcs, 'tc 3DStrokePath');
        set(stroke, 'tc 3DStrokePath-0002', 1);
        set(stroke, 'tc 3DStrokePath-0003', [0.98,0.16,0.61,1]);
        set(stroke, 'tc 3DStrokePath-0004', 4.5);
        set(stroke, 'tc 3DStrokePath-0066', 1);
        set(stroke, 'tc 3DStrokePath-0067', 1);
        set(stroke, 'tc 3DStrokePath-0068', 0);
        set(stroke, 'tc 3DStrokePath-0069', 0);
        set(stroke, 'tc 3DStrokePath-0070', 50);
        set(stroke, 'tc 3DStrokePath-0071', 50);

        // Build the layer stack before binding the texture by its current index.
        var flight = scene('10 - Flight', w,h,dur + lead);
        var texture = flight.layers.add(tile);
        texture.enabled = false;
        var air = solid(flight, 'Petal emitter', [0,0,0]);
        var camera = flight.layers.addCamera('Bank 19', [w/2,h/2]);
        camera.property('ADBE Transform Group').property('ADBE Rotate Z').setValue(19);
        var p = effect(air, 'tc Particular');
        set(p, 'tc Particular-0782', 2);
        set(p, 'tc Particular-0146', 9);
        set(p, 'tc Particular-0581', [259,290,0]);
        set(p, 'tc Particular-0014', 398);
        set(p, 'tc Particular-0113', 2);
        set(p, 'tc Particular-0010', 22);
        set(p, 'tc Particular-0111', 90);
        set(p, 'tc Particular-0011', 151);
        set(p, 'tc Particular-0012', 20);
        set(p, 'tc Particular-0002', 6.5);
        set(p, 'tc Particular-0703', 6);
        set(p, 'tc Particular-0066', texture.index);
        set(p, 'tc Particular-0702', 0);
        set(p, 'tc Particular-0027', 9);
        set(p, 'tc Particular-0074', 32);
        set(p, 'tc Particular-0137', 100);
        set(p, 'tc Particular-0682', 54);
        set(p, 'tc Particular-0683', 35);

        // Sample the same simulation at earlier frames instead of relying on legacy Aux.
        var train = scene('10 - Wake',w,h,dur);
        var delays = [0,2,5,8,11], alpha = [100,63,44,30,17], i, sample;
        for (i = delays.length - 1; i >= 0; i--) {
            sample = train.layers.add(flight);
            sample.name = i === 0 ? 'Head' : 'Wake - ' + delays[i] + 'f';
            sample.startTime = -lead + delays[i]/fps;
            sample.inPoint = 0;
            sample.outPoint = dur;
            sample.property('ADBE Transform Group').property('ADBE Opacity').setValue(alpha[i]);
        }
        var comp = scene('10 - Petal currents MAIN',w,h,dur);
        solid(comp, 'Midnight', [0.043,0.028,0.11]);
        var stream = comp.layers.add(silk);
        var wave = effect(stream, 'ADBE Turbulent Displace');
        set(wave, 'ADBE Turbulent Displace-0002', 22);
        set(wave, 'ADBE Turbulent Displace-0003', 208);
        wave.property('ADBE Turbulent Displace-0004').setValueAtTime(0,[605,239]);
        wave.property('ADBE Turbulent Displace-0004').setValueAtTime(dur,[235,339]);
        wave.property('ADBE Turbulent Displace-0006').setValueAtTime(0,0);
        wave.property('ADBE Turbulent Displace-0006').setValueAtTime(dur,480);
        glow(stream, 17, 0.78);
        stream.blendingMode = BlendingMode.SCREEN;
        var blossoms = comp.layers.add(train);
        glow(blossoms, 7, 0.65);
        glow(blossoms, 26, 0.56);
        blossoms.blendingMode = BlendingMode.SCREEN;
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
