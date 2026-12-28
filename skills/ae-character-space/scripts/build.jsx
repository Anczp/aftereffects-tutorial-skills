(function(){
    app.beginUndoGroup('Rising glyphs');
    try {
        var items = app.project.items;
        var stream = items.addComp('Glyphs | camera and heads',960,540,1,8,25);
        function solid(label) {
            var layer = stream.layers.addSolid([0,0,0],label,960,540,1,8);
            if (!layer.property('ADBE Effect Parade').canAddProperty('tc Particular')) {
                throw new Error('Trapcode Particular is required for the two glyph streams.');
            }
            return layer;
        }
        var near = solid('Near | capitals'), far = solid('Far | lower case');
        near.moveToBeginning();
        function alphabet(label,base,col,bold) {
            var letters = items.addComp(label,128,128,1,26/25,25);
            var text = letters.layers.addText('a');
            var source = text.property('ADBE Text Properties').property('ADBE Text Document');
            var d = source.value;
            d.resetCharStyle();
            d.resetParagraphStyle();
            d.justification = ParagraphJustification.CENTER_JUSTIFY;
            d.fontSize = 94;
            d.fauxBold = bold;
            d.applyFill = true;
            d.fillColor = col;
            d.applyStroke = true;
            d.strokeColor = col;
            d.strokeWidth = bold ? 2.5 : 1.5;
            text.property('ADBE Transform Group').property('ADBE Position').setValue([64,bold ? 98 : 91]);
            for (var j=0;j<26;j++) {
                d.text = String.fromCharCode(base+j);
                source.setValueAtTime(j/25,d);
            }
            var texture = stream.layers.add(letters);
            texture.moveToEnd();
            texture.enabled = false;
            texture.collapseTransformation = false;
            return texture;
        }
        var upper = alphabet('A-Z | 26 frames',65,[0.86,1,0.96],true);
        var lower = alphabet('a-z | 26 frames',97,[0.38,0.81,1],false);
        var camera = stream.layers.addCamera('21 mm',[480,270]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(560);
        camera.property('ADBE Transform Group').property('ADBE Position').setValue([480,270,-560]);
        function emit(layer,texture,depth,size,seed) {
            var fx = layer.property('ADBE Effect Parade').addProperty('tc Particular');
            function put(id,v,max) {
                var key = 'tc Particular-'+id, p = fx.property(key);
                if (!p || p.matchName !== key || (max && (!p.hasMax || p.maxValue !== max))) {
                    throw new Error('Incompatible Particular control: '+key);
                }
                p.setValue(v);
            }
            // Box, XYZ individual. The birth plane is just below the frame at each depth.
            put('0782',2,7);
            put('0577',2,2);
            put('0014',depth>0 ? 1250 : 735);
            put('0015',0);
            put('0016',100);
            put('0581',[480,depth>0 ? 658 : 600,depth]);
            put('0146',depth>0 ? 10 : 7);
            put('0230',seed);
            put('0011',0);
            put('0002',7);
            put('0017',-120);
            put('0018',0.2);
            // Modern Sprite, not the legacy 13-entry Particle Type control.
            put('0703',6,6);
            put('0066',texture.index);
            put('0027',size);
            texture.collapseTransformation = false;
            texture.enabled = false;
        }
        emit(near,upper,-64,24,100000);
        emit(far,lower,130,15,101000);
        var comp = items.addComp('Rising glyphs | temporal trails',960,540,1,5,25);
        comp.layers.addSolid([0.008,0.024,0.065],'Midnight',960,540,1,5);
        // Reuse one transparent simulation. Each earlier frame contains a different glyph.
        var spacing = 5, opacity = [100,96,88,74,56,35,14];
        for (var i=opacity.length-1;i>=0;i--) {
            var echo = comp.layers.add(stream);
            echo.name = i ? 'Trail | delay '+(i*spacing)+' f' : 'Heads';
            echo.startTime = (spacing*i-70)/25;
            echo.inPoint = 0;
            echo.outPoint = 5;
            echo.property('ADBE Transform Group').property('ADBE Opacity').setValue(opacity[i]);
        }
        return comp;
    } finally {app.endUndoGroup();}
}());
