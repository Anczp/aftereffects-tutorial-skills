(function(){
    app.beginUndoGroup('28 - Twin contact');
    try {
        var fps = 25, duration = 5.6;
        var comp = app.project.items.addComp('28 - Twin contact',960,540,1,duration,fps);
        var pulse = app.project.items.addComp('28 - Contact only',256,256,1,0.8,fps);
        var cyan = [0.18,0.91,1], amber = [1,0.54,0.18], ice = [0.8,1,1];
        function tr(layer,id) {
            return layer.property('ADBE Transform Group').property('ADBE '+id);
        }
        function keys(p,t,v,hold) {
            var k, j, zero, mode = hold ? KeyframeInterpolationType.HOLD : KeyframeInterpolationType.LINEAR;
            p.setValuesAtTimes(t,v);
            for (k=1;k<=p.numKeys;k++) {
                p.setInterpolationTypeAtKey(k,mode,mode);
                if (p.isSpatial) {
                    p.setSpatialAutoBezierAtKey(k,false);
                    p.setSpatialContinuousAtKey(k,false);
                    zero = [];
                    for (j=0;j<p.keyInSpatialTangent(k).length;j++) zero.push(0);
                    p.setSpatialTangentsAtKey(k,zero,zero);
                }
            }
        }
        function outline(c,name,x,y,w,h,color,weight,box) {
            var l = c.layers.addShape();
            l.name = name;
            tr(l,'Anchor Point').setValue([0,0]);
            tr(l,'Position').setValue([x,y]);
            var root = l.property('ADBE Root Vectors Group');
            var geom = box ? 'Rect' : 'Ellipse';
            root.addProperty('ADBE Vector Shape - '+geom);
            root.addProperty('ADBE Vector Graphic - Stroke');
            root.property(1).property('ADBE Vector '+geom+' Size').setValue([w,h]);
            var stroke = root.property(2);
            stroke.property('ADBE Vector Stroke Color').setValue(color);
            stroke.property('ADBE Vector Stroke Width').setValue(weight);
            return l;
        }
        function ring(name,color,width,start,peak,end) {
            var r = outline(pulse,name,128,128,224,224,color,width,false);
            keys(tr(r,'Scale'),[0,peak,end],[[start,start],[68,68],[100,100]],false);
            keys(tr(r,'Opacity'),[0,peak,end],[100,80,0],false);
        }
        ring('Rim',amber,10,13,0.2,0.72);
        ring('Echo',ice,4,5,0.36,0.76);
        ring('Core',amber,36,9,0.08,0.2);
        comp.layers.addSolid([0.018,0.036,0.085],'Midnight',960,540,1,duration);
        var tex = comp.layers.add(pulse);
        tex.enabled = false;
        var muted = [0.08,0.23,0.32];
        outline(comp,'Rail',480,270,560,2,muted,1,true);
        function gate(x,angle,name) {
            var wall = comp.layers.addSolid([1,1,1],name,512,360,1,duration);
            wall.threeDLayer = true;
            tr(wall,'Position').setValue([x,270,0]);
            tr(wall,'Rotate Y').setValue(angle);
            wall.enabled = false;
            outline(comp,name+' | line',x,270,2,216,amber,2,true);
            outline(comp,name+' | seat',x,270,76,76,muted,2,false);
            var frame = outline(comp,name+' | orbit',x,270,102,102,muted,2,true);
            keys(tr(frame,'Rotate Z'),[0,duration],[0,2*angle],false);
            return wall;
        }
        var left = gate(200,-90,'Plane L'), right = gate(760,90,'Plane R');
        var source = outline(comp,'Source',480,270,38,38,cyan,4,true);
        var times = [0,1.4,2.8,3.6];
        keys(tr(source,'Position'),times,[[480,270],[480,225],[480,315],[480,270]],false);
        keys(tr(source,'Rotate Z'),times,[45,135,225,315],false);
        var beam = comp.layers.addSolid([0,0,0],'28 | Beam + contact',960,540,1,duration);
        beam.blendingMode = BlendingMode.ADD;
        var effects = beam.property('ADBE Effect Parade');
        effects.addProperty('tc Particular');
        var fx = effects.property(1);
        function ctrl(id) {
            var p = fx.property('tc Particular-'+id);
            if (!p) throw new Error('Missing Particular control: '+id);
            return p;
        }
        function set(id,v) { ctrl(id).setValue(v); }
        // Continuous point emitter, two opposite rays on the horizontal axis.
        set('0782',1);
        set('0113',3);
        set('0010',0);
        set('0111',90);
        set('0011',200);
        set('0012',0);
        set('0013',0);
        keys(ctrl('0581'),times,[[480,270,0],[480,225,0],[480,315,0],[480,270,0]],false);
        keys(ctrl('0146'),[0,1.64,2.2,3.4],[16,0,16,0],true);
        set('0002',3);
        set('0027',5);
        set('0070',[cyan[0],cyan[1],cyan[2],1]);
        set('0017',0);
        // Bounce slots are independent of the optional ground plane.
        set('0690',1);
        set('0123',left.index);
        set('0124',1);
        set('0125',4);
        set('0128',right.index);
        set('0129',1);
        set('0130',4);
        // One stationary sprite per contact, play from birth once.
        set('0148',2);
        set('0149',1);
        set('0152',0);
        set('0194',0);
        set('0150',0.8);
        set('0151',9);
        set('0542',tex.index);
        set('0543',2);
        set('0154',68);
        set('0160',100);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
