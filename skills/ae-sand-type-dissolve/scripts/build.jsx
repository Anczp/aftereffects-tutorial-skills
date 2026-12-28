(function(){
    app.beginUndoGroup('Sand | Drift');
    try {
        var w=960, h=540, fps=25, duration=5, lag=4/fps;
        var white=[1,1,1];
        function scene(name){
            return app.project.items.addComp('Sand | '+name,w,h,1,duration,fps);
        }
        function solid(c,name,color){
            return c.layers.addSolid(color,name,w,h,1,duration);
        }
        function effect(layer,id){
            var group=layer.property('ADBE Effect Parade');
            if(!group.canAddProperty(id)) throw Error('Sand: missing '+id);
            return group.addProperty(id);
        }
        function field(f,s){
            var id=f.matchName+'-'+s, p=f.property(id);
            if(!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE) throw Error('Sand: unsupported '+id);
            return p;
        }
        function put(f,s,v){field(f,s).setValue(v);}
        function delayed(c,source,name){
            var l=c.layers.add(source);
            l.name=name;
            l.startTime=lag;
            l.inPoint=lag;
            l.outPoint=duration;
            return l;
        }
        var art=scene('01 Type'), title=art.layers.addText('DRIFT');
        var text=title.property('ADBE Text Properties').property('ADBE Text Document');
        var doc=text.value;
        doc.fontSize=168;
        doc.tracking=60;
        doc.applyFill=true;
        doc.fillColor=[1,0.87,0.62];
        doc.applyStroke=true;
        doc.strokeColor=doc.fillColor;
        doc.strokeWidth=5;
        text.setValue(doc);
        var rect=title.sourceRectAtTime(0,false);
        var fit=Math.min(600/rect.width,148/rect.height)*100;
        title.transform.anchorPoint.setValue([rect.left+rect.width/2,rect.top+rect.height/2]);
        title.transform.position.setValue([432,288]);
        title.transform.scale.setValue([fit,fit]);

        // Fixed noise topology. Ramp only brightness for a monotonic cut.
        var cut=scene('02 Erode'), letters=cut.layers.add(art);
        var map=solid(cut,'White removes ink',white);
        var noise=effect(map,'ADBE Fractal Noise');
        put(noise,'0010',48);
        put(noise,'0015',2.3);
        put(noise,'0004',130);
        field(noise,'0005').setValuesAtTimes([0.56,1,2,3,3.32],[-140,-46,0,46,140]);
        put(effect(map,'ADBE Threshold2'),'0001',0.5);
        letters.trackMatteType=TrackMatteType.LUMA_INVERTED;
        map.enabled=false;

        // B(t) = A(t-lag) * (1-A(t)). Keep the emitter transparent.
        var band=scene('03 Birth band');
        var old=delayed(band,cut,'Earlier ink | +4f');
        var now=band.layers.add(cut);
        now.name='Current ink | subtract';
        old.trackMatteType=TrackMatteType.ALPHA_INVERTED;
        now.enabled=false;

        var comp=scene('04 Drift');
        solid(comp,'Night',[0.027,0.047,0.083]);
        var lead=comp.layers.add(art);
        lead.name='Hold | first 4f';
        lead.outPoint=lag;
        delayed(comp,cut,'Visible ink | +4f');
        var src=comp.layers.add(band);
        src.threeDLayer=true;
        src.collapseTransformation=false;
        src.enabled=false;
        var dust=solid(comp,'Sand | Layer emitter',white);
        var p=effect(dust,'tc Particular');
        if(field(p,'0782').maxValue!==7) throw Error('Sand: check Layer emitter menu for this version');
        put(p,'0782',5);
        put(p,'0577',2);
        put(p,'0016',0);
        var link=field(p,'0115');
        if(link.propertyValueType!==PropertyValueType.LAYER_INDEX) throw Error('Sand: invalid layer field');
        link.setValue(src.index);
        // Some releases insert a LayerEmit helper above the particle solid.
        if(field(p,'0115').value!==src.index) throw Error('Sand: birth band link not retained');
        put(p,'0011',0);
        put(p,'0013',0);
        put(p,'0002',2.04);
        put(p,'0065',18);
        put(p,'0027',2.2);
        put(p,'0074',49);
        put(p,'0029',32);
        put(p,'0075',65);
        put(p,'0017',0);
        put(p,'0749',105);
        put(p,'0750',-48);
        put(p,'0711',115);
        put(p,'0713',80);
        put(p,'0715',6);
        field(p,'0146').setValuesAtTimes([0,0.72,1.08,2.88,3.48],[0,0,95000,95000,0]);
        // End fade for the whole cloud, not the custom per-particle curve.
        dust.transform.opacity.setValuesAtTimes([3.32,4.12,4.88],[100,65,0]);
        return comp;
    } finally {app.endUndoGroup();}
}());
