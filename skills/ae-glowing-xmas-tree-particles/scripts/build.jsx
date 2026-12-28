(function(){
    app.beginUndoGroup('Gilt spiral');
    try {
        var items = app.project.items;
        var comp = items.addComp('Gilt spiral',960,540,1,5,25);
        var rise = 4, radius = 193, turns = 3, i;
        function tr(l) {return l.property('ADBE Transform Group');}
        function add(l,id) {
            var fx = l.property('ADBE Effect Parade');
            if (!fx.canAddProperty(id)) throw Error('Cannot add '+id+' on '+l.name);
            return fx.addProperty(id);
        }
        function p(f,id) {
            var v = f.property(f.matchName+'-'+id);
            if (!v) throw Error('Missing '+f.matchName+'-'+id);
            return v;
        }
        function glow(l,r,k) {
            var g = add(l,'ADBE Glo2');
            p(g,'0002').setValue(95); p(g,'0003').setValue(r); p(g,'0004').setValue(k);
        }
        function card(c,n,w,h,col) {return c.layers.addSolid(col,n,w,h,1,5);}
        function bind(v,expr) {
            if (!v.canSetExpression) throw Error('Cannot link '+v.matchName);
            v.expression = expr;
            if (v.expressionError) throw Error(v.expressionError);
        }
        card(comp,'Umber',960,540,[0.038,0.019,0.012]);
        var ctrl = comp.layers.addNull(5);
        ctrl.name = 'Cone'; ctrl.threeDLayer = true;
        tr(ctrl).property('ADBE Anchor Point').setValue([0,0,0]);
        tr(ctrl).property('ADBE Position').setValuesAtTimes([0,rise],[[480,425,0],[480,86,0]]);
        tr(ctrl).property('ADBE Scale').setValuesAtTimes([0,rise],[[100,100,100],[2,2,2]]);
        tr(ctrl).property('ADBE Rotate Y').setValuesAtTimes([0,rise],[0,turns*360]);
        var light = comp.layers.addLight('Emitter',[480,270]);
        light.lightType = LightType.POINT;
        light.parent = ctrl;
        tr(light).property('ADBE Position').setValue([radius,0,0]);
        // Use world coordinates in the default point emitter. No language-dependent light-name dialog.
        function trail(n,offset,rate,size,speed,col,opacity,seed) {
            var l = card(comp,n,960,540,[0,0,0]);
            l.blendingMode = BlendingMode.ADD;
            var f = add(l,'tc Particular');
            bind(p(f,'0581'),'thisComp.layer("Emitter").toWorld(['+offset+',0,0])');
            p(f,'0146').setValuesAtTimes([0,rise-0.04,rise],[rate,rate,0]);
            p(f,'0011').setValue(speed); p(f,'0013').setValue(0);
            p(f,'0002').setValue(6); p(f,'0230').setValue(seed);
            p(f,'0027').setValue(size); p(f,'0074').setValue(speed ? 34 : 9);
            p(f,'0033').setValue(opacity); p(f,'0075').setValue(speed ? 91 : 0);
            p(f,'0070').setValue(col);
            return l;
        }
        trail('Amber halo',0,85,11,23,[0.84,0.38,0.045,1],65,15);
        trail('Gilt dust',0,175,3.2,31,[1,0.76,0.22,1],98,61);
        trail('Outer thread',13,730,2.3,0,[1,0.48,0.08,1],94,4);
        trail('Inner thread',-9,840,2.1,0,[1,0.69,0.21,1],90,17);
        var core = trail('Filament',0,1200,3.2,0,[1,0.86,0.41,1],100,13);
        glow(core,14,1.2);

        // Bake Extract inside the source, so each instance receives the processed alpha.
        var art = items.addComp('Gilt | black plate',96,96,1,5,25);
        card(art,'Black',96,96,[0,0,0]);
        for (i=0;i<6;i++) {
            var ray = card(art,'Branch '+i,5,42,[1,0.87,0.47]);
            tr(ray).property('ADBE Anchor Point').setValue([2.5,42]);
            tr(ray).property('ADBE Rotate Z').setValue(60*i);
            for (var j=-1;j<=1;j+=2) {
                var bud = card(art,'Needle',4,17,[1,0.88,0.52]);
                bud.parent = ray;
                tr(bud).property('ADBE Anchor Point').setValue([2,17]);
                tr(bud).property('ADBE Position').setValue([2.5,19]);
                tr(bud).property('ADBE Rotate Z').setValue(j*47);
            }
        }
        var snow = items.addComp('Gilt | cutout',96,96,1,5,25);
        var ex = add(snow.layers.add(art),'ADBE Extract');
        p(ex,'0003').setValue(112); p(ex,'0004').setValue(255);
        for (i=0;i<25;i++) {
            var birth = (i+0.3)*rise/25;
            var flake = comp.layers.add(snow);
            flake.inPoint = birth; flake.blendingMode = BlendingMode.ADD;
            var zoom = 10+((i*11)%17);
            var vx = 22*Math.cos(2.4*i), vy = 18*Math.sin(2.4*i);
            bind(tr(flake).property('ADBE Position'),'var b=inPoint; var a=thisComp.layer("Emitter").toComp([0,0,0],b); [a[0]+('+vx+')*(time-b),a[1]+('+vy+')*(time-b)]');
            tr(flake).property('ADBE Scale').setValuesAtTimes([birth,birth+0.2],[[0,0],[zoom,zoom]]);
            tr(flake).property('ADBE Rotate Z').setValuesAtTimes([birth,5],[i*29,i*29+115]);
        }
        var tip = comp.layers.add(snow);
        tip.name = 'Beacon'; tip.blendingMode = BlendingMode.ADD;
        bind(tr(tip).property('ADBE Position'),'var a=thisComp.layer("Emitter").toComp([0,0,0]); [a[0],a[1]]');
        tr(tip).property('ADBE Scale').setValuesAtTimes([0,rise-0.2,rise+0.1,4.96],[[25,25],[35,35],[94,94],[70,70]]);
        glow(tip,22,2);
        var finish = card(comp,'Gold diffusion',960,540,[1,1,1]);
        finish.adjustmentLayer = true;
        glow(finish,45,0.58);
        return comp;
    } finally {app.endUndoGroup();}
}());
