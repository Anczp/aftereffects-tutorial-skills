(function(){
    app.beginUndoGroup('Arc hit - radial switch');
    try {
        var W = 960, H = 540, D = 5, fps = 25, origin = [480,486];
        var t0 = 14/fps, t1 = 94/fps, width = 10.8, a0 = 90, a1 = -79.2;
        var rate = 980, seed = 2519, white = [1,1,1], gold = [1,0.73,0.21];
        var folder = app.project.items.addFolder('Arc hit - study');
        function scene(name, size) {
            var c = app.project.items.addComp(name, size || W, size || H, 1, D, fps);
            c.parentFolder = folder;
            return c;
        }
        function solid(c, name, color) {
            var l = c.layers.addSolid(color, name, c.width, c.height, 1, D);
            l.source.parentFolder = folder;
            return l;
        }
        function tr(l, name) { return l.property('ADBE Transform Group').property('ADBE '+name); }
        function key(p, times, values) {
            var i;
            p.setValuesAtTimes(times, values);
            for (i=1; i<=p.numKeys; i++) {
                p.setInterpolationTypeAtKey(i, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
            }
        }
        function mask(l, v) {
            var s = new Shape(), i, z = [];
            for (i=0; i<v.length; i++) { z.push([0,0]); }
            s.vertices = v; s.closed = true; s.inTangents = z; s.outTangents = z;
            var m = l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.property('ADBE Mask Shape').setValue(s);
        }
        function arc(r0,r1,lo,hi) {
            var v = [], n = Math.ceil((hi-lo)/2), i, a;
            function point(r) { return [origin[0]+r*Math.sin(a),origin[1]-r*Math.cos(a)]; }
            for (i=0; i<=n; i++) { a=(lo+(hi-lo)*i/n)*Math.PI/180; v.push(point(r1)); }
            for (i=n; i>=0; i--) { a=(lo+(hi-lo)*i/n)*Math.PI/180; v.push(point(r0)); }
            return v;
        }
        function band(c,name,color,r0,r1,lo,hi) {
            var l = solid(c,name,color);
            mask(l,arc(r0,r1,lo,hi));
            return l;
        }
        function wipe(l, narrow) {
            // Default clockwise wipe: surviving sector ends at Start Angle.
            var f = l.property('ADBE Effect Parade').addProperty('ADBE Radial Wipe');
            f.property(3).setValue(origin);
            if (narrow) {
                f.property(1).setValue(100-width/3.6);
                key(f.property(2),[t0,t1],[a0,a1]);
            } else {
                f.property(2).setValue(90);
                key(f.property(1),[t0,t1],[100-(90-a0+width/2)/3.6,100-(90-a1+width/2)/3.6]);
            }
        }
        function diamond(c,name,r,color) {
            var l = solid(c,name,color);
            mask(l,[[48,48-r],[48+r*0.8,48],[48,48+r],[48-r*0.8,48]]);
            return l;
        }
        var idle = scene('01 - Prism',96), hit = scene('02 - Hot fracture',96);
        diamond(idle,'Ice rim',39,[0.39,0.99,0.94]);
        diamond(idle,'Blue inset',30,[0.04,0.29,0.47]);
        diamond(idle,'Core',14,[0.28,0.85,1]);
        var flash = diamond(hit,'Flash',41,[1,0.17,0.09]);
        key(tr(flash,'Scale'),[0,0.08,0.44],[[100,100],[123,123],[16,16]]);
        key(tr(flash,'Opacity'),[0.16,0.44],[100,0]);
        var glint = diamond(hit,'Lift',13,gold);
        key(tr(glint,'Position'),[0.08,0.72],[[48,50],[48,13]]);
        key(tr(glint,'Opacity'),[0,0.08,0.36,0.72],[0,100,100,0]);
        var birth = scene('03 - Birth alpha');
        wipe(band(birth,'Narrow gate',white,128,422,-74,74),true);
        function field(name, sprite, mode) {
            var c = scene(name), tex = c.layers.add(sprite), src = c.layers.add(birth);
            tex.enabled = false; src.threeDLayer = true; src.enabled = false;
            var host = solid(c,'Layer emitter',white), fx = host.property('ADBE Effect Parade');
            if (!fx.canAddProperty('tc Particular')) { throw new Error('Trapcode Particular required'); }
            fx.addProperty('tc Particular');
            function p(id) {
                var prop = host.property('ADBE Effect Parade').property(1).property('tc Particular-'+id);
                if (!prop) { throw new Error('Missing Particular control '+id); }
                return prop;
            }
            p('0782').setValue(5); // Layer
            p('0115').setValue(src.index);
            p('0016').setValue(0);
            p('0011').setValue(0);
            p('0013').setValue(0);
            p('0230').setValue(seed);
            p('0002').setValue(6);
            p('0703').setValue(6); // Sprite
            p('0066').setValue(tex.index);
            p('0067').setValue(mode);
            p('0027').setValue(18);
            key(p('0146'),[t0-1/fps,t0,t1,t1+1/fps],[0,rate,rate,0]);
            if (p('0115').value !== src.index || p('0066').value !== tex.index) {
                throw new Error('Check layer emitter and sprite links in '+name);
            }
            return c;
        }
        var rest = field('04 - Accumulate',idle,7), response = field('05 - Play once',hit,2);
        var comp = scene('Arc hit - right to left');
        solid(comp,'Ink',[0.024,0.044,0.10]);
        band(comp,'Outer rail',[0.11,0.30,0.41],447,449,-77,77);
        band(comp,'Inner rail',[0.12,0.39,0.46],99,101,-77,77);
        band(comp,'Pivot',[0.07,0.22,0.33],35,42,-155,155);
        band(comp,'Signal',gold,9,16,-155,155);
        var base = comp.layers.add(rest);
        base.timeRemapEnabled = true;
        var clock = base.property('ADBE Time Remapping');
        clock.setValueAtKey(1,4.16); clock.setValueAtKey(2,4.16);
        var matte = solid(comp,'Swept area',white);
        wipe(matte,false);
        base.trackMatteType = TrackMatteType.ALPHA_INVERTED;
        matte.enabled = false;
        comp.layers.add(response);
        function blade(name,color,lo,hi,alpha) {
            var l = band(comp,name,color,48,454,lo,hi);
            tr(l,'Anchor Point').setValue(origin); tr(l,'Position').setValue(origin);
            key(tr(l,'Rotate Z'),[t0,t1],[a0-width/2,a1-width/2]);
            key(tr(l,'Opacity'),[t0,t0+0.16,t1-0.16,t1],[0,alpha,alpha,0]);
        }
        blade('Amber sector',[1,0.17,0.04],-width/2,width/2,31);
        blade('Sweep axis',gold,-0.36,0.36,100);
        return comp;
    } finally { app.endUndoGroup(); }
}());
