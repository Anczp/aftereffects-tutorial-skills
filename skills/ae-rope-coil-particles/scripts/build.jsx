(function(){
    app.beginUndoGroup('Coil | Woven currents');
    try {
        var items = app.project.items, W = 960, H = 540, D = 5, FPS = 25;
        var comp = items.addComp('Coil | Woven currents', W, H, 1, D, FPS);
        comp.layers.addSolid([0.017,0.03,0.075], 'Indigo', W, H, 1, D);

        // A shaded disc is a small stack of nested ellipses, all in one shape layer.
        function disc(tex, name, x, y, r, base, light) {
            var s = tex.layers.addShape(), i, k, rgb, a, group, contents;
            s.name = name;
            s.property('ADBE Transform Group').property('ADBE Position').setValue([x,y]);
            var root = s.property('ADBE Root Vectors Group');
            for (i=0; i<=12; i++) {
                a = i/12;
                rgb = [];
                for (k=0; k<3; k++) rgb.push((base[k]*(1-a) + light[k]*a)/255);
                group = root.addProperty('ADBE Vector Group');
                group.name = 'Tone ' + i;
                contents = group.property('ADBE Vectors Group');
                contents.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size')
                    .setValue([2*r*(1-0.20*a),2*r*(1-0.87*a)]);
                contents.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color')
                    .setValue([rgb[0],rgb[1],rgb[2],1]);
                if (group.propertyIndex !== 1) group.moveTo(1);
            }
        }
        function vector(p, k, x, y) {
            var n = p.keyInSpatialTangent(k).length, v = [x,y];
            while (v.length < n) v.push(0);
            return v;
        }
        function route(p, arc) {
            var k, values = [[365,270-arc*0.7,0],[610,270+arc,0],[850,270-arc*0.45,0]];
            for (k=0; k<3; k++) p.setValueAtTime(k*2.48, values[k]);
            for (k=1; k<=3; k++) {
                p.setInterpolationTypeAtKey(k,KeyframeInterpolationType.LINEAR,KeyframeInterpolationType.LINEAR);
                p.setSpatialAutoBezierAtKey(k,false);
                p.setSpatialContinuousAtKey(k,false);
                p.setSpatialTangentsAtKey(k,vector(p,k,k===1?0:-82,0),vector(p,k,k===3?0:82,0));
            }
        }
        function strand(id, y, arc, spin, phase, triple) {
            var rig = items.addComp('Coil | System '+id,W,H,1,D,FPS);
            var tex = items.addComp('Coil | Section '+id,256,256,1,D,FPS);
            disc(tex,'Turquoise',84,120,56,[5,69,126],[106,255,243]);
            disc(tex,'Amber',177,120,39,[184,60,17],[255,232,124]);
            if (triple) disc(tex,'Orchid',145,178,31,[115,23,121],[255,157,228]);
            var src = rig.layers.add(tex);
            src.enabled = false;
            var plate = rig.layers.addSolid([1,1,1],'Coil '+id,W,H,1,D);
            var lamp = rig.layers.addLight('Emitter',[480,270]);
            lamp.lightType = LightType.POINT;
            lamp.property('ADBE Light Options Group').property('ADBE Light Intensity').setValue(100);
            route(lamp.property('ADBE Transform Group').property('ADBE Position'),arc);
            var effects = plate.property('ADBE Effect Parade');
            if (!effects.canAddProperty('tc Particular')) throw new Error('Trapcode Particular required');
            var fx = effects.addProperty('tc Particular');
            function set(code, value, menu) {
                var key = 'tc Particular-' + code, p = fx.property(key);
                if (!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE ||
                    (menu && (!p.hasMax || p.maxValue!==menu))) throw new Error('Check Particular: '+key);
                p.setValue(value);
            }
            set('0782',4,7); // Light(s)
            set('0146',200);
            set('0014',0);
            set('0011',0);
            set('0013',0);
            set('0002',6);
            set('0703',6,6); // Sprite
            set('0066',src.index);
            set('0702',1);
            set('0726',0);
            set('0027',triple ? 39 : 33);
            set('0683',spin); // Degrees per second, not the legacy turns field.
            set('0749',-104);
            set('0042',72);
            set('0046',1);
            set('0309',phase);
            if (fx.property('tc Particular-0066').value!==src.index ||
                Math.abs(fx.property('tc Particular-0683').value-spin)>0.01) throw new Error('Check Sprite and Z spin');
            var view = comp.layers.add(rig);
            view.property('ADBE Transform Group').property('ADBE Position').setValue([480,y]);
        }
        // Separate systems keep the default light prefix local to each rig.
        strand('B',365,-49,-432,3940,false);
        strand('A',175,52,540,0,true);
        return comp;
    } finally {app.endUndoGroup();}
}());
