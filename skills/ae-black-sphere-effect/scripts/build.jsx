(function(){
    app.beginUndoGroup('Black sphere - two vortex discs');
    try {
        var W = 960, H = 540, T = 5, fps = 25;
        var black = [0,0,0], white = [1,1,1];
        var comp = app.project.items.addComp('Black sphere | Orbit', W,H,1,T,fps);
        var base = comp.layers.addSolid(black,'Night',W,H,1,T);
        var effects = base.property('ADBE Effect Parade');
        var need = ['tc Particular','CC Flo Motion','ADBE Gaussian Blur 2'];
        var i;
        for (i=0; i<need.length; i++) {
            if (!effects.canAddProperty(need[i])) throw new Error('Missing effect: '+need[i]);
        }
        function add(layer, id) {
            var fx = layer.property('ADBE Effect Parade');
            if (!fx.canAddProperty(id)) throw new Error('Cannot add '+id+' on '+layer.name);
            return fx.addProperty(id);
        }
        function prop(fx, suffix) {
            var key = fx.matchName+'-'+suffix, p = fx.property(key);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE || p.propertyValueType === PropertyValueType.NO_VALUE) {
                throw new Error('Unsupported effect property: '+key);
            }
            return p;
        }
        function put(fx, id, value) {
            var p = prop(fx,id);
            if (typeof value === 'number' && ((p.hasMin && value<p.minValue) || (p.hasMax && value>p.maxValue))) {
                throw new Error('Check effect version: '+p.matchName);
            }
            p.setValue(value);
        }
        function circle(layer, r, feather, subtract) {
            var x = layer.width/2, y = layer.height/2, k = r*0.55228475;
            var s = new Shape();
            s.vertices = [[x,y-r],[x+r,y],[x,y+r],[x-r,y]];
            s.inTangents = [[-k,0],[0,-k],[k,0],[0,k]];
            s.outTangents = [[k,0],[0,k],[-k,0],[0,-k]];
            s.closed = true;
            var m = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.maskMode = subtract ? MaskMode.SUBTRACT : MaskMode.ADD;
            m.property('ADBE Mask Shape').setValue(s);
            m.property('ADBE Mask Feather').setValue([feather,feather]);
        }
        // A small opaque strip in a transparent plate; tint at birth, not by a private gradient.
        var tex = app.project.items.addComp('Orbit | Stripe',160,40,1,T,fps);
        tex.layers.addSolid(white,'Stripe alpha',152,8,1,T);
        function vortex(scene, upright) {
            var sample = scene.layers.add(tex);
            sample.enabled = false;
            sample.collapseTransformation = false;
            var layer = scene.layers.addSolid(black,upright?'Iris | Vortex Tube':'Orbit | Vortex Tube',W,H,1,T);
            var fx = add(layer,'tc Particular');
            // Modern Sphere / independent XYZ / Sprite. Both plates use their own layer index.
            put(fx,'0782',3);
            put(fx,'0577',2);
            put(fx,'0014',upright?400:1060);
            put(fx,'0015',0);
            put(fx,'0016',upright?330:1060);
            put(fx,'0011',0);
            put(fx,'0146',upright?320:420);
            put(fx,'0002',2.8);
            put(fx,'0703',6);
            put(fx,'0066',sample.index);
            put(fx,'0701',100);
            put(fx,'0726',100);
            put(fx,'0027',upright?19:30);
            put(fx,'0074',24);
            put(fx,'0628',2);
            put(fx,'0638',1);
            put(fx,'0615',3);
            put(fx,'0618',upright?210:460);
            put(fx,'0625',0);
            put(fx,'0616',100);
            put(fx,'0617',50);
            put(fx,'0290',upright?90:14);
            var tint = prop(fx,'0070'), frame, n;
            for (frame=0; frame<fps*T; frame+=3) {
                tint.setValueAtTime(frame/fps,frame%6===0?[0.86,0.16,0.17,1]:[1,0.9,0.81,1]);
                n = tint.numKeys;
                tint.setInterpolationTypeAtKey(n,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);
            }
            if (upright) {
                var flo = add(layer,'CC Flo Motion');
                put(flo,'0002',[W/2,H/2]);
                put(flo,'0003',-100);
                var matte = scene.layers.addSolid(black,'Core | Alpha cut',300,300,1,T);
                circle(matte,113,3,false);
                if (typeof layer.setTrackMatte === 'function') layer.setTrackMatte(matte,TrackMatteType.ALPHA_INVERTED);
                else layer.trackMatteType = TrackMatteType.ALPHA_INVERTED;
                matte.enabled = false;
            }
            return layer;
        }
        vortex(comp,false);
        var eye = app.project.items.addComp('Orbit | Iris',W,H,1,T,fps);
        vortex(eye,true);
        var discs = app.project.items.addComp('Orbit | Crossed planes',W,H,1,T,fps);
        function plane(scene,label,r,angle,inner,opacity) {
            var d = 2*r+48;
            var l = scene.layers.addSolid(white,label,d,d,1,T);
            circle(l,r,inner?5:0,false);
            if (inner) circle(l,inner,inner>200?32:15,true);
            l.threeDLayer = true;
            var tr = l.property('ADBE Transform Group');
            tr.property('ADBE Rotate X').setValue(angle);
            tr.property('ADBE Opacity').setValue(opacity);
        }
        plane(discs,'Ecliptic',342,-76,0,100);
        plane(discs,'Polar',159,14,0,100);
        var halo = comp.layers.add(discs);
        halo.collapseTransformation = true;
        var blur = add(halo,'ADBE Gaussian Blur 2');
        put(blur,'0001',21);
        put(blur,'0003',0);
        halo.property('ADBE Transform Group').property('ADBE Opacity').setValue(72);
        var core = comp.layers.addSolid(black,'Event horizon',350,350,1,T);
        circle(core,132,15,false);
        var iris = comp.layers.add(eye);
        iris.blendingMode = BlendingMode.ADD;
        var turn = iris.property('ADBE Transform Group').property('ADBE Rotate Z');
        turn.setValueAtTime(0,-18);
        turn.setValueAtTime(T,82);
        plane(comp,'Outer belt',393,-76,385,48);
        plane(comp,'Rim',184,14,177,58);
        return comp;
    } finally {app.endUndoGroup();}
}());
