(function(){
    app.beginUndoGroup('EchoSpace - twin tunnels');
    try {
        var items = app.project.items;
        var ring = items.addComp('01 Apricot ring',540,540,1,5,25);
        var tunnel = items.addComp('02 EchoSpace rig',540,540,1,5,25);
        var comp = items.addComp('03 Twin tunnels',960,540,1,5,25);
        var master = tunnel.layers.add(ring);
        master.name = 'Ring source';
        master.threeDLayer = true;
        var effects = master.property('ADBE Effect Parade');
        if (!effects.canAddProperty('tc Echospace')) throw Error('Trapcode EchoSpace required: tc Echospace');
        var rig = effects.addProperty('tc Echospace');
        rig.name = 'Tunnel spacing';
        function param(id) {
            var p = rig.property('tc Echospace-' + id);
            if (!p || p.propertyValueType !== PropertyValueType.OneD) throw Error('Unsupported EchoSpace control: ' + id);
            return p;
        }
        var count = param('0002'), x = param('0008'), z = param('0010'), fall = param('0014');
        count.setValue(10);
        param('0003').setValue(0);
        z.setValue(269.5);
        fall.setValue(-10.4);
        x.setValuesAtTimes([0,2,2.6,4.8],[-5,127.5,127.5,-5]);
        var i, linear = KeyframeInterpolationType.LINEAR;
        for (i=1; i<=x.numKeys; i++) x.setInterpolationTypeAtKey(i,linear,linear);
        function tr(layer, name) { return layer.property('ADBE Transform Group').property('ADBE ' + name); }
        var art = ring.layers.addShape();
        art.name = 'Apricot outline';
        tr(art,'Position').setValue([270,270]);
        var root = art.property('ADBE Root Vectors Group');
        root.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([515,515]);
        var stroke = root.addProperty('ADBE Vector Graphic - Stroke');
        stroke.property('ADBE Vector Stroke Color').setValue([248/255,191/255,118/255,1]);
        stroke.property('ADBE Vector Stroke Width').setValue(13);
        var cam = tunnel.layers.addCamera('24 mm / 36 mm',[270,270]);
        tr(cam,'Position').setValue([270,270,-360]);
        tr(cam,'Anchor Point').setValue([270,270,0]);
        var optics = cam.property('ADBE Camera Options Group');
        optics.property('ADBE Camera Zoom').setValue(360);
        optics.property('ADBE Camera Depth of Field').setValue(0);
        tr(master,'Position').setValue([270,270,0]);
        // Resolve actual indices by matchName, never dispatch the private Repeat command.
        var link = 'var r=thisComp.layer("Ring source").effect("Tunnel spacing");\n';
        for (i=1; i<=count.value; i++) {
            var copy = tunnel.layers.add(ring);
            copy.name = 'Ring ' + i;
            copy.threeDLayer = true;
            copy.moveToEnd();
            var prefix = link + 'var n=' + i + ';\n';
            var pos = tr(copy,'Position'), scale = tr(copy,'Scale');
            pos.expression = prefix + '[270+n*r(' + x.propertyIndex + ').value,270,n*r(' + z.propertyIndex + ').value];';
            scale.expression = prefix + 'var s=Math.max(1,100+n*r(' + fall.propertyIndex + ').value); [s,s,s];';
            if (pos.expressionError || scale.expressionError) throw Error('Ring ' + i + ': ' + pos.expressionError + scale.expressionError);
        }
        comp.layers.addSolid([0.048,0.042,0.095],'Midnight',960,540,1,5);
        var left = comp.layers.add(tunnel), right = comp.layers.add(tunnel);
        left.name = 'Left'; right.name = 'Right - mirror';
        tr(left,'Position').setValue([245,270]);
        tr(right,'Position').setValue([715,270]);
        tr(left,'Scale').setValue([90,90]);
        tr(right,'Scale').setValue([-90,90]);
        return comp;
    } finally {app.endUndoGroup();}
}());
