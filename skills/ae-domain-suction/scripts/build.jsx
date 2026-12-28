(function(){
    app.beginUndoGroup('Domain suction | Tidal gate');
    try {
        var fps = 25, duration = 5, black = [0.012,0.014,0.038];
        var ice = [0.76,0.97,1], fire = [1,0.29,0.09];
        function scene(label,w,h) {
            return app.project.items.addComp('Tide | '+label,w,h,1,duration,fps);
        }
        function solid(c,label,color,w,h) {
            return c.layers.addSolid(color,label,w,h,1,duration);
        }
        function tr(l,id) { return l.property('ADBE Transform Group').property('ADBE '+id); }
        function fx(l,id) {
            var parade = l.property('ADBE Effect Parade');
            if (!parade.canAddProperty(id)) throw new Error('Effect unavailable: '+id);
            return parade.addProperty(id);
        }
        function field(e,id) {
            var key = e.matchName+'-'+id, p = e.property(key);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE || p.propertyValueType === PropertyValueType.NO_VALUE) throw new Error('Check plugin version: '+key);
            return p;
        }
        function set(e,id,v) {
            var p = field(e,id);
            if (typeof v === 'number' && ((p.hasMin && v<p.minValue) || (p.hasMax && v>p.maxValue))) throw new Error('Out of range: '+p.matchName);
            p.setValue(v);
        }
        function disk(l,r,soft,cut) {
            var x=l.width/2, y=l.height/2, k=r*0.55228475, s=new Shape();
            s.closed=true;
            s.vertices=[[x+r,y],[x,y+r],[x-r,y],[x,y-r]];
            s.inTangents=[[0,-k],[k,0],[0,k],[-k,0]];
            s.outTangents=[[0,k],[-k,0],[0,-k],[k,0]];
            var m=l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.maskMode=cut?MaskMode.SUBTRACT:MaskMode.ADD;
            m.property('ADBE Mask Shape').setValue(s);
            m.property('ADBE Mask Feather').setValue([soft,soft]);
        }
        var comp=scene('Tidal gate',960,540);
        var night=solid(comp,'Midnight',black,960,540);
        var required=['tc Particular','CC Flo Motion','ADBE Gaussian Blur 2'], i;
        for (i=0;i<required.length;i++) {
            if (!night.property('ADBE Effect Parade').canAddProperty(required[i])) throw new Error('Missing '+required[i]);
        }
        // A full-duration two-color plate. Keep native color and the installed sampling default.
        var stripe=scene('Ice to ember',192,24);
        var a=solid(stripe,'Ice',ice,186,6), b=solid(stripe,'Ember',fire,186,6);
        a.outPoint=62/fps;
        b.inPoint=62/fps;
        function fieldPass(c,eye) {
            var tex=c.layers.add(stripe);
            tex.enabled=false;
            tex.collapseTransformation=false;
            var layer=solid(c,eye?'Thin vortex':'Thick vortex',black,c.width,c.height);
            var e=fx(layer,'tc Particular');
            set(e,'0782',3); // Sphere
            set(e,'0577',2); // Independent axes
            set(e,'0014',eye?340:1560);
            set(e,'0015',eye?0:208);
            set(e,'0016',eye?340:1560);
            set(e,'0011',0);
            set(e,'0002',3);
            set(e,'0703',6); // Sprite
            set(e,'0066',tex.index);
            set(e,'0701',0);
            set(e,'0726',100);
            set(e,'0027',eye?24:33);
            set(e,'0074',24);
            set(e,'0628',2);
            set(e,'0638',1);
            set(e,'0615',3); // Vortex tube
            set(e,'0618',eye?280:650);
            set(e,'0625',0);
            set(e,'0616',100);
            set(e,'0617',50);
            set(e,'0290',eye?90:14);
            if (eye) {
                set(e,'0146',440);
                var warp=fx(layer,'CC Flo Motion');
                set(warp,'0002',[c.width/2,c.height/2]);
                set(warp,'0003',-80);
                var matte=solid(c,'Clear center',[1,1,1],320,320);
                disk(matte,135,5,false);
                if (typeof layer.setTrackMatte === 'function') layer.setTrackMatte(matte,TrackMatteType.ALPHA_INVERTED);
                else layer.trackMatteType=TrackMatteType.ALPHA_INVERTED;
                matte.enabled=false;
            } else {
                var rate=field(e,'0146');
                rate.setValueAtTime(0,340);
                rate.setValueAtTime(1.2,340);
                rate.setValueAtTime(2.4,1040);
                rate.setValueAtTime(3.6,190);
            }
        }
        var dust=scene('Shelf',1440,810), iris=scene('Aperture',960,800);
        fieldPass(dust,false);
        fieldPass(iris,true);
        // Overscan prevents the bounds from entering the frame at minimum scale.
        var shelf=comp.layers.add(dust), pull=tr(shelf,'Scale');
        pull.setValueAtTime(0,[109,109]);
        pull.setValueAtTime(1.2,[106,106]);
        pull.setValueAtTime(2.8,[90,90]);
        pull.setValueAtTime(3.6,[72,72]);
        function plane(c,label,r,angle,width,opacity) {
            var l=solid(c,label,ice,2*r+64,2*r+64);
            disk(l,r,width?2:0,false);
            if (width) disk(l,r-width,width*2.4,true);
            l.threeDLayer=true;
            tr(l,'Rotate X').setValue(angle);
            tr(l,'Opacity').setValue(opacity);
            return l;
        }
        var star=scene('Cross light',960,540);
        plane(star,'Plane',322,-76,0,100);
        plane(star,'Crown',158,14,0,100);
        var light=comp.layers.add(star);
        light.collapseTransformation=true;
        set(fx(light,'ADBE Gaussian Blur 2'),'0001',19);
        tr(light,'Opacity').setValue(68);
        // Infall is separate from advection: shrink radius while advancing angle.
        function chip(n) {
            var l=solid(comp,'Infall '+(n+1),n%3===0?ice:fire,42+6*(n%4),4+n%3);
            var p=tr(l,'Position'), rot=tr(l,'Rotate Z'), size=tr(l,'Scale');
            var start=(3+n*5)/fps, t, u, r, angle, j;
            l.inPoint=start;
            l.outPoint=start+2.4;
            for (j=0;j<=12;j++) {
                t=start+j/5;
                u=j/12;
                angle=2.4*n+2.1*u+1.8*u*u;
                r=590-540*(0.55*u+0.45*u*u);
                p.setValueAtTime(t,[480+r*Math.cos(angle),270+r*Math.sin(angle)]);
                rot.setValueAtTime(t,angle*180/Math.PI+108);
            }
            size.setValueAtTime(start,[135,120]);
            size.setValueAtTime(start+2,[78,75]);
            size.setValueAtTime(start+2.4,[12,12]);
        }
        for (i=0;i<12;i++) chip(i);
        var core=solid(comp,'Occulting disk',black,340,340);
        disk(core,124,24,false);
        var gate=comp.layers.add(iris);
        gate.blendingMode=BlendingMode.ADD;
        tr(gate,'Scale').setValue([59,59]);
        plane(comp,'Horizon arc',430,-76,12,58);
        plane(comp,'Polar edge',168,14,6,76);
        return comp;
    } finally {app.endUndoGroup();}
}());
