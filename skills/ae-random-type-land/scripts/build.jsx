(function(){
    app.beginUndoGroup('Random Type Land');
    try {
        var w = 960, h = 540, fps = 25, duration = 5;
        var comp = app.project.items.addComp('Random Type Land', w, h, 1, duration, fps);
        var ink = app.project.items.addComp('Type Land - moving ink', w, h, 1, duration, fps);

        function linearPair(prop, t, a, b) {
            prop.setValueAtTime(0, a);
            prop.setValueAtTime(t, b);
            var mode = KeyframeInterpolationType.LINEAR;
            prop.setInterpolationTypeAtKey(1, mode, mode);
            prop.setInterpolationTypeAtKey(2, mode, mode);
        }

        // Drift a magnified noise field over a light floor for readable strokes.
        ink.layers.addSolid([0.72, 0.94, 1], 'Ice', w, h, 1, duration);
        var fog = ink.layers.addSolid([0.5, 0.5, 0.5], 'Clouds', w, h, 1, duration);
        fog.property('ADBE Effect Parade').addProperty('ADBE Fractal Noise');
        var ft = fog.property('ADBE Transform Group');
        ft.property('ADBE Opacity').setValue(55);
        ft.property('ADBE Scale').setValue([185, 185]);
        linearPair(ft.property('ADBE Position'), duration - 1 / fps, [300, 240], [660, 300]);

        comp.layers.addSolid([0.025, 0.055, 0.10], 'Night', w, h, 1, duration);
        var fill = comp.layers.add(ink);
        var title = comp.layers.addText('SIGNAL DRIFT');
        title.name = 'Title - edit Source Text';
        var text = title.property('ADBE Text Properties');
        var src = text.property('ADBE Text Document');
        var doc = src.value;
        doc.resetCharStyle();
        doc.fontSize = 76;
        doc.tracking = 90;
        doc.applyFill = true;
        doc.fillColor = [1, 1, 1];
        doc.applyStroke = false;
        doc.justification = ParagraphJustification.CENTER_JUSTIFY;
        src.setValue(doc);
        var bounds = title.sourceRectAtTime(0, false);
        if (bounds.width > w * 0.84) {
            doc.fontSize = Math.floor(doc.fontSize * w * 0.84 / bounds.width);
            src.setValue(doc);
            bounds = title.sourceRectAtTime(0, false);
        }
        title.property('ADBE Transform Group').property('ADBE Position').setValue([
            w / 2 - bounds.left - bounds.width / 2, h / 2 - bounds.top - bounds.height / 2
        ]);

        // One animator: the same weight drives the three changes.
        var animators = text.property('ADBE Text Animators');
        animators.addProperty('ADBE Text Animator');
        var animator = animators.property(1);
        animator.name = 'Fall + decode';
        var props = animator.property('ADBE Text Animator Properties');
        props.addProperty('ADBE Text Position 3D');
        props.addProperty('ADBE Text Opacity');
        props.addProperty('ADBE Text Character Offset');
        var pos = props.property('ADBE Text Position 3D');
        pos.setValue(pos.value.length === 3 ? [0, -230, 0] : [0, -230]);
        props.property('ADBE Text Opacity').setValue(0);
        props.property('ADBE Text Character Offset').setValue(228);

        var selectors = animator.property('ADBE Text Selectors');
        selectors.addProperty('ADBE Text Selector');
        var range = selectors.property(1);
        var advanced = range.property('ADBE Text Range Advanced');
        advanced.property('ADBE Text Range Shape').setValue(2); // Ramp Up
        advanced.property('ADBE Text Randomize Order').setValue(1);
        range.property('ADBE Text Percent Start').setValue(0);
        range.property('ADBE Text Percent End').setValue(100);
        linearPair(range.property('ADBE Text Percent Offset'), 47 / fps, -100, 100);

        // Adjacent matte source for both legacy and selectable track mattes.
        if (typeof fill.setTrackMatte === 'function') {
            fill.setTrackMatte(title, TrackMatteType.ALPHA);
        } else {
            fill.trackMatteType = TrackMatteType.ALPHA;
        }
        title.enabled = false;
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
