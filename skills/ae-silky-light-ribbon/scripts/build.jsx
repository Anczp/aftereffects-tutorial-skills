(function(){
    app.beginUndoGroup('Ice filaments');
    try {
        function add(layer, name) {
            var list = layer.property('ADBE Effect Parade');
            if (!list.canAddProperty(name)) throw new Error('Missing effect: ' + name);
            var result = list.addProperty(name);
            if (!result) throw new Error('Cannot add ' + name);
            return result;
        }
        function get(effect, id, menuLength) {
            var key = effect.matchName + '-' + id;
            var p = effect.property(key);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE ||
                (menuLength && (!p.hasMax || p.maxValue !== menuLength))) {
                throw new Error('Check version of ' + key);
            }
            return p;
        }
        function sweep(layer, seed, degrees) {
            var fx = add(layer,'tc Particular');
            get(fx,'0782',7).setValue(2); // Box
            get(fx,'0577',2).setValue(2); // Independent XYZ
            get(fx,'0014').setValue(934);
            get(fx,'0015').setValue(405);
            get(fx,'0016').setValue(5);
            get(fx,'0011').setValue(0);
            get(fx,'0230').setValue(seed);
            get(fx,'0146').setValueAtTime(0,14);
            get(fx,'0146').setValueAtTime(2.76,6);
            get(fx,'0002').setValue(3);
            get(fx,'0703',6).setValue(6); // Sprite
            get(fx,'0066').setValue(source.index);
            get(fx,'0067',11).setValue(2); // Start at birth, play once
            get(fx,'0027').setValue(126);
            get(fx,'0074').setValue(72);
            get(fx,'0136').setValue(degrees);
            if (get(fx,'0066').value !== source.index || get(fx,'0067').value !== 2) {
                throw new Error('Check Sprite source and Time Sampling');
            }
            layer.blendingMode = BlendingMode.ADD;
        }
        var items = app.project.items;
        var comp = items.addComp('Ice | Crossing beams',960,540,1,5,25);
        var strip = items.addComp('Ice | One filament',44,476,1,5,25);
        var core = strip.layers.addSolid([1,1,1],'Needle | bottom to top',44,476,1,5);
        var mask = core.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
        var line = new Shape();
        line.vertices = [[22,476],[22,0]];
        line.inTangents = [[0,0],[0,0]];
        line.outTangents = [[0,0],[0,0]];
        line.closed = false;
        mask.property('ADBE Mask Shape').setValue(line);
        mask.maskMode = MaskMode.NONE;
        var stroke = add(core,'tc 3DStrokePath');
        get(stroke,'0002').setValue(1);
        get(stroke,'0004').setValue(7.3);
        get(stroke,'0066').setValue(1);
        get(stroke,'0075').setValueAtTime(0,-99);
        get(stroke,'0075').setValueAtTime(2.08,2);
        get(stroke,'0075').setValueAtTime(2.96,100);
        var noise = add(core,'ADBE Fractal Noise');
        get(noise,'0004').setValue(564);
        get(noise,'0005').setValue(-6);
        get(noise,'0009').setValue(0);
        get(noise,'0011').setValue(3);
        get(noise,'0012').setValue(710);
        get(noise,'0023').setValueAtTime(0,0);
        get(noise,'0023').setValueAtTime(2.76,554);
        comp.layers.addSolid([0.003,0.009,0.036],'Ink',960,540,1,5);
        var source = comp.layers.add(strip);
        source.enabled = false;
        source.collapseTransformation = false;
        var up = comp.layers.addSolid([1,1,1],'Up | seed 100000',960,540,1,5);
        var down = comp.layers.addSolid([1,1,1],'Down | seed 101050',960,540,1,5);
        var finish = comp.layers.addSolid([1,1,1],'Streaks and ice bloom',960,540,1,5);
        finish.adjustmentLayer = true;
        sweep(up,100000,0);
        sweep(down,101050,180);
        var star = add(finish,'tc Starglow');
        get(star,'0010').setValue(32);
        get(star,'0021').setValue(0.8);
        // Limit side rays; use a native colour map instead of a preset command.
        for (var i=14; i<=19; i++) get(star,'00'+i).setValue(0.14);
        var tint = add(finish,'ADBE Tint');
        get(tint,'0002').setValue([0.52,0.81,1,1]);
        var glow = add(finish,'PEDG2');
        get(glow,'0017').setValue(250);
        get(glow,'0018').setValue(0.87);
        get(glow,'0043',4).setValue(3); // Off | separator | Monocolor | Duocolor
        get(glow,'0042').setValue([10/255,48/255,143/255,1]);
        return comp;
    } finally {app.endUndoGroup();}
}());
