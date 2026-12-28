(function(){
    app.beginUndoGroup('Amber blade - two Particular passes');
    try {
        var items = app.project.items;
        var comp = items.addComp('Amber blade',960,540,1,5,25);
        var bg = comp.layers.addSolid([0.028,0.043,0.095],'Night',960,540,1,5);
        function effect(l,id) {
            var fx=l.property('ADBE Effect Parade');
            if (!fx.canAddProperty(id)) throw Error('Cannot add effect: '+id);
            return fx.addProperty(id);
        }
        if (!bg.property('ADBE Effect Parade').canAddProperty('tc Particular')) throw Error('Trapcode Particular required');
        function tr(l,id) { return l.property('ADBE Transform Group').property('ADBE '+id); }
        function glow(l,r,a) {
            var g=effect(l,'ADBE Glo2');
            g.property('ADBE Glo2-0003').setValue(r);
            g.property('ADBE Glo2-0004').setValue(a);
        }
        function polygon(c,name,points,rgb) {
            var l=c.layers.addShape(), s=new Shape(); l.name=name;
            tr(l,'Position').setValue([0,0]);
            s.vertices=points; s.closed=true;
            var root=l.property('ADBE Root Vectors Group');
            root.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(s);
            root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(rgb);
            return l;
        }
        // Original faceted blade. Its spine runs from [280,350] to [806,114].
        polygon(comp,'Grip',[[138,406],[276,344],[285,365],[148,430]],[0.34,0.19,0.135,1]);
        polygon(comp,'Pommel',[[127,408],[151,396],[166,429],[141,440]],[0.94,0.55,0.155,1]);
        polygon(comp,'Steel',[[266,326],[735,116],[806,114],[757,163],[291,375]],[0.42,0.55,0.74,1]);
        polygon(comp,'Facet',[[280,351],[806,114],[757,163],[291,375]],[0.115,0.17,0.32,1]);
        var edge=polygon(comp,'Edge',[[289,370],[754,158],[806,114],[758,166],[291,376]],[1,0.77,0.39,1]);
        glow(edge,24,1.15);
        polygon(comp,'Guard',[[224,298],[247,288],[324,406],[297,418]],[0.95,0.58,0.17,1]);
        polygon(comp,'Jewel',[[250,347],[271,330],[291,353],[269,369]],[1,0.94,0.59,1]);
        var strip=items.addComp('500x100 - streak source',500,100,1,5,25);
        var core=polygon(strip,'Taper',[[8,50],[316,41],[492,50],[316,59]],[1,0.73,0.26,1]);
        glow(core,16,1.2);
        // Repeat the texture as editable layers instead of guessing a version-specific sprite menu.
        var i;
        for (i=0; i<12; i++) {
            var ray=comp.layers.add(strip), shift=(i*47%109)-54, size=10+(i*7%14);
            ray.name='Streak '+(i+1);
            ray.blendingMode=BlendingMode.ADD;
            tr(ray,'Scale').setValue([size,size]);
            tr(ray,'Rotate Z').setValue(-24.16);
            var offset=(i*0.37)%1.45;
            var phase='var u=((time+'+offset+')%1.45)/1.45; ';
            tr(ray,'Position').expression=phase+'[280+526*u,350-236*u+('+shift+')];';
            tr(ray,'Opacity').expression=phase+'92*Math.sin(u*Math.PI);';
            if (tr(ray,'Position').expressionError || tr(ray,'Opacity').expressionError) throw Error('Invalid streak expression '+i);
        }
        function pass(name,rate,speed,life,diameter,tint) {
            var l=comp.layers.addSolid([0,0,0],name,960,540,1,5);
            l.blendingMode=BlendingMode.ADD;
            var fx=effect(l,'tc Particular');
            function prop(k) {
                var p=fx.property('tc Particular-'+k);
                if (!p) throw Error('Missing Particular control: '+k);
                return p;
            }
            prop('0146').setValue(rate);
            prop('0011').setValue(speed);
            prop('0012').setValue(20);
            prop('0013').setValue(20);
            prop('0002').setValue(life);
            prop('0027').setValue(diameter);
            prop('0074').setValue(rate===40 ? 36 : 0);
            prop('0075').setValue(rate===40 ? 64 : 0);
            prop('0070').setValue(tint);
            var xyz=prop('0581');
            for (var j=0; j<=5; j++) xyz.setValueAtTime(j,j%2 ? [780,126,0] : [280,350,0]);
            for (j=1; j<=xyz.numKeys; j++) xyz.setInterpolationTypeAtKey(j,KeyframeInterpolationType.LINEAR,KeyframeInterpolationType.LINEAR);
            glow(l,rate===40 ? 17 : 10,0.85);
        }
        pass('Particular - gold dust',100,100,3,2.3,[1,0.54,0.12,1]);
        pass('Particular - bright heads',40,40,2,4.5,[1,0.84,0.46,1]);
        var cam=comp.layers.addCamera('Blade camera',[480,270]);
        tr(cam,'Position').setValue([480,270,-960]);
        tr(cam,'Anchor Point').setValue([480,270,0]);
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(960);
        return comp;
    } finally {app.endUndoGroup();}
}());
