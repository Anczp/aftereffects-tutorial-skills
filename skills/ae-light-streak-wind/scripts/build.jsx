(function(){
    app.beginUndoGroup('18 - Prism wake');
    try {
        var w = 960, h = 540, dur = 5.2, fps = 25;
        var comp = app.project.items.addComp('18 - Prism wake', w, h, 1, dur, fps);
        function solid(name, rgb) {
            return comp.layers.addSolid(rgb, name, w, h, 1, dur);
        }
        function tr(layer, key) {
            return layer.property('ADBE Transform Group').property(key);
        }
        function effect(layer, id) {
            var group = layer.property('ADBE Effect Parade');
            if (!group.canAddProperty(id)) { throw new Error('Missing effect: ' + id); }
            var idx = group.addProperty(id).propertyIndex;
            return layer.property('ADBE Effect Parade').property(idx);
        }
        solid('Night', [0.016, 0.021, 0.069]);
        var guide = comp.layers.addLight('Wake guide', [56, 395]);
        guide.lightType = LightType.POINT;
        var path = tr(guide, 'ADBE Position');
        var knots = [
            [0, [56,395,0], [0,0,0], [16,-156,0]],
            [1.52, [287,133,0], [-115,0,0], [130,0,0]],
            [3.24, [645,336,0], [-146,0,0], [110,0,0]],
            [4.72, [894,112,0], [0,115,0], [0,0,0]]
        ];
        var i;
        for (i = 0; i < knots.length; i++) {
            path.setValueAtTime(knots[i][0], knots[i][1]);
        }
        for (i = 0; i < knots.length; i++) {
            path.setInterpolationTypeAtKey(i+1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            path.setSpatialAutoBezierAtKey(i+1, false);
            path.setSpatialContinuousAtKey(i+1, false);
            path.setSpatialTangentsAtKey(i+1, knots[i][2], knots[i][3]);
        }
        // Sample the local normal so the cross section turns with the light.
        function track(delay, offset, threeD) {
            return 'var g=thisComp.layer("Wake guide").transform.position;\n' +
                'var t=Math.min(4.72,Math.max(0,time-' + delay + '));\n' +
                'var p=g.valueAtTime(t), a=g.valueAtTime(t-0.02), b=g.valueAtTime(t+0.02);\n' +
                'var x=b[0]-a[0], y=b[1]-a[1];\n' +
                'var k=(' + offset + ')/Math.max(0.001,Math.sqrt(x*x+y*y));\n' +
                '[p[0]-y*k,p[1]+x*k' + (threeD ? ',0' : '') + '];';
        }
        var rose = [1,0.31,0.65,1], ice = [0.32,0.91,1,1], pearl = [1,0.84,0.98,1];
        function rail(n) {
            var layer = solid('Rail ' + (n+3), [0,0,0]);
            var fx = effect(layer, 'tc Particular');
            function set(id, val) { fx.property('tc Particular-' + id).setValue(val); }
            set('0782', 1);
            set('0011', 0);
            set('0012', 0);
            set('0013', 0);
            set('0002', 4.1);
            set('0027', n === 0 ? 2.35 : 1.75);
            set('0029', 28);
            set('0070', n === 0 ? pearl : rose);
            var rate = fx.property('tc Particular-0146');
            rate.setValueAtTime(0, 340);
            rate.setValueAtTime(4.68, 340);
            rate.setValueAtTime(4.72, 0);
            fx.property('tc Particular-0581').expression = track(0, 13*n, true);
        }
        for (i = -2; i <= 2; i++) { rail(i); }
        var halo = solid('Bloom - rails only', [1,1,1]);
        halo.adjustmentLayer = true;
        function glow(radius, intensity) {
            var fx = effect(halo, 'ADBE Glo2');
            fx.property('ADBE Glo2-0002').setValue(32);
            fx.property('ADBE Glo2-0003').setValue(radius);
            fx.property('ADBE Glo2-0004').setValue(intensity);
        }
        glow(9, 0.9);
        glow(40, 0.56);
        // Delayed copies travel along the same guide instead of freezing at birth.
        function shard(j) {
            var layer = comp.layers.addShape();
            layer.name = 'Kite ' + (j+1);
            var birth = (j*6+2)/fps, r = 4+(j*5)%8;
            var off = (j%2 ? -1 : 1)*(38+(j*17)%52);
            layer.inPoint = birth;
            var shapes = layer.property('ADBE Root Vectors Group');
            var diamond = new Shape();
            diamond.vertices = [[0,-1.5*r],[r,0],[0,1.5*r],[-r,0]];
            diamond.inTangents = [[0,0],[0,0],[0,0],[0,0]];
            diamond.outTangents = [[0,0],[0,0],[0,0],[0,0]];
            diamond.closed = true;
            shapes.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(diamond);
            shapes.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([ice,pearl,rose][j%3]);
            tr(layer,'ADBE Anchor Point').setValue([0,0]);
            tr(layer,'ADBE Position').expression = track(birth, off, false);
            var rot = tr(layer,'ADBE Rotate Z');
            rot.setValueAtTime(birth, j*19);
            rot.setValueAtTime(dur-0.04, j*19 + (dur-birth)*55);
            var scale = tr(layer,'ADBE Scale');
            scale.setValueAtTime(birth, [0,0]);
            scale.setValueAtTime(birth+0.24, [100,100]);
        }
        for (i = 0; i < 18; i++) { shard(i); }
        return comp;
    } finally { app.endUndoGroup(); }
}());
