(function(){
    app.beginUndoGroup('Ashbloom | fire line');
    try {
        var W=960, H=540, D=5, fps=25, lag=2/fps, stop=3+lag;
        var white=[1,1,1];
        function scene(label){return app.project.items.addComp('Ashbloom | '+label,W,H,1,D,fps);}
        function solid(c,label,color){return c.layers.addSolid(color,label,W,H,1,D);}
        function effect(layer,id){
            var group=layer.property('ADBE Effect Parade');
            if(!group.canAddProperty(id)) throw Error('Ashbloom needs '+id);
            return group.addProperty(id);
        }
        function field(f,s){
            var key=f.matchName+'-'+s, p=f.property(key);
            if(!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE) throw Error('Unsupported '+key);
            return p;
        }
        function set(f,s,v){field(f,s).setValue(v);}
        function matte(layer,source,inverse){
            var mode=inverse?TrackMatteType.ALPHA_INVERTED:TrackMatteType.ALPHA;
            if(layer.setTrackMatte) layer.setTrackMatte(source,mode);
            else {
                if(source.index+1!==layer.index) throw Error('Matte adjacency lost');
                layer.trackMatteType=mode;
            }
            source.enabled=false;
        }
        function glow(layer,radius,power){
            var g=effect(layer,'ADBE Glo2');
            set(g,'0002',66);set(g,'0003',radius);set(g,'0004',power);
        }
        function noise(layer,scale,contrast,light){
            var f=effect(layer,'ADBE Fractal Noise');
            set(f,'0004',contrast);set(f,'0005',light);set(f,'0010',scale);
            return f;
        }
        var ink=scene('01 - edit title');
        var paper=solid(ink,'Pitted silver',white);
        noise(paper,8,152,79);
        var title=ink.layers.addText('ASHBLOOM');
        var text=title.property('ADBE Text Properties').property('ADBE Text Document'), doc=text.value;
        doc.resetCharStyle();doc.fontSize=145;doc.fauxBold=true;doc.applyFill=true;doc.fillColor=white;
        doc.applyStroke=false;doc.tracking=20;doc.justification=ParagraphJustification.CENTER_JUSTIFY;
        text.setValue(doc);
        var r=title.sourceRectAtTime(0,false), fit=Math.min(790/r.width,142/r.height);
        title.transform.anchorPoint.setValue([r.left+r.width/2,r.top+r.height/2]);
        title.transform.position.setValue([W/2,H/2]);title.transform.scale.setValue([100*fit,100*fit]);
        matte(paper,title,false);

        // One master animates both the visible ink and the two time samples.
        var reveal=scene('02 - reveal alpha');
        var cut=reveal.layers.add(ink);
        var film=effect(cut,'CC Burn Film'), burn=film.property('Burn');
        if(!burn || burn.propertyValueType!==PropertyValueType.OneD || !burn.canVaryOverTime)
            throw Error('CC Burn Film: Burn slider unavailable');
        burn.setValuesAtTimes([0,3],[100,0]);
        set(effect(cut,'ADBE Fill'),'0002',[1,1,1,1]);
        var rough=effect(cut,'ADBE Roughen Edges');
        set(rough,'0002',1);set(rough,'0003',10);set(rough,'0005',54);

        // A(t) * (1 - A(t - 2 frames)). No opaque background in this comp.
        var edge=scene('03 - birth band');
        var now=edge.layers.add(reveal), past=edge.layers.add(reveal);
        now.name='Current reveal';past.name='Previous reveal | two frames late';
        past.startTime=lag;past.inPoint=lag;past.outPoint=D;
        matte(now,past,true);
        now.outPoint=stop;

        var comp=scene('04 - fire line');
        var sky=solid(comp,'Midnight',[0,0,0]), ramp=effect(sky,'ADBE Ramp');
        set(ramp,'0002',[0.008,0.014,0.04,1]);set(ramp,'0004',[0.087,0.025,0.021,1]);
        var face=comp.layers.add(ink), mask=comp.layers.add(reveal);
        face.name='Silver face';mask.name='Reveal matte';matte(face,mask,false);
        var coal=solid(comp,'Hot seam',[1,0.22,0.018]);
        var grain=noise(coal,19,172,-23);
        set(grain,'0015',2.4);field(grain,'0023').setValuesAtTimes([0,4],[0,734]);
        var tint=effect(coal,'ADBE Tint');
        set(tint,'0001',[0.78,0.105,0.009,1]);set(tint,'0002',[1,0.72,0.19,1]);
        var seam=comp.layers.add(edge);seam.name='Seam matte | 2D';matte(coal,seam,false);
        var halo=comp.layers.add(edge);halo.name='Bloom outside the seam';
        set(effect(halo,'ADBE Fill'),'0002',[1,0.32,0.045,1]);
        glow(halo,19,1.35);halo.blendingMode=BlendingMode.ADD;halo.transform.opacity.setValue(46);

        // The emitter samples a separate unmodified 3D instance, not the matte layer.
        var src=comp.layers.add(edge);src.name='Birth band | 3D source';
        src.threeDLayer=true;src.collapseTransformation=false;src.enabled=false;
        var sparks=solid(comp,'Sparks | layer emission',white);
        sparks.blendingMode=BlendingMode.ADD;
        var p=effect(sparks,'tc Particular');
        if(field(p,'0782').maxValue!==7) throw Error('Expected the seven-option Particular emitter menu');
        set(p,'0782',5);set(p,'0577',2);set(p,'0016',0);
        set(p,'0113',2);set(p,'0010',25);set(p,'0011',185);set(p,'0012',48);set(p,'0013',0);
        set(p,'0017',-54);set(p,'0018',0.62);
        set(p,'0002',1.68);set(p,'0027',2.7);set(p,'0074',59);set(p,'0075',72);
        field(p,'0146').setValuesAtTimes([0,0.32,2.76,stop],[0,36000,36000,0]);
        set(effect(sparks,'ADBE Fill'),'0002',[1,0.51,0.12,1]);
        glow(sparks,9,1.45);
        sparks.transform.opacity.setValuesAtTimes([0,3.28,4.72],[94,94,0]);
        // Reacquire after adding effects. A LayerEmit helper can shift indices.
        function emitter(){return sparks.property('ADBE Effect Parade').property('tc Particular');}
        field(emitter(),'0115').setValue(src.index);
        if(field(emitter(),'0115').value!==src.index){
            sparks.enabled=false;
            sparks.name='INACTIVE | rebind Layer Emitter to Birth band';
            sparks.comment='Layer reference not retained. Set Layer to Birth band | 3D source and use Particle Birth Time, then enable this layer.';
        }
        return comp;
    } finally {app.endUndoGroup();}
}());
