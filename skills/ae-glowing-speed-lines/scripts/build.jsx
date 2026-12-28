(function(){
    app.beginUndoGroup('Photon tunnel');
    try {
        var items = app.project.items;
        var comp = items.addComp('Photon tunnel',960,540,1,5,25);
        var beams = 54, speed = 780, interval = 0.8;
        var tau = Math.PI * 2;
        function prop(g,id) {
            var p = g.property(id);
            if (!p) throw Error('Missing property: '+id);
            return p;
        }
        function addFX(l,id) {
            var g = l.property('ADBE Effect Parade');
            if (!g.canAddProperty(id)) throw Error('Cannot add '+id+' to '+l.name);
            return g.addProperty(id);
        }
        function glow(l,r,k) {
            var fx = addFX(l,'ADBE Glo2');
            prop(fx,'ADBE Glo2-0002').setValue(90);
            prop(fx,'ADBE Glo2-0003').setValue(r);
            prop(fx,'ADBE Glo2-0004').setValue(k);
        }
        function solid(c,n,col) {
            return c.layers.addSolid(col,n,c.width,c.height,1,c.duration);
        }
        // Paint a stationary particle texture over 20 frames. Reuse the resulting frame.
        function paint(c,n,col,rate,size,spread,points) {
            var l = solid(c,n,[0,0,0]);
            var f = addFX(l,'tc Particular');
            function tc(id) { return prop(f,'tc Particular-'+id); }
            tc('0011').setValue(spread);
            tc('0013').setValue(0);
            tc('0002').setValue(6);
            tc('0027').setValue(size);
            tc('0074').setValue(32);
            tc('0070').setValue(col);
            tc('0146').setValuesAtTimes([0,0.8,0.84],[rate,rate,0]);
            var t = [], j;
            for (j=0;j<points.length;j++) t.push(0.8*j/(points.length-1));
            tc('0581').setValuesAtTimes(t,points);
            return l;
        }
        function mask(l,mode,pts,ins,outs) {
            var s = new Shape();
            s.vertices = pts; s.closed = true;
            s.inTangents = ins; s.outTangents = outs;
            var m = l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.maskMode = mode;
            m.property('ADBE Mask Shape').setValue(s);
            return m;
        }
        var line = items.addComp('Photon | particle ink',200,32,1,5,25);
        paint(line,'Gold trace',[1,0.7,0.24,1],590,5,1,[[6,16,0],[194,16,0]]);
        var dart = items.addComp('Photon | tapered trail',200,32,1,5,25);
        var ink = dart.layers.add(line);
        mask(ink,MaskMode.ADD,[[6,16],[100,12],[194,16],[100,20]],
            [[0,0],[-38,0],[0,0],[38,0]],[[0,0],[38,0],[0,0],[-38,0]]);
        glow(ink,9,1.3);

        var wave = items.addComp('Photon | mint pressure wave',448,448,1,5,25);
        var shell = solid(wave,'Hard rim / soft inside',[0.18,0.96,0.63]);
        var r = 202, d = r*0.55228475, a = 224;
        var vertices = [[a,a-r],[a+r,a],[a,a+r],[a-r,a]];
        var ins = [[-d,0],[0,-d],[d,0],[0,d]], outs = [[d,0],[0,d],[-d,0],[0,-d]];
        mask(shell,MaskMode.ADD,vertices,ins,outs);
        var hole = mask(shell,MaskMode.SUBTRACT,vertices,ins,outs);
        hole.property('ADBE Mask Offset').setValue(-7);
        hole.property('ADBE Mask Feather').setValue([35,35]);
        var rim = [], i, angle;
        for (i=0;i<=64;i++) {
            angle = tau*i/64;
            rim.push([a+r*Math.cos(angle),a+r*Math.sin(angle),0]);
        }
        var dust = paint(wave,'Rim sparks',[0.61,1,0.9,1],350,2.5,8,rim);
        dust.blendingMode = BlendingMode.ADD;
        glow(dust,8,0.8);

        solid(comp,'Night',[0.008,0.019,0.047]);
        var cam = comp.layers.addCamera('Tunnel axis',[480,270]);
        cam.autoOrient = AutoOrientType.NO_AUTO_ORIENT;
        cam.property('ADBE Transform Group').property('ADBE Position').setValue([480,270,-860]);
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(860);
        // Frozen samples travel straight along Z; identical slope and period keep rings equidistant.
        function flight(src,x,y,rot,sx,sy,phase,velocity,alpha) {
            var l = comp.layers.add(src);
            l.threeDLayer = true;
            l.blendingMode = BlendingMode.ADD;
            l.timeRemapEnabled = true;
            var remap = l.property('ADBE Time Remapping');
            remap.setValueAtKey(1,0.92);
            remap.setValueAtKey(2,0.92);
            var tr = l.property('ADBE Transform Group');
            tr.property('ADBE Rotate Z').setValue(rot);
            tr.property('ADBE Scale').setValue([sx,sy,100]);
            var clock = 'var u=(time*'+velocity+'+'+phase+')%1920;';
            tr.property('ADBE Position').expression = clock+'['+x+','+y+',1260-u]';
            tr.property('ADBE Opacity').expression = clock+alpha+'*linear(u,0,280,0,1)*linear(u,1660,1920,1,0)';
        }
        for (i=0;i<beams;i++) {
            angle = i*2.39996323;
            var radius = r + 12*Math.sin(i*41);
            flight(dart,480+radius*Math.cos(angle),270+radius*Math.sin(angle),angle*360/tau,
                23+(i*17)%47,32+(i*23)%48,(i*719)%1920,speed+(i*71)%300,85);
        }
        var count = Math.max(2,Math.round(1920/(speed*interval)));
        for (i=0;i<count;i++) flight(wave,480,270,0,100,100,i*1920/count,1920/(count*interval),54);
        var finish = solid(comp,'Bloom',[1,1,1]);
        finish.adjustmentLayer = true;
        glow(finish,42,0.65);
        return comp;
    } finally {app.endUndoGroup();}
}());
