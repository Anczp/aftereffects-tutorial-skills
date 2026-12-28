(function () {
    app.beginUndoGroup('Cut paper - Pinwheel');
    try {
        var W = 1280, H = 720, fps = 25, duration = 5;
        var choke = -41.30, border = 62, scale = 171, holdFrames = 5;
        function scene(name) {
            return app.project.items.addComp('Card / ' + name, W, H, 1, duration, fps);
        }
        function effect(layer, id) {
            var i = layer.property('ADBE Effect Parade').addProperty(id).propertyIndex;
            return layer.property('ADBE Effect Parade').property(i);
        }
        function motif(target, name, x, y, angle, color, box, vertices) {
            var layer = target.layers.addShape();
            layer.name = name;
            var tr = layer.property('ADBE Transform Group');
            tr.property('ADBE Anchor Point').setValue([0,0]);
            tr.property('ADBE Position').setValue([x,y]);
            tr.property('ADBE Rotate Z').setValue(angle);
            var root = layer.property('ADBE Root Vectors Group');
            if (box) {
                root.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue(box);
            } else {
                var path = new Shape(), tangents = [], n;
                for (n = 0; n < vertices.length; n++) { tangents.push([0,0]); }
                path.vertices = vertices;
                path.inTangents = tangents;
                path.outTangents = tangents;
                path.closed = true;
                root.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(path);
            }
            layer.property('ADBE Root Vectors Group').addProperty('ADBE Vector Graphic - Fill')
                .property('ADBE Vector Fill Color').setValue(color);
        }
        function sparkle(target, x, y, size, angle, color) {
            var a = size, b = size * 0.21;
            motif(target, 'Flare', x, y, angle, color, null,
                [[0,-a],[b,-b],[a,0],[b,b],[0,a],[-b,b],[-a,0],[-b,-b]]);
        }
        var art = scene('01 Petals'), matte = scene('02 White matte'), stack = scene('03 Sticker');
        var navy = [0.10,0.065,0.26], coral = [1,0.26,0.34], pink = [1,0.57,0.71];
        var lemon = [1,0.83,0.13], cream = [1,0.98,0.83], mint = [0.24,0.98,0.80];
        var i, theta, angle, x, y;
        // A transparent canvas leaves room for expansion. Each new shape sits above its base.
        for (i = 0; i < 8; i++) {
            angle = 45 * i + 12;
            theta = angle * Math.PI / 180;
            x = 640 + 146 * Math.sin(theta);
            y = 360 - 146 * Math.cos(theta);
            motif(art, 'Petal rim', x, y, angle + 18, navy, [128,206]);
            motif(art, 'Petal', x, y, angle + 18, i % 2 ? pink : coral, [108,186]);
            motif(art, 'Inlay', x + 48 * Math.sin(theta), y - 48 * Math.cos(theta), angle + 18, cream, [18,47]);
        }
        motif(art, 'Hub', 640,360,0, navy, [238,238]);
        motif(art, 'Hub inset', 640,360,0, lemon, [211,211]);
        sparkle(art,640,360,97,12,navy);
        sparkle(art,640,360,50,12,mint);
        sparkle(art,388,232,58,8,navy);
        sparkle(art,388,232,33,8,mint);
        sparkle(art,892,488,58,8,navy);
        sparkle(art,892,488,33,8,mint);

        var silhouette = matte.layers.add(art);
        var choker = effect(silhouette, 'ADBE Simple Choker');
        choker.property(1).setValue(2);
        choker.property(2).setValue(choke);
        var key = effect(silhouette, 'ADBE Extract');
        key.property(2).setValue(1);
        key.property(3).setValue(100);
        key.property(4).setValue(255);
        var card = stack.layers.add(matte);
        var rough = effect(card, 'ADBE Roughen Edges');
        rough.property(1).setValue(3); // Cut
        rough.property(3).setValue(border);
        rough.property(4).setValue(10);
        rough.property(5).setValue(1);
        rough.property(6).setValue(scale);
        rough.property(9).setValue(2);
        var seed = rough.property('ADBE Roughen Edges-0014');
        seed.expression = 'Math.floor(Math.round(time / thisComp.frameDuration) / ' + holdFrames + ');';
        var first = seed.valueAtTime(0, false);
        var next = seed.valueAtTime(holdFrames / fps, false);
        if (!seed.expressionEnabled || seed.expressionError || first !== 0 || next !== 1) {
            throw new Error('Random Seed: ' + first + ' -> ' + next + ' ' + seed.expressionError);
        }
        stack.layers.add(art);

        var comp = scene('Pinwheel');
        comp.layers.addSolid([0.16,0.26,0.72], 'Cobalt paper', W, H, 1, duration);
        var accent = [0.23,0.35,0.84];
        for (i = -2; i < 10; i++) {
            motif(comp, 'Bias stripe', i * 165,0,0,accent,null,[[0,0],[41,0],[-247,H],[-288,H]]);
        }
        sparkle(comp,214,422,44,10,lemon);
        sparkle(comp,1066,298,44,10,lemon);
        sparkle(comp,245,487,16,10,cream);
        sparkle(comp,1035,233,16,10,cream);
        var shadow = comp.layers.add(stack);
        effect(shadow, 'ADBE Fill').property(3).setValue([0.07,0.06,0.24,1]);
        shadow.property('ADBE Transform Group').property('ADBE Position').setValue([653,376]);
        var sticker = comp.layers.add(stack);
        shadow.parent = sticker;
        var transform = sticker.property('ADBE Transform Group');
        var beats = [[0,68,-22],[5,106,6],[9,98,-2],[12,100,0],[36,100,0],[40,92,-8],
                     [44,105,20],[49,100,15],[76,100,15],[81,94,22],[86,105,-12],[91,100,-8],
                     [111,100,-8],[117,104,3],[122,100,0]];
        for (i = 0; i < beats.length; i++) {
            var beat = beats[i];
            transform.property('ADBE Scale').setValueAtTime(beat[0] / fps, [beat[1],beat[1]]);
            transform.property('ADBE Rotate Z').setValueAtTime(beat[0] / fps, beat[2]);
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
