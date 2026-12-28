(function(){
    app.beginUndoGroup('Ripple grove');
    try {
        var items = app.project.items, comp = items.addComp('Ripple grove',960,540,1,5,25);
        var i, j, angle, rise = 3.8, radius = 154, levels = 11;
        function solid(c,n,color) {return c.layers.addSolid(color,n,c.width,c.height,1,5);}
        function tr(l) {return l.property('ADBE Transform Group');}
        function fx(l,id) {
            var g = l.property('ADBE Effect Parade');
            if (!g.canAddProperty(id)) throw Error('Cannot add '+id+' on '+l.name);
            return g.addProperty(id);
        }
        function p(g,id) {
            var v = g.property(g.matchName+'-'+id);
            if (!v) throw Error('Missing property '+g.matchName+'-'+id);
            return v;
        }
        function glow(l,r,k) {
            var f = fx(l,'ADBE Glo2');
            p(f,'0002').setValue(158); p(f,'0003').setValue(r); p(f,'0004').setValue(k);
        }
        // A moving, softly blurred height field. All effects are inside the map comp.
        var map = items.addComp('Ripple grove | height',480,480,1,5,25);
        solid(map,'Floor',[0.23,0.23,0.23]);
        var rings = map.layers.addShape(); rings.name = 'Wave crests';
        tr(rings).property('ADBE Position').setValue([240,240]);
        for (i=0;i<6;i++) {
            var g = rings.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group').property('ADBE Vectors Group');
            var size = g.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size');
            size.expression = 'var d=2+('+i*126+'+time*112)%756; [d,d]';
            var stroke = g.addProperty('ADBE Vector Graphic - Stroke');
            stroke.property('ADBE Vector Stroke Width').setValue(31);
            stroke.property('ADBE Vector Stroke Color').setValue([1,1,1]);
        }
        p(fx(rings,'ADBE Gaussian Blur 2'),'0001').setValue(22);
        solid(comp,'Midnight',[0.009,0.016,0.041]);
        // Mask the rendered Form plate, not its input solid.
        var lake = items.addComp('Ripple grove | lake',960,540,1,5,25);
        var src = lake.layers.add(map); src.enabled = false; src.collapseTransformation = false;
        var ground = solid(lake,'Form | displaced lake',[0,0,0]);
        var form = fx(ground,'tc Form');
        p(form,'0004').setValue(875);
        // Keep the default linked dimensions; a single Z sample makes a sheet.
        p(form,'0007').setValue(105); p(form,'0008').setValue(91); p(form,'0009').setValue(1);
        p(form,'0517').setValue([480,432,0]);
        p(form,'0012').setValue(77);
        p(form,'0033').setValue(1.55); p(form,'0034').setValue(38);
        p(form,'0036').setValue([0.16,0.51,0.81,1]);
        p(form,'0159').setValue(1.8);
        p(form,'0066').setValue(src.index);
        p(form,'0067').setValue(31);
        p(form,'0070').setValue(src.index);
        var water = comp.layers.add(lake);
        water.blendingMode = BlendingMode.SCREEN;
        tr(water).property('ADBE Opacity').setValue(58);
        var edge = new Shape();
        edge.vertices = [[480,372],[966,440],[480,508],[-6,440]];
        edge.inTangents = [[-268,0],[0,-38],[268,0],[0,38]];
        edge.outTangents = [[268,0],[0,38],[-268,0],[0,-38]];
        edge.closed = true;
        var matte = water.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
        matte.maskMode = MaskMode.ADD;
        matte.property('ADBE Mask Shape').setValue(edge);
        matte.property('ADBE Mask Feather').setValue([96,42]);

        // Sweep out tiers of branches with a point emitter. Return to the trunk after each tip.
        function tree(n,seed,rate,size,drift,col,phase) {
            var l = solid(comp,n,[0,0,0]); l.blendingMode = BlendingMode.SCREEN;
            tr(l).property('ADBE Opacity').setValue(phase ? 78 : 92);
            var f = fx(l,'tc Particular');
            var times = [0,0.32], pts = [[480,424,0],[480,361,0]];
            for (var k=0;k<levels*6;k++) {
                var u = k/(levels*6), y = 361-269*u, a = k*2.399963+phase;
                var length = radius*(1-u)*(0.82+0.17*Math.cos(k*3.3));
                var dt = (rise-0.32)/(levels*6);
                times.push(0.32+(k+0.5)*dt,0.32+(k+1)*dt);
                pts.push([480+length*Math.cos(a),y+length*0.14,length*Math.sin(a)],[480,y-269/(levels*6),0]);
            }
            p(f,'0581').setValuesAtTimes(times,pts);
            // Short upper branches need fewer births; only the amber pass draws the trunk.
            var trunkRate = phase ? 0 : 82;
            p(f,'0146').setValuesAtTimes([0,0.32,0.36,rise*0.55,rise-0.04,rise],
                [trunkRate,trunkRate,rate,rate*0.8,rate*0.24,0]);
            p(f,'0230').setValue(seed);
            p(f,'0011').setValue(drift); p(f,'0013').setValue(0);
            p(f,'0002').setValue(6);
            p(f,'0027').setValue(size); p(f,'0074').setValue(44);
            p(f,'0075').setValue(32); p(f,'0070').setValue(col);
            glow(l,10,0.26);
        }
        tree('Amber needles',41,440,1.95,1.8,[1,0.54,0.12,1],0);
        tree('Candle dust',47,135,2.75,5,[1,0.8,0.36,1],1.3);
        var star = comp.layers.addShape(); star.name = 'Crown';
        var root = star.property('ADBE Root Vectors Group');
        var shape = new Shape(), v = [], tan = [];
        for (j=0;j<10;j++) {
            angle = j*Math.PI/5 - Math.PI/2;
            var r = j%2 ? 9 : 21;
            v.push([r*Math.cos(angle),r*Math.sin(angle)]); tan.push([0,0]);
        }
        shape.vertices = v; shape.inTangents = tan; shape.outTangents = tan; shape.closed = true;
        root.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(shape);
        root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([1,0.86,0.47]);
        tr(star).property('ADBE Position').setValue([480,78]);
        tr(star).property('ADBE Scale').setValuesAtTimes([rise-0.08,rise+0.16,rise+0.44],[[0,0],[125,125],[100,100]]);
        glow(star,24,0.65);
        return comp;
    } finally {app.endUndoGroup();}
}());
