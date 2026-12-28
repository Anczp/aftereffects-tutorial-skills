(function () {
    app.beginUndoGroup('Orbit Cards');
    try {
        var comp = app.project.items.addComp('Orbit Cards', 1920, 1080, 1, 5, 25);
        var ink = [0.035,0.055,0.115], ice = [0.93,1,1];
        var colors = [[0.28,0.92,0.82],[1,0.72,0.38],[0.72,0.62,1]];
        function tr(layer, prop) {
            return layer.property('ADBE Transform Group').property('ADBE ' + prop);
        }
        function layerAt(name, x, y) {
            var l = comp.layers.addShape();
            l.name = name;
            tr(l,'Anchor Point').setValue([0,0]);
            tr(l,'Position').setValue([x,y]);
            return l;
        }
        function draw(l, type, data, color, width) {
            var group = l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
            group.moveTo(1);
            var content = l.property('ADBE Root Vectors Group').property(1).property('ADBE Vectors Group');
            var p = content.addProperty('ADBE Vector Shape - ' + type);
            if (type === 'Group') {
                var s = new Shape();
                s.vertices = data;
                s.closed = true;
                s.inTangents = s.outTangents = zeros(data.length);
                p.property('ADBE Vector Shape').setValue(s);
            } else {
                p.property('ADBE Vector ' + type + ' Size').setValue([data[0],data[1]]);
                if (type === 'Rect') p.property('ADBE Vector Rect Roundness').setValue(data[2]);
            }
            var style = width ? 'Stroke' : 'Fill';
            var paint = content.addProperty('ADBE Vector Graphic - ' + style);
            paint.property('ADBE Vector ' + style + ' Color').setValue(color);
            if (width) paint.property('ADBE Vector Stroke Width').setValue(width);
        }
        function zeros(n) {
            var a = [], i;
            for (i=0;i<n;i++) a.push([0,0]);
            return a;
        }
        function keys(p, frames, values) {
            var i;
            for (i=0;i<frames.length;i++) {
                p.setValueAtTime(frames[i]/25, values[i]);
                p.setInterpolationTypeAtKey(i+1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
                if (p.isSpatial) {
                    p.setSpatialAutoBezierAtKey(i+1,false);
                    p.setSpatialContinuousAtKey(i+1,false);
                    // A 2D layer can still expose three-component Position tangents.
                    var zero = p.keyInSpatialTangent(i+1).length === 3 ? [0,0,0] : [0,0];
                    p.setSpatialTangentsAtKey(i+1,zero,zero);
                }
            }
        }
        draw(layerAt('Midnight',960,540),'Rect',[1920,1080,0],ink,0);
        var pointer = layerAt('Pointer',50,70);
        var arrow = [[0,0],[6,64],[21,48],[37,77],[50,70],[34,42],[56,40]];
        draw(pointer,'Group',arrow,ice,0);
        draw(pointer,'Group',arrow,ink,5);
        keys(tr(pointer,'Position'),[0,16,26,41,55,70,92,106,124],
            [[50,70],[540,180],[540,180],[1380,180],[960,540],[960,540],[330,900],[1170,900],[1900,1060]]);
        keys(tr(pointer,'Scale'),[58,61,65,68],[[100,100],[76,76],[108,108],[100,100]]);
        var pulse = layerAt('Click ring',960,540);
        draw(pulse,'Ellipse',[120,120],ice,4);
        tr(pulse,'Position').expression = 'thisComp.layer("Pointer").transform.position;';
        keys(tr(pulse,'Scale'),[61,70],[[16,16],[155,155]]);
        keys(tr(pulse,'Opacity'),[60,61,70],[0,100,0]);
        var expr = 'var p=thisComp.layer("Pointer");\n' +
            'var h=ease(length(position,p.transform.position),18,175,1,0);\n' +
            'var k=100+h*(34+0.75*(p.transform.scale[0]-100));\n[k,k];';
        var r,c,card,tint;
        for (r=0;r<5;r++) {
            for (c=0;c<9;c++) {
                card = layerAt('Orbit '+(r+1)+'-'+(c+1),120+210*c,180+180*r);
                tint = colors[(r+c)%3];
                draw(card,'Rect',[104,142,12],[0.09,0.14,0.24],0);
                draw(card,'Rect',[96,134,10],tint,2);
                draw(card,'Ellipse',[72,72],tint,2);
                draw(card,'Group',[[0,-56],[8,-10],[31,0],[8,10],[0,56],[-8,10],[-31,0],[-8,-10]],tint,0);
                draw(card,'Ellipse',[12,12],ink,0);
                tr(card,'Scale').expression = expr;
            }
        }
        pulse.moveToBeginning();
        pointer.moveToBeginning();
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
