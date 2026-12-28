(function(){
    app.beginUndoGroup('Pixel drift - Form');
    try {
        var W=960, H=540, black=[0,0,0], white=[1,1,1];
        function scene(name){return app.project.items.addComp(name,W,H,1,5,25);}
        function solid(c,name,color){return c.layers.addSolid(color,name,W,H,1,5);}
        function add(layer,id){
            var stack=layer.property('ADBE Effect Parade');
            if(!stack.canAddProperty(id)) throw new Error('Cannot add effect: '+id);
            return stack.addProperty(id);
        }
        function prop(f,id){
            var p=f.property(f.matchName+'-'+id);
            if(!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE) throw new Error('Check effect version: '+f.matchName+'-'+id);
            return p;
        }
        function put(f,id,v){prop(f,id).setValue(v);}
        var comp=scene('Pixel drift | NOVA'), field=solid(comp,'Form | Size + Disperse',black);
        var stack=field.property('ADBE Effect Parade');
        if(!stack.canAddProperty('tc Form') || !stack.canAddProperty('PEDG2')) throw new Error('Pixel drift requires Trapcode Form and Deep Glow 2.');

        // Keep both maps at full frame and bake all source effects inside them.
        var type=scene('Size | replace NOVA');
        solid(type,'Zero size',black);
        var title=type.layers.addText('NOVA'), text=title.property('ADBE Text Properties').property('ADBE Text Document');
        var doc=text.value;
        doc.resetCharStyle(); doc.resetParagraphStyle(); doc.fontSize=226;
        doc.applyFill=true; doc.fillColor=white; doc.applyStroke=true; doc.strokeColor=white; doc.strokeWidth=12;
        doc.tracking=95; doc.justification=ParagraphJustification.CENTER_JUSTIFY; text.setValue(doc);
        var rect=title.sourceRectAtTime(0,false), tr=title.property('ADBE Transform Group');
        tr.property('ADBE Anchor Point').setValue([rect.left+rect.width/2,rect.top+rect.height/2]);
        tr.property('ADBE Position').setValue([480,270]);
        var scale=Math.min(79000/Math.max(rect.width,1),21000/Math.max(rect.height,1));
        tr.property('ADBE Scale').setValue([scale,scale]);
        var sweep=scene('Disperse | white to black');
        solid(sweep,'Scatter',white);
        var wipe=add(solid(sweep,'Settle',black),'ADBE Linear Wipe');
        prop(wipe,'0001').setValuesAtTimes([0.48,4.24],[100,0]);
        put(wipe,'0002',-48); put(wipe,'0003',103);
        var wave=comp.layers.add(sweep), mask=comp.layers.add(type);
        wave.enabled=false; mask.enabled=false;
        field.moveToBeginning();
        solid(comp,'Midnight',[0.012,0.019,0.054]).moveToEnd();

        var form=add(field,'tc Form');
        put(form,'0489',2); put(form,'0004',W); put(form,'0005',H);
        put(form,'0009',1); put(form,'0007',108); put(form,'0008',61);
        // Form: Square (12/12), Map Over = XY (2/7) in both slots.
        put(form,'0024',12); put(form,'0033',5.7); put(form,'0036',[0.54,0.93,1,1]);
        put(form,'0070',mask.index); put(form,'0071',2); put(form,'0430',0);
        put(form,'0080',wave.index); put(form,'0081',2); put(form,'0429',0);
        put(form,'0159',168);
        if(prop(form,'0070').value!==mask.index || prop(form,'0080').value!==wave.index || prop(form,'0071').value!==2 || prop(form,'0081').value!==2) throw new Error('Check Form Size / Disperse layer maps (XY).');
        var glow=add(field,'PEDG2');
        put(glow,'0017',150); put(glow,'0018',0.5);
        return comp;
    } finally {app.endUndoGroup();}
}());
