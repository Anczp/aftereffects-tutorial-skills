(function(){
    app.beginUndoGroup('Ball - shared tracking data');
    try {
        var comp = app.project.items.addComp('Rally - shared track',960,540,1,5,25);
        var base = comp.layers.addSolid([0.08,0.035,0.094],'Arena',960,540,1,5);
        function panel(layer) { return layer.property('ADBE Effect Parade'); }
        function add(layer,id) {
            var fx = panel(layer);
            if (!fx.canAddProperty(id)) throw Error('Required effect unavailable: ' + id);
            return fx.addProperty(id);
        }
        if (!panel(base).canAddProperty('tc Particular')) throw Error('Trapcode Particular required');
        function tr(l,key) { return l.property('ADBE Transform Group').property('ADBE '+key); }
        function rect(name,color,w,h,x,y) {
            var s = comp.layers.addSolid(color,name,w,h,1,5);
            tr(s,'Position').setValue([x,y]);
        }
        rect('Table rim',[0.62,0.76,1],814,368,480,270);
        rect('Table',[0.064,0.16,0.42],806,360,480,270);
        rect('Centre line',[0.43,0.61,0.93],806,2,480,270);
        rect('Net shadow',[0.035,0.064,0.18],9,386,486,274);
        rect('Net',[0.69,0.84,1],4,390,480,270);
        rect('West paddle',[0.99,0.23,0.12],12,92,87,270);
        rect('East paddle',[0.06,0.88,0.79],12,92,873,270);
        // Replace with [composition seconds, x, y] in 960 x 540; one contiguous visible interval.
        var samples = [[0,106,270],[0.45,473,163],[0.92,854,263],[1.4,488,382],
                       [1.88,106,270],[2.32,470,152],[2.8,854,277],[3.35,480,384],
                       [3.88,106,272],[4.36,490,160],[4.84,854,266]];
        var target = comp.layers.addNull(5);
        target.name = 'Ball track';
        target.threeDLayer = true;
        var path = tr(target,'Position'), i, t, pt, linear = KeyframeInterpolationType.LINEAR;
        for (i=0; i<samples.length; i++) {
            pt = samples[i]; t = pt[0];
            if (!isFinite(t) || !isFinite(pt[1]) || !isFinite(pt[2]) || t<0 || t>=5 || (i && t<=samples[i-1][0]))
                throw Error('Invalid tracking sample ' + i);
            path.setValueAtTime(t,[pt[1],pt[2],0]);
        }
        if (path.numKeys<2) throw Error('Need two or more tracking samples');
        for (i=1; i<=path.numKeys; i++) {
            path.setInterpolationTypeAtKey(i,linear,linear);
            path.setSpatialAutoBezierAtKey(i,false);
            path.setSpatialContinuousAtKey(i,false);
            path.setSpatialTangentsAtKey(i,[0,0,0],[0,0,0]);
        }
        var start = path.keyTime(1), last = path.keyTime(path.numKeys);
        function follow(p,d) {
            if (!p || !p.canSetExpression) throw Error('Tracking control not linkable');
            p.expression = 'var v=thisComp.layer("Ball track").transform.position; ' + (d===2 ? '[v[0],v[1]];' : '[v[0],v[1],0];');
            if (p.expressionError) throw Error(p.expressionError);
        }
        function trim(l) { l.inPoint=start; l.outPoint=Math.min(5,last+comp.frameDuration); }
        var emitter = comp.layers.addLight('Emitter',[480,270]);
        emitter.lightType = LightType.POINT;
        follow(tr(emitter,'Position'),3);
        trim(emitter);
        function oval(name,w,h,rgb,a) {
            var layer = comp.layers.addShape(); layer.name=name;
            var root=layer.property('ADBE Root Vectors Group');
            root.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([w,h]);
            root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(rgb);
            tr(layer,'Opacity').setValue(a);
            layer.blendingMode=BlendingMode.ADD;
            follow(tr(layer,'Position'),2); trim(layer);
            return layer;
        }
        var ball = oval('Ball',20,20,[1,0.92,0.7,1],100);
        var glow = add(ball,'ADBE Glo2');
        glow.property('ADBE Glo2-0003').setValue(37);
        glow.property('ADBE Glo2-0004').setValue(1.65);
        // Use the ordinary 2D source point when the optional Optical Flares is registered.
        var list=app.effects, optical='', item;
        for (i=0; i<list.length; i++) {
            item=list[i];
            if (/^(?:VC |Video Copilot )?Optical Flares$/i.test(item.displayName) || /^(?:VC )?Optical Flares$/i.test(item.matchName)) {
                optical=item.matchName; break;
            }
        }
        if (optical) {
            var lens=comp.layers.addSolid([0,0,0],'Optical Flares - direct XY',960,540,1,5);
            lens.blendingMode=BlendingMode.ADD; trim(lens);
            var of=add(lens,optical), source=null, p;
            for (i=1; i<=of.numProperties; i++) {
                p=of.property(i);
                if (/^(position ?xy|position|位置 ?xy|位置)$/i.test(p.name) &&
                    (p.propertyValueType===PropertyValueType.TwoD_SPATIAL || p.propertyValueType===PropertyValueType.TwoD)) source=p;
            }
            if (!source) throw Error('Optical Flares: check version and 2D Position XY control');
            follow(source,2);
            tr(lens,'Opacity').setValue(52);
        } else {
            oval('Native flare - streak',112,3,[1,0.37,0.08,1],60);
            oval('Native flare - amber',44,44,[1,0.32,0.03,1],23);
        }
        var trail=comp.layers.addSolid([0,0,0],'Particular - ball sparks',960,540,1,5);
        trail.blendingMode=BlendingMode.ADD;
        var sparks=add(trail,'tc Particular');
        function ctrl(id) {
            var q=sparks.property('tc Particular-'+id);
            if (!q) throw Error('Missing Particular parameter: '+id);
            return q;
        }
        follow(ctrl('0581'),3);
        ctrl('0011').setValue(68);
        ctrl('0013').setValue(0);
        ctrl('0002').setValue(0.34);
        ctrl('0065').setValue(36);
        ctrl('0027').setValue(4.4);
        ctrl('0074').setValue(65);
        ctrl('0070').setValue([1,0.36,0.045,1]);
        var rate=ctrl('0146');
        if (start>0) rate.setValueAtTime(0,0);
        rate.setValueAtTime(start,430);
        rate.setValueAtTime(last,0);
        for (i=1; i<=rate.numKeys; i++) rate.setInterpolationTypeAtKey(i,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);
        add(trail,'ADBE Glo2').property('ADBE Glo2-0003').setValue(14);
        target.moveToBeginning();
        return comp;
    } finally {app.endUndoGroup();}
}());
