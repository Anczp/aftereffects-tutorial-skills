(function () {
    app.beginUndoGroup('Prismatic Wings');
    try {
        var comp = app.project.items.addComp('Prismatic Wings', 1920, 1080, 1, 5, 25);
        var palette = [[1,.03,.22],[1,.48,.02],[.66,1,.04],[.02,1,.55],[.02,.72,1],[.19,.09,1],[.82,.04,1]];
        function layer(name) {
            var l = comp.layers.addShape();
            l.name = name;
            l.property('ADBE Transform Group').property('ADBE Position').setValue([960,540]);
            return l;
        }
        function polygon(l, pts, rgb) {
            var g = l.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
            var v = g.property('ADBE Vectors Group');
            var path = v.addProperty('ADBE Vector Shape - Group');
            var s = new Shape();
            s.vertices = pts;
            s.closed = true;
            path.property('ADBE Vector Shape').setValue(s);
            var color = v.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color');
            color.setValue(rgb.concat([1]));
            return color;
        }
        function polar(a, r) { return [Math.cos(a)*r,Math.sin(a)*r]; }
        function fan(name, count, blur, opacity, wide) {
            var l = layer(name), i, k, a, w, r, c, offset;
            l.blendingMode = BlendingMode.ADD;
            for (i=0; i<count; i++) {
                a = 2*Math.PI*(i+.16*Math.sin(i*13))/count;
                w = (wide ? 3.7 : .42+.28*Math.cos(i*8))/count;
                r = (wide ? 610 : 780)*(1+.21*Math.sin(i*7))*(1-.31*Math.abs(Math.sin(a)));
                offset = Math.round(3+3*Math.sin(a));
                c = polygon(l, [[0,0],polar(a-w,r),polar(a+w,r)],palette[offset]);
                for (k=0;k<=7;k++) c.setValueAtTime(5*k/7,palette[(offset+k)%7].concat([1]));
            }
            var tr = l.property('ADBE Transform Group');
            tr.property('ADBE Opacity').setValue(opacity);
            for (k=0;k<=4;k++) {
                var value = (k%2 ? 116 : 83)+(wide ? 5 : 0);
                tr.property('ADBE Scale').setValueAtTime(k*1.25,[value,value]);
                tr.property('ADBE Rotate Z').setValueAtTime(k*1.25,(wide ? -1 : 1)*[0,7,0,-7,0][k]);
            }
            l.property('ADBE Effect Parade').addProperty('ADBE Gaussian Blur 2').property(1).setValue(blur);
        }
        polygon(layer('Midnight'),[[-960,-540],[960,-540],[960,540],[-960,540]],[.008,.012,.045]);
        fan('Spectrum haze',28,112,57,true);
        fan('Light filaments',83,12,82,false);
        var crest = layer('Winged prism'), side, j, p;
        for (side=-1;side<=1;side+=2) {
            for (j=0;j<3;j++) {
                p = side*(365-j*66);
                polygon(crest,[[side*82,-55+j*63],[p,-184+j*132],[p*.76,-54+j*109],[side*82,-3+j*62]],[.016,.026,.095]);
                polygon(crest,[[side*104,-46+j*63],[p*.91,-149+j*124],[side*113,-28+j*63]],[.72,.91,1]);
            }
        }
        polygon(crest,[[0,-290],[128,0],[0,290],[-128,0]],[.91,.98,1]);
        polygon(crest,[[0,-258],[112,0],[0,258],[-112,0]],[.018,.026,.092]);
        polygon(crest,[[0,-134],[54,0],[0,134],[-54,0]],[.24,.82,1]);
        polygon(crest,[[0,-134],[54,0],[0,134]],[.95,1,1]);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
