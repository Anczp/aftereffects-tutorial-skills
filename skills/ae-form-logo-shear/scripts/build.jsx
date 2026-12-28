(function () {
    app.beginUndoGroup('09 - Amber Ridge');
    try {
        var w = 960, h = 540, fps = 25, duration = 5;
        var project = app.project;
        if (!project) { throw new Error('A current project is required.'); }

        function solid(c, color, name) {
            return c.layers.addSolid(color, name, w, h, 1, duration);
        }
        function effect(layer, id) {
            var stack = layer.property('ADBE Effect Parade');
            if (!stack.canAddProperty(id)) { throw new Error('Effect unavailable: ' + id); }
            var i = stack.addProperty(id).propertyIndex;
            return layer.property('ADBE Effect Parade').property(i);
        }
        function ramp(p, first, a, last, b) {
            var linear = KeyframeInterpolationType.LINEAR;
            p.setValueAtTime(first / fps, a);
            p.setValueAtTime(last / fps, b);
            p.setInterpolationTypeAtKey(1, linear, linear);
            p.setInterpolationTypeAtKey(2, linear, linear);
        }

        // White folded ridge on an opaque black floor. The noise only cuts the ridge.
        var map = project.items.addComp('09 - Size Map', w, h, 1, duration, fps);
        solid(map, [0, 0, 0], 'Black floor');
        var ridge = solid(map, [1, 1, 1], 'Ridge - replace outline here');
        var path = new Shape();
        var points = [[55,252],[155,108],[282,184],[434,56],[575,174],
                      [739,95],[899,207],[869,353],[695,432],[528,367],
                      [376,485],[219,365],[92,386]];
        var tangents = [], k;
        for (k = 0; k < points.length; k++) { tangents.push([0, 0]); }
        path.vertices = points;
        path.inTangents = tangents;
        path.outTangents = tangents;
        path.closed = true;
        var maskId = ridge.property('ADBE Mask Parade').addProperty('ADBE Mask Atom').propertyIndex;
        var mask = ridge.property('ADBE Mask Parade').property(maskId);
        mask.property('ADBE Mask Shape').setValue(path);
        mask.property('ADBE Mask Feather').setValue([58.5, 58.5]);
        var matte = solid(map, [1, 1, 1], 'Luma - erode');
        var noise = effect(matte, 'ADBE Fractal Noise');
        ramp(noise.property('ADBE Fractal Noise-0004'), 61, 127, 99, 52);
        ramp(noise.property('ADBE Fractal Noise-0005'), 61, 102, 99, -85);
        if (ridge.setTrackMatte) {
            ridge.setTrackMatte(matte, TrackMatteType.LUMA);
        } else {
            ridge.trackMatteType = TrackMatteType.LUMA;
        }
        matte.enabled = false;

        var comp = project.items.addComp('09 - Amber Ridge', w, h, 1, duration, fps);
        solid(comp, [0.006, 0.009, 0.022], 'Night');
        var source = comp.layers.add(map);
        source.enabled = false;
        var dots = solid(comp, [0, 0, 0], 'Amber - Form');
        var form = effect(dots, 'tc Form');
        // Box grid, independent dimensions. Leave a visible gap between columns.
        form.property('tc Form-0003').setValue(1);
        form.property('tc Form-0489').setValue(2);
        form.property('tc Form-0004').setValue(745);
        form.property('tc Form-0005').setValue(250);
        form.property('tc Form-0007').setValue(70);
        form.property('tc Form-0008').setValue(662);
        form.property('tc Form-0009').setValue(1);
        form.property('tc Form-0024').setValue(1);
        form.property('tc Form-0025').setValue(0);
        form.property('tc Form-0033').setValue(2);
        form.property('tc Form-0034').setValue(8);
        form.property('tc Form-0035').setValue(100);
        form.property('tc Form-0246').setValue(100);
        form.property('tc Form-0036').setValue([1, 0.49, 0.055, 1]);
        form.property('tc Form-0037').setValue(2);
        // Size map: XY. Fractal field: independent axes, vertical displacement only.
        form.property('tc Form-0070').setValue(source.index);
        form.property('tc Form-0071').setValue(2);
        form.property('tc Form-0165').setValue(2);
        form.property('tc Form-0166').setValue(0);
        form.property('tc Form-0168').setValue(0);
        form.property('tc Form-0172').setValue(50);
        ramp(form.property('tc Form-0167'), 25, 131.5, 91, 267);
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
