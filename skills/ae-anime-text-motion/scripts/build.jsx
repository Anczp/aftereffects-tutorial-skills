(function(){
    app.beginUndoGroup('Ripple type - Form');
    try {
        var W=960,H=540, pitch=82, white=[1,1,1,1], row,col,i;
        function scene(name,w,h){return app.project.items.addComp(name,w,h,1,5,25);}
        function tr(layer,id){return layer.property('ADBE Transform Group').property('ADBE '+id);}
        function fx(layer,id){
            var effects=layer.property('ADBE Effect Parade');
            if(!effects.canAddProperty(id))throw new Error('Effect required: '+id);
            return effects.addProperty(id);
        }
        function control(f,id){
            var p=f.property(f.matchName+'-'+id);
            if(!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE)throw new Error('Check installed version of '+f.matchName+': '+id);
            return p;
        }
        function put(f,id,v){control(f,id).setValue(v);}
        function stroke(root,width){
            var s=root.addProperty('ADBE Vector Graphic - Stroke');
            s.property('ADBE Vector Stroke Color').setValue(white);
            s.property('ADBE Vector Stroke Width').setValue(width);
            return s;
        }
        function letter(c,ch,x,y,size,color){
            var l=c.layers.addText(ch), p=l.property('ADBE Text Properties').property('ADBE Text Document'), doc=p.value;
            doc.resetCharStyle(); doc.resetParagraphStyle(); doc.fontSize=size; doc.applyFill=true;
            doc.fillColor=color; doc.applyStroke=false; doc.justification=ParagraphJustification.CENTER_JUSTIFY; p.setValue(doc);
            var b=l.sourceRectAtTime(0,false);
            tr(l,'Anchor Point').setValue([b.left+b.width/2,b.top+b.height/2]); tr(l,'Position').setValue([x,y]);
            return l;
        }
        function clip(target,shape){
            if(target.setTrackMatte)target.setTrackMatte(shape,TrackMatteType.ALPHA);
            else target.trackMatteType=TrackMatteType.ALPHA;
            shape.enabled=false;
        }
        var comp=scene('Ripple type | TIDE',W,H);
        comp.layers.addSolid([0.012,0.027,0.065],'Ink',W,H,1,5);
        var grid=comp.layers.addSolid([0,0,0],'7 x 6 | Form',W,H,1,5);
        if(!grid.property('ADBE Effect Parade').canAddProperty('tc Form'))throw new Error('Ripple type requires Trapcode Form.');
        var tile=scene('Source | dashed cell',300,300), frame=tile.layers.addShape();
        tr(frame,'Position').setValue([150,150]);
        var root=frame.property('ADBE Root Vectors Group');
        root.addProperty('ADBE Vector Shape - Rect').property('ADBE Vector Rect Size').setValue([284,284]);
        var dashes=stroke(root,11).property('ADBE Vector Stroke Dashes');
        dashes.addProperty('ADBE Vector Stroke Dash 1').setValue(10);
        var trim=root.addProperty('ADBE Vector Filter - Trim');
        trim.property('ADBE Vector Trim End').setValuesAtTimes([0,0.92,1.12],[0,82.1,100]);
        var tex=comp.layers.add(tile); tex.enabled=false; tex.moveToEnd();
        tr(grid,'Opacity').setValuesAtTimes([0,0.76],[0,52]);
        var f=fx(grid,'tc Form');
        put(f,'0489',2); put(f,'0004',pitch*6); put(f,'0005',pitch*5);
        put(f,'0009',1); put(f,'0007',7); put(f,'0008',6);
        put(f,'0024',9); put(f,'0027',tex.index); put(f,'0033',76);
        control(f,'0159').setValuesAtTimes([3.76,4.68],[0,91]);

        // Hold the middle four cells for the title. Both exposures sample the same type.
        var field=scene('Letters | matrix',W,H);
        for(row=0;row<6;row++)for(col=0;col<7;col++){
            if(col===3 && row>0 && row<5)continue;
            letter(field,'RIPTIDE'.charAt((col+row)%7),480+(col-3)*pitch,270+(row-2.5)*pitch,32,[0.29,0.78,0.98]);
        }
        function wave(start,cy,filled){
            var l=comp.layers.addShape(); l.name=filled?'Reveal | disc':'Trace | ring'; l.inPoint=start;
            tr(l,'Position').setValue([480,cy]);
            var r=l.property('ADBE Root Vectors Group');
            r.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([380,380]);
            if(filled)r.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(white);
            else stroke(r,4);
            var warp=fx(l,'ADBE Turbulent Displace');
            put(warp,'0002',34); put(warp,'0003',83);
            control(warp,'0006').setValuesAtTimes([start,start+2.56],[0,215]);
            tr(l,'Scale').setValuesAtTimes([start,start+2.56],[[1,1],[360,360]]);
            return l;
        }
        for(i=0;i<2;i++){
            var pass=comp.layers.add(field), alpha=i?100:31;
            tr(pass,'Opacity').setValuesAtTimes([3.52,4.16],[alpha,0]);
            clip(pass,wave(0.2+i*0.28,147,true));
        }
        for(i=0;i<4;i++){
            var y=270+(i-1.5)*pitch, start=0.2+i*0.2;
            var line=comp.layers.addSolid([1,1,1],'Silk '+(i+1),W,H,1,5);
            line.blendingMode=BlendingMode.SCREEN;
            var noise=fx(line,'ADBE Fractal Noise');
            put(noise,'0003',1); put(noise,'0004',205); put(noise,'0005',-18); put(noise,'0010',38);
            control(noise,'0023').setValuesAtTimes([start,start+2.56],[0,332]);
            clip(line,wave(start,y,false));
        }
        for(i=0;i<4;i++){
            var cy=270+(i-1.5)*pitch;
            var main=letter(comp,'TIDE'.charAt(i),480,cy,58,[1,0.89,0.54]);
            tr(main,'Opacity').setValuesAtTimes([0.2+i*0.2,0.48+i*0.2],[0,100]);
            tr(main,'Position').setValuesAtTimes([3.76,4.68],[[480,cy],[480+[-180,116,-94,202][i],cy+(i-1.5)*34]]);
        }
        return comp;
    } finally {app.endUndoGroup();}
}());
