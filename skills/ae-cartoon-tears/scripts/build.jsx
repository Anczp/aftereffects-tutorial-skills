(function(){
    app.beginUndoGroup('Tear | live pixel map');
    try {
        var items = app.project.items;
        var comp = items.addComp('Tear | Form XY',960,540,1,5,25);
        var host = comp.layers.addSolid([0,0,0],'Form | square cells',960,540,1,5);
        function effect(layer,name) {
            var parade = layer.property('ADBE Effect Parade');
            if (!parade.canAddProperty(name)) throw Error('Missing required effect: ' + name);
            return parade.addProperty(name);
        }
        var form = effect(host,'tc Form');
        var soft = items.addComp('Tear | soft silhouette',320,400,1,5,25);
        var map = items.addComp('Tear | color and glint',320,400,1,5,25);
        function solid(c,name,color) { return c.layers.addSolid(color,name,320,400,1,5); }
        function mask(l,v,ins,outs,feather) {
            var s = new Shape();
            s.vertices=v; s.inTangents=ins; s.outTangents=outs; s.closed=true;
            var m = l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.property('ADBE Mask Shape').setValue(s);
            if (feather) m.property('ADBE Mask Feather').setValue([feather,feather]);
        }
        function drop(l,f) {
            mask(l,[[160,45],[268,245],[160,353],[52,245]],
                 [[-31,82],[0,-61],[61,0],[0,61]],[[31,82],[0,61],[-61,0],[0,-61]],f);
        }
        solid(soft,'Paper',[1,1,1]);
        drop(solid(soft,'Feathered ink',[0,0,0]),36);
        // Reserve black for empty cells only. White glints must survive the key.
        solid(map,'Outside | black key',[0,0,0]);
        function band(name,level,color) {
            var layer = map.layers.add(soft);
            layer.name = name;
            effect(layer,'CC Threshold').property('CC Threshold-0001').setValue(level/255);
            effect(layer,'ADBE Extract').property('ADBE Extract-0004').setValue(158);
            var fill = effect(layer,'ADBE Fill').property('ADBE Fill-0002');
            fill.setValue(color);
            return fill;
        }
        band('Deep rim',234.6,[45/255,129/255,237/255,1]);
        var blue = [83/255,191/255,255/255,1];
        var tint = band('Blue to violet',191.3,blue);
        tint.setValueAtTime(0,blue);
        tint.setValueAtTime(2.4,[145/255,136/255,232/255,1]);
        tint.setValueAtTime(4.6,blue);
        var core = solid(map,'Ice center',[161/255,220/255,255/255]);
        drop(core,0);
        core.property('ADBE Transform Group').property('ADBE Scale').setValue([78,76]);
        core.property('ADBE Transform Group').property('ADBE Position').setValue([160,223]);
        var glint = solid(map,'Moving highlight',[1,1,1]);
        mask(glint,[[157,151],[184,203],[157,241],[130,203]],
             [[-3,31],[-13,-2],[2,-21],[12,0]],[[3,31],[-13,2],[-2,-21],[12,-2]],0);
        var pos = glint.property('ADBE Transform Group').property('ADBE Position');
        pos.setValueAtTime(0,[127,249]); pos.setValueAtTime(2.4,[164,180]); pos.setValueAtTime(4.6,[216,251]);

        var source = comp.layers.add(map);
        source.moveAfter(host);
        source.enabled = false;
        comp.bgColor = [0.035,0.064,0.14]; // Viewer only; do not bake a background into the alpha.
        function set(id,v,max) {
            var key = 'tc Form-' + id, p = form.property(key);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE || (max && p.maxValue !== max)) throw Error('Check Form version: ' + key);
            p.setValue(v);
            if (Math.abs(p.value-v)>0.001) throw Error('Form rejected ' + key);
            return p;
        }
        set('0003',1,5); set('0489',2,2); // Box - Grid, independent axes
        set('0004',384); set('0005',480);
        set('0007',25); set('0008',31); set('0009',1);
        set('0024',12,12); // Square
        set('0055',source.index); // Color and Alpha, not Sprite Texture
        set('0056',1,4); // RGB to RGB
        set('0057',2,7); // XY (first item is Off)
        var size = set('0033',7);
        size.setValueAtTime(0,3); size.setValueAtTime(0.8,7);
        size.setValueAtTime(2.4,6); size.setValueAtTime(4.6,7);
        // Apply after Form so the key removes whole cells, not fractions of the source contour.
        effect(host,'ADBE Extract').property('ADBE Extract-0003').setValue(32);
        return comp;
    } finally { app.endUndoGroup(); }
}());
