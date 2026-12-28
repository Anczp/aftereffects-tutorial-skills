(function(){
    app.beginUndoGroup('Apricot pop grid');
    try {
        var items = app.project.items;
        var comp = items.addComp('Apricot | pop grid',960,540,1,5,25);
        comp.layers.addSolid([0.075,0.17,0.32],'Midnight blue',960,540,1,5);
        var host = comp.layers.addSolid([0,0,0],'Particular | 10 x 6',960,540,1,5);
        var effects = host.property('ADBE Effect Parade');
        if (!effects.canAddProperty('tc Particular')) throw Error('Trapcode Particular is required for the sprite grid.');

        var unit = items.addComp('Apricot | birth animation',144,144,1,5,25);
        var sticker = items.addComp('Apricot | layered artwork',144,144,1,5,25);
        // Add each detail as a new top layer. The cream silhouette stays at the bottom.
        function oval(name,x,y,w,h,angle,color) {
            var layer = sticker.layers.addShape();
            layer.name = name;
            var shapes = layer.property('ADBE Root Vectors Group');
            shapes.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([w,h]);
            shapes.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
            var t = layer.property('ADBE Transform Group');
            t.property('ADBE Anchor Point').setValue([0,0]);
            t.property('ADBE Position').setValue([72+x,72+y]);
            t.property('ADBE Rotate Z').setValue(angle);
        }
        var cream = [1,1,0.95,1], ink = [0.18,0.07,0.14,1];
        oval('Fruit border',0,7,101,94,0,cream);
        oval('Leaf border',12,-36,51,31,-26,cream);
        oval('Peel',0,7,90,84,0,[0.98,0.22,0.08,1]);
        oval('Apricot',-2,3,84,72,0,[1,0.56,0.1,1]);
        oval('Leaf',12,-36,39,20,-26,[0.02,0.62,0.38,1]);
        oval('Gleam',-21,-17,21,10,-33,cream);
        oval('Left eye',-17,5,10,15,0,ink);
        oval('Right eye',17,5,10,15,0,ink);
        oval('Smile',0,18,16,10,0,ink);
        var art = unit.layers.add(sticker);
        var tr = art.property('ADBE Transform Group');
        tr.property('ADBE Anchor Point').setValue([72,72]);
        tr.property('ADBE Position').setValue([72,72]);
        var s = tr.property('ADBE Scale'), r = tr.property('ADBE Rotate Z');
        s.setValueAtTime(0,[0,0]);
        s.setValueAtTime(14/25,[100,100]);
        s.setInterpolationTypeAtKey(2,KeyframeInterpolationType.LINEAR,KeyframeInterpolationType.LINEAR);
        r.setValueAtTime(0,-26);
        r.setValueAtTime(14/25,0);
        s.expression = 'var t=time-key(2).time; var v=velocityAtTime(key(2).time-thisComp.frameDuration/10);\n' +
                       't<0 ? value : value + v*0.1*Math.sin(4*Math.PI*t)/Math.exp(2*t);';
        if (s.expressionError) throw Error(s.expressionError);
        var source = comp.layers.add(unit);
        source.moveAfter(host);
        source.enabled = false;
        var fx = effects.addProperty('tc Particular');
        function set(id,v,menuMax) {
            var name = 'tc Particular-' + id, p = fx.property(name);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE || (menuMax && p.maxValue !== menuMax)) throw Error('Check Particular version: ' + name);
            p.setValue(v);
            if (p.value !== v) throw Error('Particular rejected ' + name);
            return p;
        }
        set('0782',2,7); // Box
        set('0577',2,2); // independent axes
        set('0014',864); set('0015',450); set('0016',0);
        set('0771',1);
        set('0221',10); set('0222',6); set('0223',1);
        set('0224',2,4); // horizontal; use 1 for scattered order
        set('0011',0);
        set('0002',10);
        var rate = set('0146',20);
        rate.setValueAtTime(0,20);
        rate.setValueAtTime(3,0);
        rate.setInterpolationTypeAtKey(1,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);
        set('0703',6,6); // Sprite
        set('0066',source.index);
        set('0067',2,11); // Start at Birth - Play Once
        set('0700',0); set('0701',0); // Preserve the source RGB, including the face.
        set('0027',45);
        return comp;
    } finally { app.endUndoGroup(); }
}());
