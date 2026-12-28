(function(){
    app.beginUndoGroup('Orbit | split field');
    try {
        var items = app.project.items, w = 960, h = 540, fps = 25, dur = 5;
        var hit = 50/fps, off = 54/fps, radius = 146;
        var gold = [1,0.63,0.16,1], cream = [1,0.97,0.76,1];
        function scene(name, size) {
            return items.addComp('Orbit | ' + name, size || w, size || h, 1, dur, fps);
        }
        function tr(l, id) { return l.property('ADBE Transform Group').property('ADBE ' + id); }
        function graphic(c, name, pos, dim, rgba, stroke, rect) {
            var l = c.layers.addShape();
            l.name = name;
            var v = l.property('ADBE Root Vectors Group');
            if (rect) {
                v.addProperty('ADBE Vector Shape - Rect').property('ADBE Vector Rect Size').setValue(dim);
            } else {
                v.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue(dim);
            }
            if (stroke) {
                var pen = v.addProperty('ADBE Vector Graphic - Stroke');
                pen.property('ADBE Vector Stroke Color').setValue(rgba);
                pen.property('ADBE Vector Stroke Width').setValue(stroke);
            } else {
                v.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(rgba);
            }
            tr(l,'Anchor Point').setValue([0,0]);
            tr(l,'Position').setValue(pos);
            return l;
        }
        function tile(red) {
            var c = scene(red ? 'Flare' : 'Ice',64);
            var ink = red ? [1,0.14,0.07,1] : [0.49,0.88,1,1];
            var edge = graphic(c,'Diamond',[32,32],[32,32],ink,7,true);
            tr(edge,'Rotate Z').setValue(45);
            graphic(c,'Pin',[32,32],red ? [17,17] : [10,10],cream,0,false);
            return c;
        }
        function map(inner) {
            var c = scene(inner ? 'Disc' : 'Cutout');
            var s = c.layers.addSolid([1,1,1],'Birth alpha',w,h,1,dur);
            var path = new Shape(), x = w/2, y = h/2, r = radius, k = r*0.55228475;
            path.vertices = [[x,y-r],[x+r,y],[x,y+r],[x-r,y]];
            path.inTangents = [[-k,0],[0,-k],[k,0],[0,k]];
            path.outTangents = [[k,0],[0,k],[-k,0],[0,-k]];
            path.closed = true;
            var mask = s.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            mask.property('ADBE Mask Shape').setValue(path);
            mask.maskMode = inner ? MaskMode.ADD : MaskMode.SUBTRACT;
            return c;
        }
        function field(name, alpha, art, size) {
            var c = scene(name), src = c.layers.add(alpha), tex = c.layers.add(art);
            src.threeDLayer = true;
            src.collapseTransformation = false;
            src.enabled = false;
            tex.enabled = false;
            var host = c.layers.addSolid([0,0,0],name,w,h,1,dur);
            var effects = host.property('ADBE Effect Parade');
            if (!effects.canAddProperty('tc Particular')) throw Error('Trapcode Particular is required');
            var slot = effects.addProperty('tc Particular').propertyIndex;
            function prop(id) {
                var p = host.property('ADBE Effect Parade').property(slot).property('tc Particular-' + id);
                if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE) throw Error('Check Particular: ' + id);
                return p;
            }
            function put(id, value, max) {
                var p = prop(id);
                if (max && p.maxValue !== max) throw Error('Unexpected menu: ' + id);
                p.setValue(value);
                if (Math.abs(prop(id).value - value) > 0.001) throw Error('Particular rejected ' + id);
            }
            function bind(id, layer) {
                var p = prop(id);
                if (p.propertyValueType !== PropertyValueType.LAYER_INDEX) throw Error('Not a layer control: ' + id);
                p.setValue(layer.index);
                // LayerEmit may have been inserted above the source.
                return prop(id).value === layer.index;
            }
            put('0782',5,7);
            put('0577',2,2);
            put('0016',0);
            var linked = bind('0115',src);
            if (!linked) {
                // Some builds do not retain a scripted layer emitter. Clip a box instead.
                put('0782',2,7);
                put('0577',2,2);
                put('0014',w); put('0015',h); put('0016',0);
                host.name = name + ' | Box + Alpha';
            }
            put('0011',0); put('0013',0); put('0002',6);
            put('0230',100000);
            put('0146',4600);
            var rate = prop('0146');
            rate.setValuesAtTimes([0,2/fps],[4600,0]);
            rate.setInterpolationTypeAtKey(1,KeyframeInterpolationType.HOLD,KeyframeInterpolationType.HOLD);
            put('0703',6,6);
            if (!bind('0066',tex)) throw Error('Sprite link failed: ' + name);
            put('0700',0); put('0701',0); put('0027',size);
            if (!linked) {
                var matte = c.layers.add(alpha);
                matte.moveBefore(host);
                host.trackMatteType = TrackMatteType.ALPHA;
                matte.enabled = false;
            }
            if (prop('0066').value !== tex.index || (linked && prop('0115').value !== src.index)) {
                throw Error('Recheck layer indices: ' + name);
            }
            return c;
        }
        var comp = scene('Split field');
        comp.layers.addSolid([0.017,0.043,0.105],'Midnight',w,h,1,dur);
        var outer = map(false), inner = map(true), ice = tile(false), flare = tile(true);
        var a = comp.layers.add(field('A - perimeter',outer,ice,10));
        var b = comp.layers.add(field('B - core',inner,ice,10));
        var flash = comp.layers.add(field('B2 - hit',inner,flare,13));
        // Trim without moving the source clock. B2 already contains the same aged burst.
        tr(a,'Position').setValuesAtTimes([0,hit,dur],[[480,248],[480,270],[480,303]]);
        tr(b,'Position').setValuesAtTimes([0,hit],[[480,248],[480,270]]);
        b.outPoint = hit;
        flash.inPoint = hit;
        flash.outPoint = off;
        function wave(name, color, width, frames, diameters, levels) {
            var ring = graphic(comp,name,[480,270],[100,100],color,width,false);
            ring.blendingMode = BlendingMode.ADD;
            for (var j = 0; j < frames.length; j++) {
                var t = hit + frames[j]/fps;
                ring.property('ADBE Root Vectors Group').property('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValueAtTime(t,[diameters[j],diameters[j]]);
                tr(ring,'Opacity').setValueAtTime(t,levels[j]);
            }
        }
        wave('Amber edge',gold,42,[-3,0,4,18],[18,206,305,430],[0,30,24,0]);
        wave('Hot rim',cream,6,[-3,0,4,18,30],[18,206,305,430,468],[0,100,96,35,0]);
        wave('Echo',gold,2,[0,4,17,36],[18,212,360,405],[0,85,50,0]);
        var rays = scene('Radial slivers');
        for (var i = 0; i < 36; i++) {
            var theta = i*10 + 3*Math.sin(7*i), len = 10 + (i*17)%39;
            var dash = graphic(rays,'Ray ' + (i+1),[480,270],[i%3 ? 2 : 4,len],gold,0,true);
            tr(dash,'Rotate Z').setValue(theta);
            tr(dash,'Anchor Point').setValuesAtTimes([hit,off,hit+0.8],[[0,94],[0,155+len/2],[0,208+len]]);
            tr(dash,'Opacity').setValuesAtTimes([hit,off,hit+0.8],[0,96,0]);
        }
        comp.layers.add(rays).blendingMode = BlendingMode.ADD;
        return comp;
    } finally { app.endUndoGroup(); }
}());
