(function(){
    app.beginUndoGroup('Paper Drift - flying type');
    try {
        var fps = 25, seconds = 5, items = app.project.items;
        var page = items.addComp('31 - Printed sheet', 1120, 800, 1, seconds, fps);
        var comp = items.addComp('31 - Paper Drift', 960, 540, 1, seconds, fps);
        var ink = [0.055, 0.14, 0.22], red = [0.91, 0.27, 0.14];
        var cream = [0.99, 0.969, 0.902];

        function tr(layer) {
            return layer.property('ADBE Transform Group');
        }
        function sheetPlane(layer, z, cast) {
            layer.threeDLayer = true;
            var t = tr(layer);
            t.property('ADBE Position').setValue([480, 270, z]);
            t.property('ADBE Rotate X').setValue(-48);
            t.property('ADBE Rotate Z').setValue(-12);
            var mat = layer.property('ADBE Material Options Group');
            mat.property('ADBE Accepts Lights').setValue(0);
            mat.property('ADBE Accepts Shadows').setValue(cast ? 0 : 1);
            mat.property('ADBE Casts Shadows').setValue(cast ? 1 : 0);
        }

        // Draw the entire print, including the grid, on a single shadow receiver.
        page.layers.addSolid(cream, 'Stock', 1120, 800, 1, seconds);
        var printLayer = page.layers.addShape();
        printLayer.name = 'Rules / sun / margins';
        tr(printLayer).property('ADBE Anchor Point').setValue([0, 0]);
        tr(printLayer).property('ADBE Position').setValue([0, 0]);
        function mark(name, x, y, w, h, color, alpha, copies, step, circle) {
            var group = printLayer.property('ADBE Root Vectors Group').addProperty('ADBE Vector Group');
            group.name = name;
            var v = group.property('ADBE Vectors Group');
            var path = v.addProperty(circle ? 'ADBE Vector Shape - Ellipse' : 'ADBE Vector Shape - Rect');
            path.property(circle ? 'ADBE Vector Ellipse Size' : 'ADBE Vector Rect Size').setValue([w, h]);
            var fill = v.addProperty('ADBE Vector Graphic - Fill');
            fill.property('ADBE Vector Fill Color').setValue(color);
            fill.property('ADBE Vector Fill Opacity').setValue(alpha);
            if (copies > 1) {
                var repeat = v.addProperty('ADBE Vector Filter - Repeater');
                repeat.property('ADBE Vector Repeater Copies').setValue(copies);
                repeat.property('ADBE Vector Repeater Transform').property('ADBE Vector Repeater Position').setValue(step);
            }
            group.property('ADBE Vector Transform Group').property('ADBE Vector Position').setValue([x, y]);
        }
        mark('Grid X', 0, 400, 0.8, 800, ink, 10, 71, [16, 0]);
        mark('Grid Y', 560, 0, 1120, 0.8, ink, 10, 51, [0, 16]);
        mark('Sun', 225, 145, 108, 108, red, 100, 1, null, true);
        mark('Horizon', 645, 192, 690, 6, ink, 100, 1);
        mark('Index', 883, 136, 17, 54, ink, 100, 5, [24, 0]);
        mark('Spine', 127, 400, 3, 800, red, 88, 1);
        mark('Foot', 561, 610, 855, 5, ink, 100, 1);
        mark('Bars', 199, 648, 44, 22, red, 100, 3, [51, 0]);

        comp.layers.addSolid([0.055, 0.19, 0.205], 'Desk', 960, 540, 1, seconds);
        var paper = comp.layers.add(page);
        sheetPlane(paper, 0, false);
        var type = comp.layers.addText('PAPER\rDRIFT');
        type.name = 'Ink - edit both lines here';
        var text = type.property('ADBE Text Properties');
        var source = text.property('ADBE Text Document');
        var doc = source.value;
        doc.resetCharStyle();
        doc.font = 'Arial-BoldMT';
        doc.fontSize = 136;
        doc.tracking = 65;
        doc.autoLeading = false;
        doc.leading = 157;
        doc.justification = ParagraphJustification.LEFT_JUSTIFY;
        doc.applyStroke = false;
        doc.applyFill = true;
        doc.fillColor = ink;
        source.setValue(doc);
        sheetPlane(type, -2, true);
        type.threeDPerChar = true;
        var box = type.sourceRectAtTime(0, false);
        tr(type).property('ADBE Anchor Point').setValue([box.left + box.width / 2, box.top + box.height / 2, 0]);

        // A single selector controls lift and all three local rotations.
        var anim = type.property('ADBE Text Properties').property('ADBE Text Animators').addProperty('ADBE Text Animator');
        anim.name = 'Lift and turn';
        var props = anim.property('ADBE Text Animator Properties');
        props.addProperty('ADBE Text Position 3D').setValue([0, 0, -540]);
        props.addProperty('ADBE Text Rotation X').setValue(21);
        props.addProperty('ADBE Text Rotation Y').setValue(152);
        props.addProperty('ADBE Text Rotation').setValue(88);
        var sel = anim.property('ADBE Text Selectors').addProperty('ADBE Text Selector');
        sel.property('ADBE Text Percent Start').setValue(0);
        sel.property('ADBE Text Percent End').setValue(100);
        var adv = sel.property('ADBE Text Range Advanced');
        adv.property('ADBE Text Range Shape').setValue(3); // Ramp Down
        adv.property('ADBE Text Levels Min Ease').setValue(100);
        adv.property('ADBE Text Randomize Order').setValue(1);
        var offset = sel.property('ADBE Text Percent Offset');
        offset.setValueAtTime(0, -100);
        offset.setValueAtTime(103 / fps, 100);
        offset.setInterpolationTypeAtKey(1, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);
        offset.setInterpolationTypeAtKey(2, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);

        var lamp = comp.layers.addLight('Raking light', [480, 270]);
        lamp.lightType = LightType.PARALLEL;
        tr(lamp).property('ADBE Position').setValue([1090, -710, -735]);
        tr(lamp).property('ADBE Anchor Point').setValue([480, 270, 0]);
        var light = lamp.property('ADBE Light Options Group');
        light.property('ADBE Light Intensity').setValue(100);
        light.property('ADBE Casts Shadows').setValue(1);
        light.property('ADBE Light Shadow Darkness').setValue(50);
        // A parallel light may hide Shadow Diffusion on some AE versions.
        // Keep its default and set shadow darkness, which is available.
        var cam = comp.layers.addCamera('Sheet camera', [480, 270]);
        tr(cam).property('ADBE Position').setValue([480, 270, -1350]);
        tr(cam).property('ADBE Anchor Point').setValue([480, 270, 0]);
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1350);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
