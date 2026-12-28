(function(){
    app.beginUndoGroup('Hearts - disc burst and drift');
    try {
        var W = 960, H = 540, fps = 25, T = 5;
        var comp = app.project.items.addComp('Hearts | Disc burst',W,H,1,T,fps);
        var field = app.project.items.addComp('Hearts | Depth layers',W,H,1,T,fps);
        var night = comp.layers.addSolid([0.034,0.012,0.085],'Night',W,H,1,T);
        var test = night.property('ADBE Effect Parade');
        if (!test.canAddProperty('tc Particular')) throw new Error('Missing Trapcode Particular (tc Particular)');
        if (!test.canAddProperty('PEDG2')) throw new Error('Missing Deep Glow 2 (PEDG2)');
        function add(layer,id) {
            var fx = layer.property('ADBE Effect Parade');
            if (!fx.canAddProperty(id)) throw new Error('Cannot add '+id+' on '+layer.name);
            return fx.addProperty(id);
        }
        function set(fx,id,value) {
            var key = fx.matchName+'-'+id;
            var p = fx.property(key);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE || p.propertyValueType === PropertyValueType.NO_VALUE) {
                throw new Error('Unsupported effect property: '+key);
            }
            if (typeof value === 'number' && ((p.hasMin && value<p.minValue) || (p.hasMax && value>p.maxValue))) {
                throw new Error('Check effect version: '+key);
            }
            p.setValue(value);
        }
        var tex = app.project.items.addComp('Hearts | White alpha',300,300,1,T,fps);
        var art = tex.layers.addShape();
        art.name = 'Heart silhouette';
        art.property('ADBE Transform Group').property('ADBE Position').setValue([150,150]);
        var root = art.property('ADBE Root Vectors Group');
        var path = new Shape();
        // A deep notch and pointed tip stay readable on the small distant sprites.
        path.vertices = [[0,-53],[128,-43],[0,121],[-128,-43]];
        path.inTangents = [[-37,-95],[0,-88],[38,-41],[0,65]];
        path.outTangents = [[37,-95],[0,65],[-38,-41],[0,-88]];
        path.closed = true;
        root.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(path);
        root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([1,1,1,1]);
        var src = field.layers.add(tex);
        src.enabled = false;
        src.collapseTransformation = false;
        // Back to front: fast little sparks, a broken middle band, slow inner petals
        // and a few large readable silhouettes. Normal alpha keeps overlaps colored.
        var bands = [
            {name:'Violet | Far',   rgb:[143,92,255], count:37, speed:133, size:7,  alpha:68, spread:22, drift:62, tilt:45},
            {name:'Coral | Mid',    rgb:[255,95,57],  count:18, speed:98,  size:13, alpha:88, spread:16, drift:52, tilt:23},
            {name:'Orchid | Inner', rgb:[242,75,229], count:12, speed:53,  size:12, alpha:93, spread:11, drift:44, tilt:18},
            {name:'Rose | Near',    rgb:[255,32,104], count:8,  speed:117, size:24, alpha:98, spread:9,  drift:35, tilt:10}
        ];
        var i, b, c, layer, fx;
        for (i=0; i<bands.length; i++) {
            b = bands[i];
            c = b.rgb;
            layer = field.layers.addSolid([0,0,0],b.name,W,H,1,T);
            layer.blendingMode = BlendingMode.NORMAL;
            fx = add(layer,'tc Particular');
            // Point emitter, one Explode event. Disc is the direction, not the emitter shape.
            set(fx,'0529',2);
            set(fx,'0146',b.count);
            set(fx,'0113',4);
            set(fx,'0010',b.spread);
            set(fx,'0011',b.speed);
            set(fx,'0012',56);
            set(fx,'0230',100000+i*241);
            set(fx,'0002',6);
            set(fx,'0018',0.8);
            // Displace > Turbulence Field (not Environment > Air Turbulence).
            set(fx,'0042',b.drift);
            set(fx,'0045',1.12);
            set(fx,'0046',7);
            // Current Sprite controls: separate texture, fill and camera-facing switch.
            set(fx,'0703',6);
            set(fx,'0066',src.index);
            set(fx,'0702',i===0?0:1);
            set(fx,'0701',100);
            set(fx,'0070',[c[0]/255,c[1]/255,c[2]/255,1]);
            set(fx,'0137',b.tilt);
            set(fx,'0279',i===0?1:0);
            set(fx,'0027',b.size);
            set(fx,'0074',i===3?18:35);
            set(fx,'0033',b.alpha);
        }
        // Remap the actual simulation, not the particle plate scale: push the
        // launch forward, then leave the outer hearts room to move at 4-5 s.
        var burst = comp.layers.add(field);
        burst.timeRemapEnabled = true;
        var clock = burst.property('ADBE Time Remapping');
        if (!clock || !clock.numKeys) throw new Error('Cannot retime the particle field');
        while (clock.numKeys>1) clock.removeKey(clock.numKeys);
        var times = [0,0.32,1.2,4,T];
        var positions = [0,0.64,1.28,1.92,2.08];
        var slopes = [2.45,1.48,0.40,0.16,0.16];
        for (i=0; i<times.length; i++) clock.setValueAtTime(times[i],positions[i]);
        for (i=0; i<times.length; i++) {
            var key = clock.nearestKeyIndex(times[i]);
            var ease = new KeyframeEase(slopes[i],33.33);
            clock.setInterpolationTypeAtKey(key,KeyframeInterpolationType.BEZIER,KeyframeInterpolationType.BEZIER);
            clock.setTemporalAutoBezierAtKey(key,false);
            clock.setTemporalContinuousAtKey(key,false);
            clock.setTemporalEaseAtKey(key,[ease],[ease]);
        }
        var glow = comp.layers.addSolid([1,1,1],'All hearts | Bloom',W,H,1,T);
        glow.adjustmentLayer = true;
        fx = add(glow,'PEDG2');
        set(fx,'0017',42);
        set(fx,'0018',0.14);
        return comp;
    } finally {app.endUndoGroup();}
}());
