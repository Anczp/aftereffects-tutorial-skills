(function(){
    app.beginUndoGroup('Mir 3 - Harbor growth');
    try {
        var W = 960, H = 540, D = 5, FPS = 25, zoom = W * 35 / 36;
        var items = app.project.items;
        function scene(name) { return items.addComp(name, W, H, 1, D, FPS); }
        function effect(layer, id) {
            var fx = layer.property('ADBE Effect Parade');
            if (!fx.canAddProperty(id)) throw new Error('Missing or unavailable effect: ' + id);
            return fx.addProperty(id);
        }
        function param(fx, id, type) {
            var p = fx.property(id);
            if (!p || p.propertyValueType !== type) throw new Error('Unsupported parameter: ' + id);
            return p;
        }
        function set(fx, id, n) {
            var p = param(fx, id, PropertyValueType.OneD);
            if ((p.hasMin && n < p.minValue) || (p.hasMax && n > p.maxValue)) {
                throw new Error('Out of range: ' + id + ' = ' + n);
            }
            p.setValue(n);
        }
        function bind(fx, id, layer) {
            var p = param(fx, id, PropertyValueType.LAYER_INDEX);
            p.setValue(layer.index);
            if (p.value !== layer.index) throw new Error('Layer link failed: ' + id);
        }
        function keys(p, t0, v0, t1, v1) {
            p.setValueAtTime(t0, v0);
            p.setValueAtTime(t1, v1);
            p.setInterpolationTypeAtKey(1, KeyframeInterpolationType.LINEAR);
            p.setInterpolationTypeAtKey(2, KeyframeInterpolationType.LINEAR);
        }
        var comp = scene('Harbor | Mir growth');
        var screen = comp.layers.addSolid([0,0,0], 'Mir | Relief', W, H, 1, D);
        var parade = screen.property('ADBE Effect Parade');
        if (!parade.canAddProperty('rg Mir') || !parade.canAddProperty('ADBE Mosaic')) {
            throw new Error('Harbor needs Trapcode Mir 3 (rg Mir) and AE Mosaic.');
        }

        // A plate of original artwork. Separate layers keep the skyline in front of the sky.
        var art = scene('Harbor | Artwork');
        function ink(name, color, boxes, round) {
            var layer = art.layers.addShape(), j, box, path;
            layer.name = name;
            layer.transform.anchorPoint.setValue([0,0]);
            layer.transform.position.setValue([0,0]);
            var root = layer.property('ADBE Root Vectors Group');
            for (j = 0; j < boxes.length; j++) {
                box = boxes[j];
                path = root.addProperty(round ? 'ADBE Vector Shape - Ellipse' : 'ADBE Vector Shape - Rect');
                var prefix = round ? 'ADBE Vector Ellipse ' : 'ADBE Vector Rect ';
                path.property(prefix + 'Position').setValue([box[0],box[1]]);
                path.property(prefix + 'Size').setValue([box[2],box[3]]);
            }
            root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([color[0],color[1],color[2],1]);
        }
        var night = [0.035,0.065,0.15], gold = [1,0.65,0.29], ice = [0.4,0.93,1];
        art.layers.addSolid(night, 'Night', W, H, 1, D);
        ink('Twilight', [0.105,0.2,0.37], [[480,282,960,208]]);
        ink('Moon', [1,0.84,0.59], [[630,155,204,204]], true);
        ink('Clouds', [0.16,0.35,0.51], [[515,162,205,8],[716,196,228,5],[208,113,255,5]]);
        var tops = [196,244,162,210,92,187,129,50,144,210,247,198,263,231,154,106,180,88,153,204];
        var blocks = [], edges = [], warm = [], cool = [], i, r, x, y;
        for (i = 0; i < tops.length; i++) {
            x = i * 48 + 24;
            y = tops[i];
            blocks.push([x,(388+y)/2,46,388-y]);
            edges.push([x-18,(388+y)/2,8,388-y]);
            if (i % 3 === 1) edges.push([x,y-15,3,30]);
            for (r = 0; r < 8 && y+18+r*29 < 370; r++) {
                if ((i+2*r)%5 !== 0) {
                    ((i+r*r)%3 === 0 ? warm : cool).push([x+4,y+18+r*29,r%2 ? 22 : 30,8]);
                }
            }
        }
        ink('Skyline', [0.04,0.09,0.19], blocks);
        ink('Facades', [0.17,0.42,0.6], edges);
        ink('Lit floors', gold, warm);
        ink('Neon', ice, cool);
        ink('Quay', gold, [[480,388,960,6]]);
        var ripples = [];
        for (i = 0; i < 34; i++) ripples.push([(59+i*223)%960,401+(i*37)%131,20+(i*17)%85,4]);
        ink('Water', [0.14,0.54,0.71], ripples);
        ink('Moonlight', gold, [[606,415,145,6],[660,442,90,5],[631,474,104,4],[602,500,58,3]]);

        var source = scene('Harbor | Changing texture');
        source.layers.add(art);
        var tiles = source.layers.add(art);
        tiles.name = 'Mosaic | 0 to 100%';
        var mosaic = effect(tiles, 'ADBE Mosaic');
        set(mosaic, 'ADBE Mosaic-0001', 60);
        set(mosaic, 'ADBE Mosaic-0002', 30);
        set(mosaic, 'ADBE Mosaic-0003', 1);
        keys(tiles.transform.opacity, 0, 0, 2, 100);
        var feed = comp.layers.add(source);
        feed.moveToEnd();
        feed.enabled = false;
        comp.layers.addSolid(night, 'Backdrop', W, H, 1, D).moveToEnd();
        var camera = comp.layers.addCamera('35 mm | Side check', [W/2,H/2]);
        camera.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(zoom);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Depth of Field').setValue(0);
        camera.transform.pointOfInterest.setValue([480,270,0]);
        keys(camera.transform.position, 2.16, [480,270,-zoom], 4.96, [1050,392,-922]);

        // Set geometry before tessellation, and resolve both layer links after stacking.
        var mir = effect(screen, 'rg Mir');
        set(mir, 'rg Mir-0149', 2);
        set(mir, 'rg Mir-0006', W);
        set(mir, 'rg Mir-0007', H);
        set(mir, 'rg Mir-0004', 361);
        set(mir, 'rg Mir-0005', 241);
        set(mir, 'rg Mir-0030', 2); // Density, Smooth, Flat
        set(mir, 'rg Mir-0031', 1);
        set(mir, 'rg Mir-0034', 1);
        set(mir, 'rg Mir-0035', 2);
        set(mir, 'rg Mir-0014', 0);
        set(mir, 'rg Mir-0022', 0);
        set(mir, 'rg Mir-0023', -360);
        set(mir, 'rg Mir-0024', 31);
        bind(mir, 'rg Mir-0053', feed);
        bind(mir, 'rg Mir-0092', feed);
        keys(param(mir, 'rg Mir-0013', PropertyValueType.OneD), 0, 0, 2.16, -600);
        return comp;
    } finally {app.endUndoGroup();}
}());
