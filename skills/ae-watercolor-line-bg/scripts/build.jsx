(function () {
    app.beginUndoGroup('Watercolor | Vertical washes');
    try {
        var w = 1920, h = 1080, duration = 5, fps = 25;
        var comp = app.project.items.addComp('Watercolor | Vertical washes', w, h, 1, duration, fps);
        // Back to front. Width and height are noise scales; speed is Y pixels/second.
        var washes = [
            {name: '01 | Apricot', width: 310, height: 5210, x: 960, speed: 276, black: 156, hue: 80},
            {name: '02 | Mint', width: 205, height: 3444, x: 1240, speed: 400, black: 162, hue: 170},
            {name: '03 | Iris', width: 155, height: 2605, x: 680, speed: 550, black: 168, hue: 0}
        ];
        var softness = 36, border = 46, scatter = 12;
        var linear = KeyframeInterpolationType.LINEAR;
        var i, wash, layer, noise, offset, extract, color, hue, edges, grain, brush;

        comp.layers.addSolid([252 / 255, 252 / 255, 204 / 255], 'Paper | Hide for alpha', w, h, 1, duration);
        for (i = 0; i < washes.length; i++) {
            wash = washes[i];
            layer = comp.layers.addSolid([1, 1, 1], wash.name, w, h, 1, duration);
            // Finish each effect before adding the next one to the indexed group.
            noise = layer.property('ADBE Effect Parade').addProperty('ADBE Fractal Noise');
            noise.property('ADBE Fractal Noise-0004').setValue(268);
            noise.property('ADBE Fractal Noise-0005').setValue(-17);
            noise.property('ADBE Fractal Noise-0009').setValue(0);
            noise.property('ADBE Fractal Noise-0011').setValue(wash.width);
            noise.property('ADBE Fractal Noise-0012').setValue(wash.height);
            noise.property('ADBE Fractal Noise-0015').setValue(6);
            offset = noise.property('ADBE Fractal Noise-0013');
            offset.setValueAtTime(0, [wash.x, h / 2]);
            offset.setValueAtTime(duration, [wash.x, h / 2 + duration * wash.speed]);
            offset.setInterpolationTypeAtKey(1, linear, linear);
            offset.setInterpolationTypeAtKey(2, linear, linear);

            extract = layer.property('ADBE Effect Parade').addProperty('ADBE Extract');
            extract.property('ADBE Extract-0003').setValue(wash.black);
            extract.property('ADBE Extract-0005').setValue(softness);

            // Keep the factory rainbow and the alpha from Extract.
            color = layer.property('ADBE Effect Parade').addProperty('APC Colorama');
            color.property('APC Colorama-0018').setValue(0);
            hue = layer.property('ADBE Effect Parade').addProperty('ADBE HUE SATURATION');
            hue.property('ADBE HUE SATURATION-0004').setValue(wash.hue);
            hue.property('ADBE HUE SATURATION-0005').setValue(-25);
            hue.property('ADBE HUE SATURATION-0006').setValue(47);

            edges = layer.property('ADBE Effect Parade').addProperty('ADBE Roughen Edges');
            edges.property('ADBE Roughen Edges-0002').setValue(border);
            edges.property('ADBE Roughen Edges-0003').setValue(10);
            edges.property('ADBE Roughen Edges-0004').setValue(1);
            edges.property('ADBE Roughen Edges-0005').setValue(20);
            edges.property('ADBE Roughen Edges-0006').setValue(-100);
            edges.property('ADBE Roughen Edges-0008').setValue(2);

            grain = layer.property('ADBE Effect Parade').addProperty('ADBE Scatter');
            grain.property('ADBE Scatter-0001').setValue(scatter);
            grain.property('ADBE Scatter-0003').setValue(0);
            brush = layer.property('ADBE Effect Parade').addProperty('ADBE Brush Strokes');
            brush.property('ADBE Brush Strokes-0001').setValue(135);
            brush.property('ADBE Brush Strokes-0002').setValue(1.9);
            brush.property('ADBE Brush Strokes-0003').setValue(5);
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
