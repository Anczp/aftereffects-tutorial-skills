(function () {
    app.beginUndoGroup('Spectrum Type Matte');
    try {
        var W = 1920, H = 1080, D = 5, input = null, i, item;
        for (i = 1; i <= app.project.numItems; i++) {
            item = app.project.item(i);
            if ((item instanceof FootageItem || item instanceof CompItem) &&
                item.name === 'INPUT_AUDIO' && item.hasAudio) {
                input = item;
                break;
            }
        }
        var comp = app.project.items.addComp(input ? 'TYPE - LIVE' : 'TYPE - SILENT', W, H, 1, D, 25);
        var pink = [0.96, 0.26, 0.38];
        function rect(layer, size, pos, color) {
            var root = layer.property('ADBE Root Vectors Group');
            var group = root.addProperty('ADBE Vector Group').property('ADBE Vectors Group');
            var r = group.addProperty('ADBE Vector Shape - Rect');
            r.property('ADBE Vector Rect Size').setValue(size);
            r.property('ADBE Vector Rect Position').setValue(pos);
            group.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
            return group.property(1);
        }
        function shape(name) {
            var l = comp.layers.addShape();
            l.name = name;
            l.property('ADBE Transform Group').property('ADBE Position').setValue([0, 0]);
            return l;
        }
        rect(shape('Paper'), [W,H], [960,540], [0.84,0.94,0.98]);
        var audio, bars, fx, p, bands = 0, side = 0, points = 0;
        if (input) {
            audio = comp.layers.add(input);
            audio.startTime = 0;
            audio.enabled = false;
            audio.audioEnabled = true;
            var plane = app.project.items.addComp('Spectrum surface', W, H, 1, D, 25);
            bars = comp.layers.add(plane);
            bars.name = 'Live spectrum';
            fx = bars.property('ADBE Effect Parade').addProperty('ADBE AudSpect');
            // Locate the native controls before changing defaults. Layer and point
            // properties are typed; the frequency block starts at 20 / 2000 / 64.
            for (i = 1; i <= fx.numProperties; i++) {
                p = fx.property(i);
                if (p.propertyValueType === PropertyValueType.LAYER_INDEX) {
                    p.setValue(audio.index);
                } else if (p.propertyValueType === PropertyValueType.TwoD || p.propertyValueType === PropertyValueType.TwoD_SPATIAL) {
                    p.setValue(points++ === 0 ? [12,1022] : [1906,1022]);
                } else if (p.propertyValueType === PropertyValueType.COLOR) {
                    p.setValue([pink[0],pink[1],pink[2],1]);
                } else if (p.propertyValueType === PropertyValueType.OneD) {
                    if (p.value === 64 && i > 2 && fx.property(i-1).value === 2000) bands = i;
                    if (bands && i > bands + 5 && p.value === 3) side = i;
                }
            }
            if (!bands || !side || points !== 2) throw new Error('Unexpected Audio Spectrum control layout');
            fx.property(bands).setValue(37);
            fx.property(bands+1).setValue(31980);
            fx.property(bands+2).setValue(90);
            fx.property(bands+4).setValue(36.4);
            fx.property(bands+5).setValue(0);
            fx.property(side).setValue(1);
        } else {
            bars = shape('Silent - keyed columns');
            var r, k, x, h, t;
            for (i = 0; i < 37; i++) {
                x = 12 + 1894*i/36;
                r = rect(bars, [36.4,100], [x,972], pink);
                for (k = 0; k <= 20; k++) {
                    t = k/4;
                    h = 245 + 720*Math.sin(Math.PI*t/5) + 170*Math.sin(i*1.71 + k*1.32);
                    r.property('ADBE Vector Rect Size').setValueAtTime(t, [36.4,h]);
                    r.property('ADBE Vector Rect Position').setValueAtTime(t, [x,1022-h/2]);
                }
            }
        }
        var title = comp.layers.addText('PULSE');
        var src = title.property('ADBE Text Properties').property('ADBE Text Document');
        var doc = src.value;
        doc.resetCharStyle();
        doc.fontSize = 360;
        doc.fauxBold = true;
        doc.applyFill = true;
        doc.applyStroke = false;
        src.setValue(doc);
        var box = title.sourceRectAtTime(0,false), tr = title.property('ADBE Transform Group');
        tr.property('ADBE Anchor Point').setValue([box.left+box.width/2,box.top+box.height/2]);
        tr.property('ADBE Position').setValue([960,590]);
        tr.property('ADBE Scale').setValue([176000/box.width,76000/box.height]);
        // Slice after rasterizing the text at comp scale, keeping a 53 px pitch.
        comp.layers.precompose([title.index], 'PULSE - edit text', true);
        var matte = comp.layer(1);
        fx = matte.property('ADBE Effect Parade').addProperty('ADBE Venetian Blinds');
        fx.property(1).setValue(22);
        fx.property(2).setValue(90);
        fx.property(3).setValue(53);
        fx.property(4).setValue(0);
        if (bars.setTrackMatte) bars.setTrackMatte(matte, TrackMatteType.ALPHA);
        else bars.trackMatteType = TrackMatteType.ALPHA;
        matte.enabled = false;
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
