(function(){
    app.beginUndoGroup('Flying tickets');
    try {
        var items = app.project.items;
        var comp = items.addComp('Night train | flying tickets',960,540,1,5,25);
        function emitter(label) {
            var layer = comp.layers.addSolid([0,0,0],label,960,540,1,5);
            if (!layer.property('ADBE Effect Parade').canAddProperty('tc Particular')) {
                throw new Error('Trapcode Particular is required for flying tickets.');
            }
            return layer;
        }
        var far = emitter('Small tickets'), near = emitter('Large tickets');
        var ticket = items.addComp('Brass ticket | source',240,116,1,5,25);
        var ink = [0.09,0.15,0.20], gold = [1,0.80,0.48], red = [0.93,0.29,0.14];
        function strip(label,x,y,w,h,color) {
            var layer = ticket.layers.addSolid(color,label,w,h,1,5);
            layer.property('ADBE Transform Group').property('ADBE Position').setValue([x,y]);
            return layer;
        }
        strip('Paper',120,58,232,108,gold);
        strip('Top',120,13,216,5,ink);
        strip('Bottom',120,103,216,5,ink);
        strip('Stub',211,58,34,78,red);
        var i;
        for (i=0;i<7;i++) strip('Perforation',184,25+i*11,4,6,ink);
        for (i=0;i<12;i++) strip('Code',26+i*12,84,3+(i*3)%7,15,ink);
        var title = ticket.layers.addText('EXP 06');
        var srcText = title.property('ADBE Text Properties').property('ADBE Text Document');
        var doc = srcText.value;
        doc.resetCharStyle();
        doc.resetParagraphStyle();
        doc.fontSize = 35;
        doc.fauxBold = true;
        doc.applyFill = true;
        doc.fillColor = ink;
        doc.applyStroke = false;
        doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        srcText.setValue(doc);
        title.property('ADBE Transform Group').property('ADBE Position').setValue([96,63]);
        var art = comp.layers.add(ticket);
        art.moveToEnd();
        art.enabled = false;
        art.collapseTransformation = false;
        comp.layers.addSolid([0.015,0.041,0.09],'Night',960,540,1,5).moveToEnd();
        var guide = comp.layers.addLight('Motion Path 1',[120,411]);
        guide.lightType = LightType.POINT;
        var path = guide.property('ADBE Transform Group').property('ADBE Position');
        path.setValuesAtTimes([0,0.84,1.76,2.64,3.52,4.32,5],
            [[120,411,55],[330,320,10],[658,384,-75],[550,245,-160],
             [331,159,-40],[659,97,90],[868,173,30]]);
        for (i=1;i<=path.numKeys;i++) {
            path.setSpatialContinuousAtKey(i,true);
            path.setSpatialAutoBezierAtKey(i,true);
        }
        var camera = comp.layers.addCamera('35 mm',[480,270]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(960*35/36);
        camera.property('ADBE Transform Group').property('ADBE Position').setValue([480,270,-960*35/36]);
        function fly(layer,offset,seed,size,rate,spread) {
            var fx = layer.property('ADBE Effect Parade').addProperty('tc Particular');
            function prop(id,max) {
                var key = 'tc Particular-'+id, p = fx.property(key);
                if (!p || p.matchName !== key || (max && (!p.hasMax || p.maxValue !== max))) {
                    throw new Error('Incompatible Particular control: '+key);
                }
                return p;
            }
            prop('0782',7).setValue(2); // Box
            prop('0014').setValue(spread);
            prop('0146').setValue(rate);
            prop('0230').setValue(seed);
            prop('0011').setValue(0);
            prop('0013').setValue(20);
            // Link births to the point light in comp space; do not double-apply Motion Path.
            var pos = prop('0581');
            if (!pos.canSetExpression) throw new Error('Particular Position must support the light link.');
            pos.expression = 'thisComp.layer("Motion Path 1").transform.position + [0,0,'+offset+']';
            if (pos.expressionError) throw new Error('Ticket light link: '+pos.expressionError);
            prop('0002').setValue(3.4);
            prop('0703',6).setValue(6); // Sprite
            prop('0066').setValue(art.index);
            prop('0027').setValue(size);
            prop('0074').setValue(23);
            prop('0726').setValue(100);
            prop('0822').setValue(0);
            prop('0683').setValue(offset ? -17 : 26);
            prop('0711').setValue(offset ? 35 : 19);
        }
        fly(far,180,103000,17,24,105);
        fly(near,0,100000,35,13,64);
        art.enabled = false;
        art.collapseTransformation = false;
        return comp;
    } finally {app.endUndoGroup();}
}());
