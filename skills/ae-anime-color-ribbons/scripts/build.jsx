(function(){
    app.beginUndoGroup('Five colour light trail');
    try {
        function field(id, menuLength) {
            var key = 'tc Particular-' + id;
            var p = fx.property(key);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE ||
                (menuLength && (!p.hasMax || p.maxValue !== menuLength))) {
                throw new Error('Check Particular version and control: ' + key);
            }
            return p;
        }
        var items = app.project.items;
        var comp = items.addComp('Ribbon | Five colours',960,540,1,5,25);
        comp.layers.addSolid([0.024,0.036,0.09],'Midnight',960,540,1,5);
        var trail = comp.layers.addSolid([1,1,1],'Light trail | 5 s',960,540,1,5);
        var effects = trail.property('ADBE Effect Parade');
        if (!effects.canAddProperty('tc Particular')) throw new Error('Trapcode Particular required');
        var tex = items.addComp('Ribbon | Cross section',250,250,1,5,25);
        var colors = [[175,72,217],[72,217,135],[72,168,217],[255,212,110],[255,110,110]];
        for (var i=0; i<5; i++) {
            var rgb = colors[i];
            var bar = tex.layers.addSolid([rgb[0]/255,rgb[1]/255,rgb[2]/255], 'Band ' + (i+1),25,12,1,5);
            bar.property('ADBE Transform Group').property('ADBE Position').setValue([75+i*25,125]);
        }
        var src = comp.layers.add(tex);
        src.moveAfter(trail);
        src.enabled = false;
        var light = comp.layers.addLight('Emitter',[480,270]);
        light.lightType = LightType.POINT;
        light.property('ADBE Light Options Group').property('ADBE Light Intensity').setValue(100);
        var path = light.property('ADBE Transform Group').property('ADBE Position');
        path.setValueAtTime(0,[386,513,0]);
        path.setValueAtTime(4.8,[565,-27,0]);
        path.setSpatialAutoBezierAtKey(1,false);
        path.setSpatialAutoBezierAtKey(2,false);
        path.setSpatialTangentsAtKey(1,[0,0,0],[540,-175,100]);
        path.setSpatialTangentsAtKey(2,[-540,175,-110],[0,0,0]);
        var camera = comp.layers.addCamera('35 mm',[480,270]);
        var zoom = 960*35/36;
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(zoom);
        camera.property('ADBE Transform Group').property('ADBE Position').setValue([480,270,-zoom]);
        var fx = effects.addProperty('tc Particular');
        if (!fx) throw new Error('Cannot create Particular');
        // Seven-item Light(s) menu; six-item Sprite menu.
        field('0782',7).setValue(4);
        field('0146').setValue(160);
        field('0014').setValue(0);
        field('0011').setValue(0);
        field('0013').setValue(0);
        field('0002').setValue(5);
        field('0703',6).setValue(6);
        field('0066').setValue(src.index);
        field('0702').setValue(0);
        field('0027').setValue(104);
        field('0276').setValueAtTime(0,0);
        field('0276').setValueAtTime(4.8,238);
        if (field('0066').value !== src.index || field('0702').value !== 0) {
            throw new Error('Check Sprite layer and Face Camera');
        }
        return comp;
    } finally {app.endUndoGroup();}
}());
