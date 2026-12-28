(function(){
    app.beginUndoGroup('Lantern shoal | vortex swim');
    try {
        var items = app.project.items, fps = 25, T = 5, tau = 2*Math.PI;
        var comp = items.addComp('Lantern shoal | tide',960,540,1,T,fps);
        var bg = comp.layers.addSolid([0.014,0.049,0.115],'Deep water',960,540,1,T);
        var bank = bg.property('ADBE Effect Parade');
        if (!bank.canAddProperty('tc Particular')) throw Error('Trapcode Particular required');
        var ramp = bank.addProperty('ADBE Ramp');
        ramp.property('ADBE Ramp-0002').setValue([0.035,0.17,0.23,1]);
        ramp.property('ADBE Ramp-0004').setValue([0.014,0.022,0.085,1]);
        var fish = items.addComp('Lantern shoal | fork tail',160,160,1,T,fps);
        var coral = [1,0.22,0.28,1], amber = [1,0.62,0.2,1], pearl = [1,0.96,0.79,1];
        function tr(layer){return layer.property('ADBE Transform Group');}
        function path(points,closed,ins,outs){
            var s = new Shape(), z = [], i;
            for(i=0;i<points.length;i++) z.push([0,0]);
            s.vertices = points; s.inTangents = ins || z; s.outTangents = outs || z;
            s.closed = closed;
            return s;
        }
        function part(name,x,y,shape,color){
            var l = fish.layers.addShape(); l.name = name;
            var g = l.property('ADBE Root Vectors Group');
            g.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(shape);
            g.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
            tr(l).property('ADBE Anchor Point').setValue([0,0]);
            tr(l).property('ADBE Position').setValue([x,y]);
            return l;
        }
        // The pivot is inside the caudal peduncle, not in the centre of the fan.
        var tail = part('Fork | swing',51,80,path([[6,-4],[-38,-30],[-25,0],[-38,30],[6,4]],true),amber);
        var fin = part('Dorsal sail',99,68,path([[0,0],[-41,-27],[-29,3]],true),coral);
        part('Hull',0,0,path([[41,80],[95,55],[149,80],[95,105]],true,
            [[21,6],[-20,0],[-11,-15],[25,0]],[[21,-6],[25,0],[-11,15],[-20,0]]),coral);
        part('Lantern band',0,0,path([[91,56],[104,56],[94,79],[103,104],[90,104],[79,80]],true),pearl);
        part('Cheek',0,0,path([[110,65],[137,79],[114,96],[105,82]],true),amber);
        part('Eye',122,75,path([[0,-6],[6,0],[0,6],[-6,0]],true,
            [[-3.3,0],[0,-3.3],[3.3,0],[0,3.3]],[[3.3,0],[0,3.3],[-3.3,0],[0,-3.3]]),[0.03,0.06,0.14,1]);
        var beat, t, phase;
        for(beat=0;beat<=40;beat++){
            t = Math.round(beat*fps/8)/fps; phase = tau*beat/4;
            tr(tail).property('ADBE Rotate Z').setValueAtTime(t,23*Math.sin(phase));
            tr(tail).property('ADBE Scale').setValueAtTime(t,[92+8*Math.cos(phase),100]);
            tr(fin).property('ADBE Rotate Z').setValueAtTime(t,7*Math.cos(phase));
        }
        var sprite = comp.layers.add(fish); sprite.enabled = false; sprite.collapseTransformation = false;
        var host = comp.layers.addSolid([0,0,0],'Shoal | Box + Vortex Tube',960,540,1,T);
        var fx = host.property('ADBE Effect Parade').addProperty('tc Particular');
        function put(id,v,menu){
            var name = 'tc Particular-'+id, p = fx.property(name);
            if (!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE || (menu && p.maxValue!==menu)) throw Error('Check Particular version: '+name);
            p.setValue(v);
            if (p.propertyValueType===PropertyValueType.LAYER_INDEX && p.value!==v) throw Error('Broken texture link');
            return p;
        }
        // One short pulse with an editable cut-off. No extra particles after frame 4.
        put('0782',2,7); put('0577',2,2);
        put('0014',600); put('0015',92); put('0016',600);
        put('0011',0); put('0013',0); put('0002',6);
        var rate = put('0146',200);
        rate.setValueAtTime(0,200); rate.setValueAtTime(4/fps,0);
        rate.setInterpolationTypeAtKey(1,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);
        put('0703',6,6); put('0066',sprite.index); put('0067',7,11);
        put('0702',0); put('0726',100); put('0701',100);
        put('0070',[1,0.32,0.28,1]); put('0071',22);
        put('0027',22); put('0074',30);
        put('0638',1); put('0615',3,4); put('0618',380);
        put('0625',0); put('0616',100); put('0617',50); put('0628',2);
        put('0290',19);
        // Two independent guides: reuse the live texture and trace its recent positions.
        function guide(n,rx,ry,start,scale,period){
            var trace = comp.layers.addShape(); trace.name = 'Silk | '+n;
            tr(trace).property('ADBE Anchor Point').setValue([0,0]);
            tr(trace).property('ADBE Position').setValue([0,0]);
            tr(trace).property('ADBE Opacity').setValue(45);
            var g = trace.property('ADBE Root Vectors Group');
            var index = g.addProperty('ADBE Vector Shape - Group').propertyIndex;
            var stroke = g.addProperty('ADBE Vector Graphic - Stroke');
            stroke.property('ADBE Vector Stroke Color').setValue(amber);
            stroke.property('ADBE Vector Stroke Width').setValue(1.2);
            var curve = g.property(index).property('ADBE Vector Shape');
            var lead = comp.layers.add(fish); lead.name = 'Pilot | '+n;
            var p = tr(lead).property('ADBE Position'), size = tr(lead).property('ADBE Scale');
            var rot = tr(lead).property('ADBE Rotate Z');
            function at(a){return [480+rx*Math.cos(a),270+ry*Math.sin(a)];}
            var f,a,u,depth,points,j,time;
            for(f=0;f<=fps*T;f+=5){
                time = f/fps; a = start+tau*time/period; u = Math.sin(a);
                depth = scale*(1+0.32*u);
                p.setValueAtTime(time,at(a));
                size.setValueAtTime(time,[-depth*u,depth]);
                rot.setValueAtTime(time,-28*u*Math.cos(a));
                points = [];
                for(j=0;j<=28;j++) points.push(at(a-(0.06+j*0.044)*tau/period));
                curve.setValueAtTime(time,path(points,false));
            }
        }
        guide('outer',379,155,0.23,49,5.6);
        guide('inner',301,106,3.5,37,4.8);
        return comp;
    } finally {app.endUndoGroup();}
}());
