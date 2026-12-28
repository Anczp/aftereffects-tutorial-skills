(function(){
    app.beginUndoGroup('Three studies in light');
    try {
        function add(layer, name) {
            var list = layer.property('ADBE Effect Parade');
            if (!list.canAddProperty(name)) throw new Error('Missing effect: ' + name);
            var fx = list.addProperty(name);
            if (!fx) throw new Error('Cannot add ' + name);
            return fx;
        }
        function prop(fx,id,menuLength) {
            var name = fx.matchName + '-' + id;
            var p = fx.property(name);
            if (!p || p.propertyValueType === PropertyValueType.CUSTOM_VALUE ||
                (menuLength && (!p.hasMax || p.maxValue !== menuLength))) {
                throw new Error('Check version and control: ' + name);
            }
            return p;
        }
        function color(r,g,b) {return [r/255,g/255,b/255,1];}
        function solid(c,name) {return c.layers.addSolid([1,1,1],name,960,540,1,5);}
        function shot(name,cut,end,lead) {
            var c = items.addComp(name,960,540,1,5,25);
            c.layers.addSolid([0.006,0.01,0.03],'Night',960,540,1,5);
            var cam = c.layers.addCamera('24 mm',[480,270]);
            cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(640);
            cam.property('ADBE Transform Group').property('ADBE Position').setValue([480,270,-640]);
            var edit = comp.layers.add(c);
            edit.startTime = cut-lead;
            edit.inPoint = cut;
            edit.outPoint = end;
            return c;
        }
        function glow(layer,threshold,radius,intensity,a,b) {
            var fx = add(layer,'ADBE Glo2');
            prop(fx,'0002').setValue(Math.round(255*threshold/100));
            prop(fx,'0003').setValue(radius);
            prop(fx,'0004').setValue(intensity);
            prop(fx,'0007').setValue(2);
            prop(fx,'0008').setValue(1);
            prop(fx,'0012').setValue(a);
            prop(fx,'0013').setValue(b);
        }
        function stream(c,name,rate,speed,seed,size,auxRate,inherit,texture,isBlue) {
            var layer = solid(c,name);
            var fx = add(layer,'tc Particular');
            prop(fx,'0146').setValue(rate);
            prop(fx,'0113',6).setValue(2);
            prop(fx,'0112').setValue(180);
            prop(fx,'0010').setValue(20);
            prop(fx,'0011').setValue(speed);
            prop(fx,'0230').setValue(seed);
            prop(fx,'0002').setValue(2.4);
            prop(fx,'0027').setValue(size);
            if (isBlue) {
                prop(fx,'0029').setValue(0);
                prop(fx,'0070').setValue(color(37,137,179));
            } else {
                // Current six-choice Particle Type has no Square. Feed a white tile.
                prop(fx,'0703',6).setValue(6);
                prop(fx,'0066').setValue(texture.index);
            }
            prop(fx,'0148',3).setValue(3); // Continuously
            prop(fx,'0149').setValue(auxRate);
            prop(fx,'0194').setValue(inherit);
            prop(fx,'0150').setValue(0.5);
            prop(fx,'0160').setValue(100);
            prop(fx,'0154').setValue(isBlue ? 1.6 : size);
            if (isBlue) {
                // Age-dependent taper is animated inside the Aux sprite.
                prop(fx,'0151',14).setValue(9);
                prop(fx,'0542').setValue(texture.index);
                prop(fx,'0543',11).setValue(2);
                prop(fx,'0190',3).setValue(2);
            } else {
                prop(fx,'0151',14).setValue(7); // Aux Square
            }
        }
        // Three staggered waves keep long trails visible between particle samples.
        function rays(c,blueShot) {
            var seed = blueShot ? 173 : 601;
            function random() {
                seed = (seed*16807)%2147483647;
                return seed/2147483647;
            }
            var count = blueShot ? 32 : 24;
            for (var n=0; n<3; n++) {
                var layer = c.layers.addShape();
                layer.name = (blueShot ? 'Needles | ' : 'Columns | ') + (n+1);
                layer.blendingMode = BlendingMode.ADD;
                var root = layer.property('ADBE Root Vectors Group');
                var tr = layer.property('ADBE Transform Group');
                tr.property('ADBE Anchor Point').setValue([0,0]);
                tr.property('ADBE Position').setValue([480,270]);
                for (var i=0; i<count; i++) {
                    var g = root.addProperty('ADBE Vector Group');
                    g.name = 'Ray ' + (i+1);
                    var v = g.property('ADBE Vectors Group');
                    var angle = (i+random())*360/count+n*31;
                    var reach = 140+random()*360;
                    var thick = (i%4 === 0);
                    var width = (thick ? (blueShot ? 4.2 : 7.5) : 1.8)*(0.65+random()*0.65);
                    var tint;
                    if (blueShot) {
                        var path = new Shape();
                        var tail = reach*(0.12+0.48*random());
                        var peak = reach*0.85;
                        path.vertices = [[tail,0],[peak,-width/2],[reach,0],[peak,width/2]];
                        path.inTangents = [[0,0],[0,0],[0,0],[0,0]];
                        path.outTangents = [[0,0],[0,0],[0,0],[0,0]];
                        path.closed = true;
                        v.addProperty('ADBE Vector Shape - Group').property('ADBE Vector Shape').setValue(path);
                        tint = thick ? color(131,236,255) : color(43,166,241);
                    } else {
                        // Increasing lengths and gaps project a broken column towards the lens.
                        var edge = 0.08;
                        for (var j=0; j<5; j++) {
                            var len = (0.042+j*0.044);
                            var rect = v.addProperty('ADBE Vector Shape - Rect');
                            rect.property('ADBE Vector Rect Size').setValue([len*reach,width*(0.42+0.16*j)]);
                            rect.property('ADBE Vector Rect Position').setValue([(edge+len/2)*reach,0]);
                            edge += len+0.028+j*0.018;
                        }
                        tint = thick ? color(255,214,123) : color(255,131,48);
                    }
                    var fill = v.addProperty('ADBE Vector Graphic - Fill');
                    fill.property('ADBE Vector Fill Color').setValue(tint);
                    fill.property('ADBE Vector Fill Opacity').setValue(thick ? 98 : 55+45*random());
                    g.property('ADBE Vector Transform Group').property('ADBE Vector Rotation').setValue(angle);
                }
                var zoom = tr.property('ADBE Scale');
                var alpha = tr.property('ADBE Opacity');
                // 42 frames per wave. Reset only while invisible, including pre-roll.
                for (var frame=-14*n; frame<125; frame+=42) {
                    var steps = [0,10,23,34,41];
                    var sizes = [7,28,73,140,234];
                    var levels = [0,78,100,95,0];
                    for (var k=0; k<steps.length; k++) {
                        var t = (frame+steps[k])/25;
                        if (t<0 || t>=c.duration) continue;
                        zoom.setValueAtTime(t,[sizes[k],sizes[k]]);
                        alpha.setValueAtTime(t,levels[k]);
                    }
                }
            }
        }
        var items = app.project.items;
        var comp = items.addComp('Light | Three shots',960,540,1,5,25);
        var blue = shot('01 | Blue flight',0,1.64,0.76);
        var blade = items.addComp('Blue | Taper by age',32,32,1,0.52,25);
        var dot = blade.layers.addSolid([37/255,137/255,179/255],'Thin - thick - thin',32,32,1,0.52);
        var scale = dot.property('ADBE Transform Group').property('ADBE Scale');
        scale.setValueAtTime(0,[5,5]);
        scale.setValueAtTime(0.16,[100,100]);
        scale.setValueAtTime(0.48,[4,4]);
        var taper = blue.layers.add(blade);
        taper.enabled = false;
        rays(blue,true);
        stream(blue,'Aux | Blade',48,500,100000,1.5,200,0,taper,true);
        var ice = solid(blue,'Ice | Glow');
        ice.adjustmentLayer = true;
        glow(ice,24,10,1.35,color(129,238,255),color(15,82,184));
        var shell = shot('02 | Hollow cloud',1.64,3.32,0);
        var nebula = solid(shell,'Form | Single shell');
        var form = add(nebula,'tc Form');
        prop(form,'0003',5).setValue(3);
        prop(form,'0004').setValue(316);
        prop(form,'0009').setValue(1);
        prop(form,'0007').setValue(320);
        prop(form,'0008').setValue(80);
        prop(form,'0013').setValueAtTime(0,0);
        prop(form,'0013').setValueAtTime(1.68,52);
        prop(form,'0164').setValue(69);
        prop(form,'0166').setValue(72);
        prop(form,'0180').setValue(15);
        prop(form,'0025').setValue(0);
        prop(form,'0033').setValue(1.3);
        prop(form,'0034').setValue(52);
        prop(form,'0246').setValue(100);
        prop(form,'0036').setValue(color(119,221,255));
        prop(form,'0037',4).setValue(2);
        glow(nebula,18.8,6,1,color(122,237,251),color(6,56,148));
        var matte = solid(shell,'Inverted alpha | Core');
        var mask = matte.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
        var circle = new Shape();
        circle.vertices = [[480,167],[583,270],[480,373],[377,270]];
        circle.inTangents = [[-57,0],[0,-57],[57,0],[0,57]];
        circle.outTangents = [[57,0],[0,57],[-57,0],[0,-57]];
        circle.closed = true;
        mask.property('ADBE Mask Shape').setValue(circle);
        mask.property('ADBE Mask Feather').setValue([21,21]);
        nebula.trackMatteType = TrackMatteType.ALPHA_INVERTED;
        matte.enabled = false;
        var gold = shot('03 | Ember pixels',3.32,5,1.24);
        var tile = gold.layers.addSolid([1,1,1],'Square sprite',32,32,1,5);
        tile.enabled = false;
        rays(gold,false);
        stream(gold,'Blocks',55,400,100000,2,6,67,tile,false);
        stream(gold,'Specks',20,410,100830,1.5,8,20,tile,false);
        stream(gold,'Core',20,150,101740,1,50,20,tile,false);
        var grade = solid(gold,'Amber | Red');
        grade.adjustmentLayer = true;
        glow(grade,54.1,12,3.3,color(197,132,39),color(155,26,23));
        return comp;
    } finally {app.endUndoGroup();}
}());
