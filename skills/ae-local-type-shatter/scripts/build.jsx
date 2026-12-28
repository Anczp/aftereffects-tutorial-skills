(function(){
    app.beginUndoGroup('Local Type Shatter - LIFT');
    try {
        var w = 960, h = 540, fps = 25, duration = 5;
        var project = app.project;
        var cut = [[386,158],[570,158],[570,244],[490,236],[390,257]];

        function scene(name) {
            return project.items.addComp(name, w, h, 1, duration, fps);
        }

        function polygon(layer, label, points, mode) {
            var path = new Shape();
            var tangents = [], i;
            for (i = 0; i < points.length; i++) {
                tangents.push([0,0]);
            }
            path.vertices = points;
            path.inTangents = tangents;
            path.outTangents = tangents;
            path.closed = true;
            var masks = layer.property('ADBE Mask Parade');
            var index = masks.addProperty('ADBE Mask Atom').propertyIndex;
            var mask = layer.property('ADBE Mask Parade').property(index);
            mask.name = label;
            mask.maskMode = mode;
            mask.property('ADBE Mask Shape').setValue(path);
        }

        function shards(dst, source, fine) {
            var layer = dst.layers.add(source);
            layer.name = fine ? '01 - Fine flakes' : '02 - Large chips';
            var parade = layer.property('ADBE Effect Parade');
            var index = parade.addProperty('APC Shatter').propertyIndex;
            var fx = layer.property('ADBE Effect Parade').property(index);
            fx.property('APC Shatter-0002').setValue(1); // Rendered
            fx.property('APC Shatter-0004').setValue(1); // All
            fx.property('APC Shatter-0006').setValue(21); // Triangles 1, including menu divider
            fx.property('APC Shatter-0010').setValue(fine ? 105.4 : 46.8);
            fx.property('APC Shatter-0016').setValue(0);
            fx.property('APC Shatter-0024').setValue([352,284]);
            fx.property('APC Shatter-0026').setValue(0.1);
            var radius = fx.property('APC Shatter-0028');
            radius.setValueAtTime(24 / fps, 0);
            radius.setValueAtTime(25 / fps, 0.4);
            fx.property('APC Shatter-0030').setValue(5);
            fx.property('APC Shatter-0036').setValue(0);
            fx.property('APC Shatter-0040').setValue(1);
            fx.property('APC Shatter-0044').setValue(0.17);
            fx.property('APC Shatter-0046').setValue(fine ? 0.32 : 0.36);
            fx.property('APC Shatter-0048').setValue(30);
            fx.property('APC Shatter-0050').setValue(fine ? 3 : 1.6);
            fx.property('APC Shatter-0052').setValue(99);
            var alpha = layer.property('ADBE Transform Group').property('ADBE Opacity');
            alpha.setValueAtTime((fine ? 53 : 65) / fps, 100);
            alpha.setValueAtTime((fine ? 70 : 85) / fps, 0);
        }

        var art = scene('LIFT - Original lettering');
        var ink = art.layers.addSolid([0.77,0.96,1], 'LIFT - Letter paths', w,h,1,duration);
        polygon(ink, 'L', [[177,190],[221,190],[221,345],[303,345],[293,386],[177,386]], MaskMode.ADD);
        polygon(ink, 'I', [[327,190],[371,190],[371,386],[327,386]], MaskMode.ADD);
        polygon(ink, 'F', [[405,190],[557,190],[547,232],[449,232],[449,272],[533,272],[523,312],[449,312],[449,386],[405,386]], MaskMode.ADD);
        polygon(ink, 'T', [[584,190],[783,190],[773,232],[702,232],[702,386],[658,386],[658,232],[574,232]], MaskMode.ADD);

        var chip = scene('LIFT - Isolated cap');
        polygon(chip.layers.add(art), 'Cap - Add', cut, MaskMode.ADD);
        var comp = scene('LIFT - Local Type Shatter');
        comp.layers.addSolid([0.018,0.046,0.105], '04 - Midnight', w,h,1,duration);
        var body = comp.layers.add(art);
        body.name = '03 - Fixed lettering';
        polygon(body, 'Cap - Subtract', cut, MaskMode.SUBTRACT);
        shards(comp, chip, false);
        shards(comp, chip, true);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
