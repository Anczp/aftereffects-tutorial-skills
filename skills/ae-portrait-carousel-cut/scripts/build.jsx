(function(){
    app.beginUndoGroup('Portrait Carousel - Signal Pilots');
    try {
        var fps = 25, duration = 4.8, r = 344;
        var comp = app.project.items.addComp('Signal Pilots - Carousel',960,540,1,duration,fps);
        var ink = [0.055,0.082,0.16], white = [1,0.97,0.86];
        var colors = [[1,0.32,0.19],[0.16,0.9,0.81],[1,0.73,0.13],[0.73,0.53,1]];
        var names = ['Ember','Tide','Dawn','Dusk'];
        var slots = [[0,0,-r],[r,0,0],[0,0,r],[-r,0,0]];
        function tr(layer,key){return layer.property('ADBE Transform Group').property(key);}
        function draw(layer,name,xy,color){
            var root = layer.property('ADBE Root Vectors Group');
            var index = root.addProperty('ADBE Vector Group').propertyIndex;
            var group = root.property(index);
            group.name = name;
            var items = group.property('ADBE Vectors Group');
            var path = new Shape(), pts = [], zeros = [], j;
            for(j=0;j<xy.length;j+=2){
                pts.push([xy[j],xy[j+1]]);
                zeros.push([0,0]);
            }
            path.vertices = pts;
            path.inTangents = zeros;
            path.outTangents = zeros;
            path.closed = true;
            var p = items.addProperty('ADBE Vector Shape - Group').propertyIndex;
            items.property(p).property('ADBE Vector Shape').setValue(path);
            var f = items.addProperty('ADBE Vector Graphic - Fill').propertyIndex;
            items.property(f).property('ADBE Vector Fill Color').setValue(color);
        }
        function pilot(i){
            var art = app.project.items.addComp('Pilot - '+names[i],212,260,1,duration,fps);
            var color = colors[i], bend = 12*i, k;
            function part(label,points,fill){
                var l = art.layers.addShape();
                l.name = label;
                tr(l,'ADBE Anchor Point').setValue([0,0]);
                tr(l,'ADBE Position').setValue([106,130]);
                draw(l,label,points,fill);
            }
            part('Streamers',[-15,-39,-58,-57+bend,-103,-41+bend,-79,-35+bend,-91,-17+bend,-52,-36+bend,-14,-20],color);
            part('Stride',[-29,17,27,17,56,55,44,91,27,87,35,61,5,43,-14,99,-39,113,-49,105,-35,89,-35,56],white);
            part('Flight suit',[-20,-54,18,-54,44,-36,70,3,59,15,32,-6,41,41,0,28,-51,55,-31,-8,-63,13,-74,3,-47,-37],color);
            part('Fold',[-23,-24,-10,0,20,-7,32,26,1,17,-36,37],ink);
            part('Collar',[-36,-52,24,-57,38,-42,-12,-19],white);
            part('Helmet',[-27,-79,-12,-101,16,-101,33,-84,28,-58,9,-46,-17,-51],color);
            part('Visor',[-16,-83,37,-83,27,-66,-8,-63],ink);
            part('Glint',[7,-79,23,-79,17,-73,1,-73],white);
            for(k=0;k<=i;k++){
                var x = 49+11*k;
                part('Signal '+(k+1),[x,-105,x+4,-112,x+8,-105,x+4,-98],white);
            }
            return art;
        }
        comp.layers.addSolid([0.018,0.03,0.077],'Midnight',960,540,1,duration);
        var figures = [], i;
        for(i=3;i>=0;i--){
            figures[i] = comp.layers.add(pilot(i));
            figures[i].threeDLayer = true;
        }
        var hub = comp.layers.addNull(duration);
        hub.name = 'Hub - Y Rotation';
        hub.threeDLayer = true;
        tr(hub,'ADBE Anchor Point').setValue([0,0,0]);
        tr(hub,'ADBE Position').setValue([480,250,0]);
        var cam = comp.layers.addCamera('High view - 35 mm',[480,270]);
        cam.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        tr(cam,'ADBE Position').setValue([480,-125,-1050]);
        tr(cam,'ADBE Anchor Point').setValue([480,278,0]);
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(960*35/36);
        cam.property('ADBE Camera Options Group').property('ADBE Camera Depth of Field').setValue(0);
        for(i=0;i<4;i++){
            var card = figures[i];
            card.parent = hub;
            tr(card,'ADBE Anchor Point').setValue([106,130,0]);
            tr(card,'ADBE Position').setValue(slots[i]);
            card.autoOrient = AutoOrientType.CAMERA_OR_POINT_OF_INTEREST;
        }
        var spin = tr(hub,'ADBE Rotate Y');
        spin.setValueAtTime(10/fps,0);
        spin.setValueAtTime(110/fps,270);
        for(i=1;i<=2;i++){
            spin.setInterpolationTypeAtKey(i,KeyframeInterpolationType.LINEAR,KeyframeInterpolationType.LINEAR);
        }
        return comp;
    } finally {
        app.endUndoGroup();
    }
}());
