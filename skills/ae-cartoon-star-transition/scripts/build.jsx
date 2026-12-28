(function(){
    app.beginUndoGroup('Star stream | random still');
    try {
        var items = app.project.items;
        var comp = items.addComp('Star stream | sticker pass',960,540,1,5,25);
        var flow = items.addComp('Star stream | spray',960,540,1,5,25);
        var pool = items.addComp('Star stream | two silhouettes',180,180,1,2,25);
        function effect(layer,name) {
            var list = layer.property('ADBE Effect Parade');
            if (!list.canAddProperty(name)) throw Error('Missing required effect: ' + name);
            return list.addProperty(name);
        }
        function star(n,start) {
            var l = pool.layers.addShape(), shape = new Shape(), v = [], a = [], b = [];
            l.name = n + ' tips';
            l.inPoint = start;
            l.outPoint = start+1;
            l.property('ADBE Transform Group').property('ADBE Position').setValue([90,90]);
            for (var j=0; j<2*n; j++) {
                var angle = j*Math.PI/n-Math.PI/2, radius = j%2 ? (n===5 ? 38 : 32) : 77;
                var x = Math.cos(angle), y = Math.sin(angle), handle = (n===6 && j%2) ? 20 : 0;
                v.push([x*radius,y*radius]);
                a.push([y*handle,-x*handle]); b.push([-y*handle,x*handle]);
            }
            shape.vertices = v; shape.inTangents = a; shape.outTangents = b; shape.closed = true;
            var root = l.property('ADBE Root Vectors Group');
            root.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(shape);
            root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([1,1,1,1]);
        }
        star(5,0); star(6,1);
        var source = flow.layers.add(pool);
        source.enabled = false;
        var colors = [[253/255,253/255,253/255,1],[218/255,144/255,254/255,1],[139/255,211/255,247/255,1]];
        var sprays = [], i;
        for (i=0;i<3;i++) sprays.push(flow.layers.addSolid([0,0,0],['Pearl','Orchid','Sky'][i],960,540,1,5));
        var camera = flow.layers.addCamera('35 mm | diagonal',[480,270]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(960*35/36);
        var tr = camera.property('ADBE Transform Group');
        tr.property('ADBE Anchor Point').setValue([480,270,0]);
        tr.property('ADBE Position').setValue([740,270,-850]);
        tr.property('ADBE Rotate Z').setValue(19);
        function set(f,id,v,max) {
            var key = 'tc Particular-' + id, p = f.property(key);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE || (max && p.maxValue !== max)) throw Error('Check Particular version: ' + key);
            p.setValue(v);
            if (typeof v === 'number' && Math.abs(p.value-v)>0.001) throw Error('Particular rejected ' + key);
        }
        for (i=0;i<sprays.length;i++) {
            var fx = effect(sprays[i],'tc Particular');
            set(fx,'0782',1,7); // Point
            set(fx,'0581',[94,270,0]);
            set(fx,'0146',10); set(fx,'0230',720+i*391);
            set(fx,'0113',2,6); // Directional
            set(fx,'0010',32); set(fx,'0111',90);
            set(fx,'0011',245); set(fx,'0012',59);
            set(fx,'0711',36); set(fx,'0715',30);
            set(fx,'0002',3);
            set(fx,'0703',6,6); // Sprite, not a layer emitter
            set(fx,'0066',source.index);
            set(fx,'0067',5,11); // Random - Still Frame
            set(fx,'0702',1); set(fx,'0700',100);
            set(fx,'0070',colors[i]);
            set(fx,'0027',37); set(fx,'0074',62);
            set(fx,'0137',100); set(fx,'0279',1);
        }
        var top = comp.layers.add(flow);
        top.name = 'Paint | color';
        var brush = effect(top,'ADBE Brush Strokes');
        brush.property('ADBE Brush Strokes-0001').setValue(135);
        brush.property('ADBE Brush Strokes-0002').setValue(2);
        brush.property('ADBE Brush Strokes-0003').setValue(5);
        var backing = top.duplicate();
        backing.moveAfter(top);
        backing.name = 'Paint | white expansion';
        effect(backing,'ADBE Simple Choker').property('ADBE Simple Choker-0002').setValue(-4);
        effect(backing,'ADBE Fill').property('ADBE Fill-0002').setValue([1,1,1,1]);
        return comp;
    } finally { app.endUndoGroup(); }
}());
