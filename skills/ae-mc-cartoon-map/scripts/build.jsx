(function(){
    app.beginUndoGroup('Mir 3 - Caldera atlas');
    try {
        var W = 960, H = 540, D = 5, FPS = 25, TW = 640, TH = 480;
        var items = app.project.items;
        var comp = items.addComp('Caldera | Mir terrain', W, H, 1, D, FPS);
        var terrain = comp.layers.addSolid([1,1,1], 'Mir | Island shelf', W, H, 1, D);
        var poster = 'ADBE Posterize';
        var list = app.effects, i;
        for (i = 0; i < list.length; i++) {
            if (list[i].displayName === 'Posterize' || list[i].displayName === '\u8272\u8c03\u5206\u79bb') {
                poster = list[i].matchName;
                break;
            }
        }
        var required = ['rg Mir','ADBE Tint','ADBE Mosaic',poster];
        for (i = 0; i < required.length; i++) {
            if (!terrain.property('ADBE Effect Parade').canAddProperty(required[i])) {
                throw new Error('Caldera needs the effect: ' + required[i]);
            }
        }
        function effect(layer, id) {
            var fx = layer.property('ADBE Effect Parade');
            if (!fx.canAddProperty(id)) throw new Error('Effect unavailable on ' + layer.name + ': ' + id);
            return fx.addProperty(id);
        }
        function number(fx, id) {
            var p = fx.property(id);
            if (!p || p.propertyValueType !== PropertyValueType.OneD) {
                throw new Error('Expected numeric control: ' + fx.matchName + ' / ' + id);
            }
            return p;
        }
        function set(fx, id, n) {
            var p = number(fx, id);
            if ((p.hasMin && n < p.minValue) || (p.hasMax && n > p.maxValue)) {
                throw new Error('Unsupported range for ' + id + ': ' + n);
            }
            p.setValue(n);
        }
        function link(fx, id, source) {
            var p = fx.property(id);
            if (!p || p.propertyValueType !== PropertyValueType.LAYER_INDEX) {
                throw new Error('Expected layer selector: ' + id);
            }
            p.setValue(source.index);
            if (p.value !== source.index) throw new Error('Check Mir layer selector: ' + id);
        }
        function keys(p, t0, v0, t1, v1) {
            p.setValueAtTime(t0,v0);
            p.setValueAtTime(t1,v1);
            p.setInterpolationTypeAtKey(1,KeyframeInterpolationType.LINEAR);
            p.setInterpolationTypeAtKey(2,KeyframeInterpolationType.LINEAR);
        }

        // One contour list supplies the exact same coast and summit coordinates to both maps.
        var colors = [[0.02,0.25,0.52],[0.01,0.72,0.77],[1,0.82,0.43],[0.32,0.76,0.25],
                      [0.04,0.50,0.31],[0.7,0.48,0.29],[0.98,1,0.98]];
        var levels = [0,0,0.25,0.5,0.5,0.75,1];
        var contours = [ // x, y, radius X/Y, palette, phase
            [258,222,216,186,1,0],[488,325,109,101,1,2],[515,100,66,49,1,4],
            [249,220,191,161,2,0],[488,325,91,82,2,2],[515,100,50,35,2,4],
            [249,220,171,143,3,0],[488,325,68,65,3,2],[515,100,34,22,3,4],
            [206,197,113,99,4,1],[318,259,77,68,4,2],[172,178,65,64,5,1],
            [287,221,82,71,5,3],[494,313,42,43,5,5],[169,165,39,38,6,3],
            [295,206,49,39,6,4],[300,206,21,17,1,1],[505,306,16,18,6,0],
            [98,353,27,17,2,2],[123,381,14,10,2,0],[426,94,18,14,2,3]
        ];
        function plate(name) { return items.addComp('Caldera | ' + name,TW,TH,1,D,FPS); }
        function paint(height) {
            var tag = height ? 'Height' : 'Color';
            var art = plate(tag + ' artwork');
            art.layers.addSolid(height ? [0,0,0] : colors[0], 'Ocean',TW,TH,1,D);
            var drawing = art.layers.addShape();
            drawing.name = 'Contours | ' + tag;
            drawing.transform.anchorPoint.setValue([0,0]);
            drawing.transform.position.setValue([0,0]);
            var root = drawing.property('ADBE Root Vectors Group');
            var j, k, a, r, c, rgb, gray, v, shape, group, tangents = [];
            for (k = 0; k < 44; k++) tangents.push([0,0]);
            for (j = 0; j < contours.length; j++) {
                c = contours[j];
                v = [];
                for (k = 0; k < 44; k++) {
                    a = 2*Math.PI*k/44;
                    r = 1 + 0.095*Math.sin(3*a+c[5]) + 0.07*Math.cos(5*a-c[5]) + 0.04*Math.sin(11*a);
                    v.push([c[0]+r*c[2]*Math.cos(a), c[1]+r*c[3]*Math.sin(a)]);
                }
                shape = new Shape();
                shape.vertices = v;
                shape.inTangents = tangents;
                shape.outTangents = tangents;
                shape.closed = true;
                group = root.addProperty('ADBE Vector Group');
                if (j > 0) group.moveTo(1);
                group = root.property(1).property('ADBE Vectors Group');
                group.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(shape);
                gray = levels[c[4]];
                rgb = colors[c[4]];
                group.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(
                    height ? [gray,gray,gray,1] : [rgb[0],rgb[1],rgb[2],1]);
            }
            // Finish each effect before adding the next: indexed groups invalidate old references.
            var result = plate(tag);
            var layer = result.layers.add(art);
            if (height) set(effect(layer,'ADBE Tint'),'ADBE Tint-0003',100);
            var mosaic = effect(layer,'ADBE Mosaic');
            set(mosaic,'ADBE Mosaic-0001',48);
            set(mosaic,'ADBE Mosaic-0002',36);
            set(mosaic,'ADBE Mosaic-0003',1);
            var quantize = effect(layer,poster);
            set(quantize,1,5); // Levels: first numeric parameter of Posterize, not Posterize Time.
            return result;
        }
        var color = comp.layers.add(paint(false));
        color.enabled = false;
        var height = comp.layers.add(paint(true));
        height.enabled = false;
        terrain.moveToBeginning();
        comp.layers.addSolid([0.025,0.055,0.115],'Backdrop',W,H,1,D).moveToEnd();
        var camera = comp.layers.addCamera('35 mm | Survey', [480,270]);
        camera.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(W*35/36);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Depth of Field').setValue(0);
        camera.transform.pointOfInterest.setValue([480,270,-24]);
        keys(camera.transform.position,0,[245,724,-890],4.96,[764,970,-745]);

        var mir = effect(terrain,'rg Mir');
        set(mir,'rg Mir-0149',2);
        set(mir,'rg Mir-0006',TW);
        set(mir,'rg Mir-0007',TH);
        set(mir,'rg Mir-0004',385);
        set(mir,'rg Mir-0005',289);
        set(mir,'rg Mir-0030',3); // Density, Smooth, Flat
        set(mir,'rg Mir-0031',1);
        set(mir,'rg Mir-0034',1);
        set(mir,'rg Mir-0035',2);
        set(mir,'rg Mir-0081',30);
        set(mir,'rg Mir-0014',0);
        set(mir,'rg Mir-0022',0);
        set(mir,'rg Mir-0023',0);
        set(mir,'rg Mir-0024',100);
        link(mir,'rg Mir-0053',color);
        link(mir,'rg Mir-0092',height);
        keys(number(mir,'rg Mir-0013'),0.4,0,2.8,-136);
        return comp;
    } finally {app.endUndoGroup();}
}());
