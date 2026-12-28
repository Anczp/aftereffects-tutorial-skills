(function(){
    app.beginUndoGroup('Amber field - Form surge');
    try {
        var w = 960, h = 540, dur = 5, fps = 25;
        var end = 124 / fps, burst = 17 / fps;
        var items = app.project.items;
        var comp = items.addComp('Amber field - surge', w, h, 1, dur, fps);
        var tile = items.addComp('Amber field - shard', 200, 200, 1, dur, fps);

        function solid(target, name, color) {
            return target.layers.addSolid(color, name, target.width, target.height, 1, dur);
        }
        function polygon(layer, points) {
            var mask = layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            var path = new Shape();
            path.vertices = points;
            path.closed = true;
            mask.property('ADBE Mask Shape').setValue(path);
            return mask;
        }
        function effect(layer, name) {
            var fx = layer.property('ADBE Effect Parade');
            if (!fx.canAddProperty(name)) { throw new Error('Missing effect: ' + name); }
            return fx.addProperty(name);
        }
        function keys(prop, pairs) {
            for (var i = 0; i < pairs.length; i++) {
                prop.setValueAtTime(pairs[i][0], pairs[i][1]);
            }
        }
        function opacity(layer, pairs) {
            keys(layer.property('ADBE Transform Group').property('ADBE Opacity'), pairs);
        }
        function glow(layer, radius, strength) {
            var g = effect(layer, 'ADBE Glo2');
            g.property('ADBE Glo2-0002').setValue(18);
            g.property('ADBE Glo2-0003').setValue(radius);
            g.property('ADBE Glo2-0004').setValue(strength);
        }
        function form(layer, base, x, y, z, rows, depth) {
            var f = effect(layer, 'tc Form');
            f.property('tc Form-0003').setValue(base);
            f.property('tc Form-0489').setValue(2);
            f.property('tc Form-0004').setValue(x);
            f.property('tc Form-0005').setValue(y);
            f.property('tc Form-0006').setValue(z);
            f.property('tc Form-0008').setValue(rows);
            f.property('tc Form-0009').setValue(depth);
            return f;
        }

        polygon(solid(tile, 'Amber sliver', [1, 0.79, 0.34]), [[80, 8], [191, 178], [14, 159]]);
        var source = comp.layers.add(tile);
        source.enabled = false;
        solid(comp, 'Midnight', [0.024, 0.012, 0.037]);
        var core = solid(comp, 'Core - feathered slit', [1, 0.48, 0.07]);
        var wires = solid(comp, 'Filaments - spherical field', [1, 1, 1]);
        var sparks = solid(comp, 'Shards - rising span', [1, 1, 1]);
        core.blendingMode = wires.blendingMode = sparks.blendingMode = BlendingMode.ADD;

        polygon(core, [[438, -50], [522, -50], [522, 590], [438, 590]])
            .property('ADBE Mask Feather').setValue([45, 0]);
        glow(core, 100, 0.72);
        opacity(core, [[0, 9], [burst, 87], [1.32, 51], [2.6, 68], [4.52, 13], [end, 8]]);

        // Box - Strings. X is the long axis before the world rotation.
        var lines = form(wires, 2, 720, 236, 105, 10, 3);
        lines.property('tc Form-0016').setValue(22);
        lines.property('tc Form-0017').setValue(11);
        lines.property('tc Form-0025').setValue(0);
        lines.property('tc Form-0033').setValue(1.35);
        lines.property('tc Form-0036').setValue([1, 0.62, 0.19, 1]);
        lines.property('tc Form-0159').setValue(41);
        lines.property('tc Form-0212').setValue(90);
        lines.property('tc Form-0191').setValue(100);
        lines.property('tc Form-0192').setValue(0);
        keys(lines.property('tc Form-0190'), [[0, 68], [burst, 245], [1.4, 213], [2.6, 239], [4.52, 92], [end, 68]]);
        keys(lines.property('tc Form-0187'), [[0, 0], [burst, 68], [1.4, 52], [2.6, 61], [4.52, 6], [end, 0]]);
        // Keep the custom spatial spline untouched. Use a smaller linked displacement.
        lines.property('tc Form-0172').setValue(50);
        keys(lines.property('tc Form-0166'), [[0, 0], [burst, 16], [1.4, 9], [2.6, 14], [4.52, 2], [end, 0]]);
        glow(wires, 13, 1.25);

        // Box - Grid. Set the texture index after adding all layers.
        var dust = form(sparks, 1, 0, 0, 0, 17, 3);
        dust.property('tc Form-0007').setValue(8);
        dust.property('tc Form-0024').setValue(9);
        dust.property('tc Form-0027').setValue(source.index);
        dust.property('tc Form-0296').setValue(100);
        dust.property('tc Form-0306').setValue(1);
        dust.property('tc Form-0033').setValue(5.5);
        dust.property('tc Form-0034').setValue(38);
        dust.property('tc Form-0246').setValue(92);
        keys(dust.property('tc Form-0005'), [[0, 0], [burst, 925], [2.6, 1100], [end, 1380]]);
        keys(dust.property('tc Form-0159'), [[0, 0], [burst, 244], [2.6, 352], [end, 460]]);
        glow(sparks, 10, 1.45);
        opacity(sparks, [[0, 0], [0.16, 36], [burst, 100], [2.6, 62], [4.52, 5], [end, 0]]);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
