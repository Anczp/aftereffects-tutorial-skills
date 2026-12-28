(function () {
    app.beginUndoGroup('Prism Rift');
    try {
        var w = 1920, h = 1080, duration = 5;
        var comp = app.project.items.addComp('PRISM / RIFT', w, h, 1, duration, 25);
        var times = [0, 1.2, 2.4, 3.6, 4.96];
        var cuts = [-0.22, 0, 0.2, 0, -0.14];
        var colors = [[0.02, 0.78, 1], [0.38, 0.1, 1], [1, 0.04, 0.46]];
        function tr(layer, id) { return layer.property('ADBE Transform Group').property(id); }
        function mask(layer, feather) {
            var m = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.maskMode = MaskMode.ADD;
            m.property('ADBE Mask Feather').setValue([feather, feather]);
            return m.property('ADBE Mask Shape');
        }
        function rect(x, y, right, bottom) {
            var s = new Shape();
            s.vertices = [[x,y],[right,y],[right,bottom],[x,bottom]];
            s.inTangents = s.outTangents = [[0,0],[0,0],[0,0],[0,0]];
            s.closed = true;
            return s;
        }
        function letter(ch, x) {
            var unit = app.project.items.addComp('Rift / ' + ch, 600, 840, 1, duration, 25);
            var base = unit.layers.addText(ch);
            var source = base.property('ADBE Text Properties').property('ADBE Text Document');
            var d = source.value;
            d.resetCharStyle();
            d.fontSize = 460;
            d.applyFill = true;
            d.fillColor = [1,1,1];
            d.applyStroke = true;
            d.strokeColor = [1,1,1];
            d.strokeWidth = 12;
            source.setValue(d);
            var r = base.sourceRectAtTime(0, false);
            var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            var scale = Math.min(360 / r.width, 470 / r.height);
            tr(base, 'ADBE Anchor Point').setValue([cx,cy]);
            tr(base, 'ADBE Position').setValue([300,420]);
            tr(base, 'ADBE Scale').setValue([100*scale,100*scale]);
            base.name = 'White face';
            var dark = base.duplicate();
            dark.name = 'Ink / moving split';
            d.fillColor = d.strokeColor = [0.006,0.008,0.025];
            dark.property('ADBE Text Properties').property('ADBE Text Document').setValue(d);
            var split = mask(dark, Math.min(34,r.width*0.12));
            var i, j, t, edge, fx, band, glow, center;
            for (i=0; i<times.length; i++) {
                split.setValueAtTime(times[i],rect(cx+cuts[i]*r.width,cy-600,cx+600,cy+600));
            }
            for (j=0; j<3; j++) {
                edge = base.duplicate();
                edge.moveToEnd();
                edge.name = ['Ice','Violet','Rose'][j];
                edge.blendingMode = BlendingMode.ADD;
                d.applyFill = false;
                d.strokeColor = colors[j];
                d.strokeWidth = 24;
                edge.property('ADBE Text Properties').property('ADBE Text Document').setValue(d);
                band = mask(edge, 52/scale);
                fx = edge.property('ADBE Effect Parade');
                glow = fx.addProperty('ADBE Glo2');
                glow.property('ADBE Glo2-0002').setValue(8);
                for (i=0; i<times.length; i++) {
                    t = times[i];
                    center = cy + ((j-1)*155 + [100,0,-105,0,90][i])/scale;
                    band.setValueAtTime(t,rect(cx+cuts[i]*r.width,center-100/scale,cx+600,center+100/scale));
                    glow.property('ADBE Glo2-0003').setValueAtTime(t,[32,90,54,115,38][i]/scale);
                    glow.property('ADBE Glo2-0004').setValueAtTime(t,[1.1,3.7,1.6,4.2,1.3][i]);
                }
            }
            tr(comp.layers.add(unit),'ADBE Position').setValue([x,540]);
        }
        comp.layers.addSolid([0.006,0.008,0.025],'Midnight',w,h,1,duration);
        var word = 'RIFT', k;
        for (k=0; k<word.length; k++) { letter(word.charAt(k), 330+420*k); }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
