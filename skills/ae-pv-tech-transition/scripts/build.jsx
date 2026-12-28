(function(){
    app.beginUndoGroup('Data | shared scan dissolve');
    try {
        var items=app.project.items, W=[1,1,1], K=[0,0,0];
        function scene(n){return items.addComp('Data | '+n,960,540,1,5,25);}
        function solid(c,n,col){return c.layers.addSolid(col,n,960,540,1,5);}
        function fx(l,id){
            var g=l.property('ADBE Effect Parade');
            if(!g.canAddProperty(id)) throw Error('Data: missing '+id);
            return g.addProperty(id);
        }
        function set(f,k,v){
            var id=f.matchName+'-'+k,p=f.property(id);
            if(!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE) throw Error('Data: unsupported '+id);
            // Layer emitters can insert a helper, shifting the source index during setValue.
            var source=p.propertyValueType===PropertyValueType.LAYER_INDEX && v>0 ? f.propertyGroup(2).containingComp.layer(v) : null;
            p.setValue(v);
            if(source && p.value!==source.index) throw Error('Data: bad sampling layer '+id);
            return p;
        }
        function hidden(c,s){var l=c.layers.add(s);l.enabled=false;l.collapseTransformation=false;return l;}
        function mask(l,pts,sub){
            var s=new Shape(),z=[],i;
            for(i=0;i<pts.length;i++) z.push([0,0]);
            s.vertices=pts;s.inTangents=z;s.outTangents=z;s.closed=true;
            var m=l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.property('ADBE Mask Shape').setValue(s);m.maskMode=sub?MaskMode.SUBTRACT:MaskMode.ADD;
        }
        function bloom(l,gain){
            var g=fx(l,'PEDG');set(g,'0001',115);set(g,'0002',gain);
            set(g,'0037',1);set(g,'0038',[63/255,170/255,214/255,1]);set(g,'0025',1);
            l.blendingMode=BlendingMode.ADD;
        }
        function noise(l,contrast,bias,scale){
            var f=fx(l,'ADBE Fractal Noise');set(f,'0004',contrast);set(f,'0005',bias);set(f,'0010',scale);
            set(f,'0023',0).setValueAtTime(0,0); f.property('ADBE Fractal Noise-0023').setValueAtTime(5,560);
        }
        var comp=scene('phase change'), mark=scene('replace alpha emblem');
        var body=solid(mark,'Facets',[0.07,0.42,0.62]);
        mask(body,[[480,42],[740,195],[637,404],[480,498],[323,404],[220,195]],false);
        mask(body,[[480,114],[650,215],[583,350],[480,419],[377,350],[310,215]],true);
        var chip=solid(mark,'Core',[0.38,0.86,0.91]);
        mask(chip,[[480,151],[607,227],[555,329],[480,381],[405,329],[353,227]],false);
        var facet=solid(mark,'Fold',[0.19,0.61,0.8]);
        mask(facet,[[480,151],[480,381],[405,329],[353,227]],false);
        var signal=solid(mark,'Flash',[0.95,0.85,0.58]);
        mask(signal,[[485,185],[421,278],[474,278],[462,349],[539,248],[488,248]],false);
        var scan=scene('scan motion'),bar=scan.layers.addSolid(W,'Sweep',960,114,1,5);
        bar.transform.position.setValuesAtTimes([0,4.4],[[480,583],[480,-43]]);
        var band=scene('intersect alpha'),subject=band.layers.add(mark),cut=band.layers.add(scan);
        var rough=fx(cut,'ADBE Roughen Edges');set(rough,'0002',16);set(rough,'0003',10);
        var dis=fx(cut,'ADBE Turbulent Displace');set(dis,'0002',26);set(dis,'0003',52);
        subject.trackMatteType=TrackMatteType.ALPHA;
        var blocks=scene('block front'),patch=blocks.layers.add(band);noise(patch,840,80,35);
        var mos=fx(patch,'ADBE Mosaic');set(mos,'0001',89);set(mos,'0002',33);set(mos,'0003',1);
        var birth=scene('birth alpha'),src=birth.layers.add(blocks);set(fx(src,'ADBE Extract'),'0003',42);
        var matte=scene('keep above scan'),keep=matte.layers.add(mark);
        set(fx(keep,'ADBE Fill'),'0002',[1,1,1,1]);
        var wipe=fx(keep,'ADBE Linear Wipe');set(wipe,'0002',0);
        set(wipe,'0001',0).setValuesAtTimes([0.32,4.08],[0,100]);matte.layers.add(blocks);
        var map=scene('Form brightness'); solid(map,'No light outside',K);noise(map.layers.add(band),415,-12,46);
        var bits=items.addComp('Data | bit flip',80,80,1,0.64,25);
        function segment(x,y,w,h,t0,t1){
            var s=bits.layers.addSolid(W,'Bit',w,h,1,0.64);s.transform.position.setValue([x,y]);s.inPoint=t0;s.outPoint=t1;
        }
        segment(40,40,10,66,0,0.32); segment(31,12,16,9,0,0.32);segment(40,69,40,8,0,0.32);
        segment(40,11,43,9,0.32,0.64);segment(40,69,43,9,0.32,0.64);
        segment(23,40,9,60,0.32,0.64);segment(57,40,9,60,0.32,0.64);
        var digits=scene('mapped bits'),light=hidden(digits,map),glyph=hidden(digits,bits);
        var grid=solid(digits,'Form | texture and map',W),form=fx(grid,'tc Form');
        if(!form.property('tc Form-0024') || form.property('tc Form-0024').maxValue!==12) throw Error('Data: requires 12-type Form menu');
        set(form,'0489',2);set(form,'0004',960);set(form,'0005',540);
        set(form,'0007',61);set(form,'0008',32);set(form,'0009',1);
        set(form,'0024',10);set(form,'0027',glyph.index);set(form,'0033',14);
        // Map luminous RGB; cut alpha separately, so black texels cannot fill the frame.
        set(form,'0055',light.index);set(form,'0056',1);set(form,'0057',2);
        digits.layers.add(band);grid.trackMatteType=TrackMatteType.ALPHA;
        solid(comp,'Night',[0.012,0.025,0.069]);
        var hero=comp.layers.add(mark);comp.layers.add(matte);hero.trackMatteType=TrackMatteType.LUMA;
        var letters=comp.layers.add(digits);bloom(letters,0.6);
        var edges=comp.layers.add(blocks);set(fx(edges,'ADBE Find Edges'),'0001',1);bloom(edges,0.34);
        edges.transform.opacity.setValue(62);
        var emit=hidden(comp,birth),dust=solid(comp,'Particular | airborne pixels',W),f=fx(dust,'tc Particular');
        if(!f.property('tc Particular-0782') || f.property('tc Particular-0782').maxValue!==7) throw Error('Data: requires seven-type Particular emitter menu');
        set(f,'0782',5);set(f,'0115',emit.index);set(f,'0577',2);set(f,'0016',0);
        set(f,'0146',740).setValuesAtTimes([0,0.28,3.9,4.32],[0,740,740,0]);
        set(f,'0011',13);set(f,'0749',151);set(f,'0750',-169);set(f,'0711',52);
        set(f,'0002',1.04);set(f,'0027',3.6);set(f,'0074',65);set(f,'0075',36);
        bloom(dust,0.54);
        return comp;
    } finally {app.endUndoGroup();}
}());
