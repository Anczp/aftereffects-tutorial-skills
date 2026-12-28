(function(){
    app.beginUndoGroup('Wind in the meadow');
    try {
        var items = app.project.items;
        var comp = items.addComp('Meadow | wind and sunlight',960,540,1,5,25);
        var field = comp.layers.addSolid([0,0,0],'Form | meadow',960,540,1,5);
        var effects = field.property('ADBE Effect Parade');
        if (!effects.canAddProperty('tc Form')) throw new Error('Trapcode Form is required for the meadow.');
        var flower = items.addComp('Anemone | 75 frame loop',144,180,1,3,25);
        var plant = flower.layers.addShape();
        plant.name = 'Pivot at root';
        var root = plant.property('ADBE Root Vectors Group');
        function oval(label,x,y,w,h,a,color) {
            var added = root.addProperty('ADBE Vector Group');
            if (added.propertyIndex > 1) added.moveTo(1);
            var group = root.property(1);
            group.name = label;
            var xf = group.property('ADBE Vector Transform Group');
            xf.property('ADBE Vector Position').setValue([x,y]);
            xf.property('ADBE Vector Rotation').setValue(a);
            var content = group.property('ADBE Vectors Group');
            var ellipse = content.addProperty('ADBE Vector Shape - Ellipse');
            ellipse.property('ADBE Vector Ellipse Size').setValue([w,h]);
            content.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
        }
        oval('Stem',0,-65,6,130,0,[0.25,0.72,0.45]);
        oval('Leaf',-13,-52,17,52,-36,[0.22,0.63,0.38]);
        oval('Leaf',13,-77,15,44,43,[0.44,0.83,0.48]);
        for (var n=0;n<8;n++) {
            var angle = n*Math.PI/4;
            oval('Petal',19*Math.sin(angle),-127-19*Math.cos(angle),23,39,n*45,
                n%2 ? [1,0.84,0.81] : [1,0.97,0.88]);
        }
        oval('Heart',0,-127,25,25,0,[1,0.51,0.13]);
        oval('Pollen',-2,-130,14,14,0,[1,0.85,0.28]);
        var tx = plant.property('ADBE Transform Group');
        tx.property('ADBE Anchor Point').setValue([0,0]);
        tx.property('ADBE Position').setValue([72,174]);
        var turn = tx.property('ADBE Rotate Z');
        turn.setValuesAtTimes([0,36/25,74/25],[-12,12,-12]);
        var ease = new KeyframeEase(0,35);
        for (var i=1;i<=3;i++) turn.setTemporalEaseAtKey(i,[ease],[ease]);
        var src = comp.layers.add(flower);
        src.moveToEnd();
        src.enabled = false;
        src.collapseTransformation = false;
        comp.layers.addSolid([0.018,0.073,0.115],'Blue hour',960,540,1,5).moveToEnd();
        var camera = comp.layers.addCamera('24 mm',[480,270]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(640);
        var ct = camera.property('ADBE Transform Group');
        camera.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        camera.pointOfInterest.setValue([480,235,0]);
        ct.property('ADBE Position').setValue([480,-32,-760]);
        var sun = comp.layers.addLight('Warm point',[480,155]);
        sun.lightType = LightType.POINT;
        var opt = sun.property('ADBE Light Options Group');
        opt.property('ADBE Light Intensity').setValue(94);
        var lightColor = opt.property('ADBE Light Color');
        lightColor.setValue(lightColor.value.length === 4 ? [1,0.94,0.78,1] : [1,0.94,0.78]);
        sun.property('ADBE Transform Group').property('ADBE Position').setValuesAtTimes(
            [0,5],[[205,110,-525],[730,110,-525]]);
        var fx = field.property('ADBE Effect Parade').addProperty('tc Form');
        function put(id,v,max) {
            var key = 'tc Form-'+id, p = fx.property(key);
            if (!p || p.matchName !== key || (max && (!p.hasMax || p.maxValue !== max))) {
                throw new Error('Incompatible Form control: '+key);
            }
            p.setValue(v);
        }
        // Flatten a single XY grid, keeping the textured particles upright.
        put('0009',1);
        put('0007',22);
        put('0008',17);
        put('0489',2,2);
        put('0004',1380);
        put('0005',920);
        put('0012',-90);
        put('0159',21);
        put('0024',9,12); // Textured Polygon
        put('0027',src.index);
        put('0028',3,4); // Random - Loop
        put('0033',64);
        put('0034',43);
        put('0310',2,2);
        put('0316',400);
        put('0311',37);
        src.collapseTransformation = false;
        src.enabled = false;
        return comp;
    } finally {app.endUndoGroup();}
}());
