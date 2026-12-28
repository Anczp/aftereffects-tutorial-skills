(function(){
    app.beginUndoGroup('Waterfall | rim relay');
    try {
        var items=app.project.items, white=[1,1,1];
        function scene(n){return items.addComp(n,960,540,1,5,25);}
        function solid(c,n,col){return c.layers.addSolid(col,n,960,540,1,5);}
        function fx(l,id){
            var g=l.property('ADBE Effect Parade');
            if(!g.canAddProperty(id)) throw Error('Waterfall: missing '+id);
            return g.addProperty(id);
        }
        function set(f,s,v){
            var id=f.matchName+'-'+s,p=f.property(id);
            if(!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE) throw Error('Waterfall: unsupported '+id);
            p.setValue(v);
            if(p.propertyValueType===PropertyValueType.LAYER_INDEX && p.value!==v) throw Error('Waterfall: bad layer link '+id);
            return p;
        }
        function oval(l,w,h,subtract){
            var s=new Shape(), k=0.55228475, x=w*k,y=h*k;
            s.vertices=[[480,180-h],[480+w,180],[480,180+h],[480-w,180]];
            s.inTangents=[[-x,0],[0,-y],[x,0],[0,y]];
            s.outTangents=[[x,0],[0,y],[-x,0],[0,-y]]; s.closed=true;
            var m=l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom');
            m.property('ADBE Mask Shape').setValue(s);
            m.maskMode=subtract?MaskMode.SUBTRACT:MaskMode.ADD;
        }
        var comp=scene('Waterfall | sky basin');
        var bg=solid(comp,'Sky',[0,0,0]), r=fx(bg,'ADBE Ramp');
        set(r,'0002',[28/255,98/255,189/255,1]);set(r,'0004',[89/255,158/255,247/255,1]);
        var rim=scene('Waterfall | sampling annulus'), band=solid(rim,'Outer minus inner',white);
        oval(band,306,91,false); oval(band,299,87,true);
        // Two tiny streak variations per depth plane. All moving heads accelerate
        // down from y=0; the anchored filament grows only behind the leading drop.
        function ribbon(n){
            var c=items.addComp('Waterfall | filament '+n,12,500,1,5,25);
            var line=c.layers.addSolid([0.67,0.91,1],'Thread',2,500,1,5),j,drop,t;
            line.transform.anchorPoint.setValue([1,0]);line.transform.position.setValue([6,0]);
            line.transform.scale.setValuesAtTimes([0,0.24,0.52,0.92],[[64,0],[64,10],[64,37],[64,100]]);
            line.transform.opacity.setValue(39+n*6);
            var head=c.layers.addSolid(white,'Glints',3,8,1,5);
            for(j=0;j<18;j++){
                t=j*(0.23+n*0.024);
                if(t>=4) break;
                drop=j===0?head:c.layers.add(head.source);
                drop.inPoint=t;drop.outPoint=t+0.92;
                drop.transform.position.setValuesAtTimes([t,t+0.24,t+0.52,t+0.92],[[6,0],[6,50],[6,185],[6,500]]);
                drop.transform.scale.setValue([58+10*(j%3),j%3===0?70:240+60*((j+n)%5)]);
            }
            return c;
        }
        var threads=[ribbon(0),ribbon(1),ribbon(2),ribbon(3)];
        function veil(front,count){
            var curtain=scene(front?'Waterfall | near silk':'Waterfall | far silk');
            var j,theta,strand,phase;
            for(j=0;j<count;j++){
                theta=Math.PI*(j+0.5+0.37*Math.sin(j*7.31))/count;
                phase=(j*17+j*j*3)%11;
                strand=curtain.layers.add(threads[j%4]);
                strand.startTime=(32+phase)/25;
                strand.inPoint=strand.startTime;strand.outPoint=5;
                strand.transform.anchorPoint.setValue([6,0]);
                strand.transform.position.setValue([480+303*Math.cos(theta),180+(front?89:-89)*Math.sin(theta)]);
                strand.transform.scale.setValue([72+phase*5,91+((j*13)%33)]);
                strand.transform.opacity.setValue((front?69:32)+phase*2);
            }
            comp.layers.add(curtain);
        }
        veil(false,60);
        var drops=scene('Waterfall | rim droplets');
        var src=drops.layers.add(rim);src.threeDLayer=true;src.enabled=false;src.collapseTransformation=false;
        var fall=solid(drops,'P2 | layer emitter',white);
        var tracer=solid(drops,'P2b | rim sweep',white);
        comp.layers.add(drops);
        var plate=solid(comp,'Water glass',[22/255,91/255,180/255]);
        oval(plate,304,90,false); plate.transform.opacity.setValue(68);
        veil(true,106);
        var lip=comp.layers.add(rim); lip.name='Glint | waterline';
        lip.transform.opacity.setValuesAtTimes([1.28,1.68,2.48],[0,24,15]);
        var face=scene('Waterfall | overhead flow'), spray=solid(face,'P1 | radial jets',white);
        var a=fx(spray,'tc Particular');
        var camera=face.layers.addCamera('Overhead',[480,270]);
        camera.transform.position.setValue([480,-930,-1]);
        camera.transform.pointOfInterest.setValue([480,270,0]);
        camera.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1200);
        set(a,'0113',2);set(a,'0010',2);
        set(a,'0111',-75).setValuesAtTimes([0,1.6,3.2,5],[-75,161,-75,161]);
        set(a,'0146',420);set(a,'0011',198);set(a,'0012',15);set(a,'0018',0.5);
        set(a,'0002',2.6); set(a,'0027',3.8);set(a,'0029',0);
        var top=comp.layers.add(face); top.transform.position.setValue([480,180]); top.transform.scale.setValue([128,38]);
        var matte=solid(comp,'Surface alpha',white);oval(matte,304,90,false);
        top.trackMatteType=TrackMatteType.ALPHA;
        function rain(f,peak,size){
            // Main particles: environment gravity, not the obsolete Aux gravity.
            set(f,'0011',0);set(f,'0013',0);set(f,'0017',380);set(f,'0018',0);
            set(f,'0027',size);set(f,'0074',32);set(f,'0029',8);set(f,'0002',2.2);
            set(f,'0146',0).setValuesAtTimes([0,1.28,1.52,2.16],[0,0,peak*0.6,peak]);
        }
        var b=fx(fall,'tc Particular');
        if(!b.property('tc Particular-0782') || b.property('tc Particular-0782').maxValue!==7) throw Error('Waterfall: incompatible Particular emitter menu');
        set(b,'0782',5);set(b,'0577',2);set(b,'0016',0);
        var link=b.property('tc Particular-0115');
        link.setValue(src.index);
        // Some builds insert a LayerEmit helper, other builds ignore this write.
        // Check the current index, not a value captured before the stack changed.
        if (link.value===src.index) {
            rain(b,1300,2.8);
        } else {
            fall.enabled=false;
            fall.name='P2 | inactive: source not retained; see P2b';
        }
        // This independent point system traces the same ellipse even on hosts
        // which do not create the LayerEmit helper when setting a source by JSX.
        var p=fx(tracer,'tc Particular'),path=p.property('tc Particular-0581'),i,angle,times=[],positions=[];
        if(!path) throw Error('Waterfall: missing point emitter position');
        for(i=0;i<=125;i++){
            angle=(i-32)*Math.PI*2/21;
            times.push(i/25);positions.push([480+303*Math.cos(angle),180+89*Math.sin(angle),0]);
        }
        path.setValuesAtTimes(times,positions);
        rain(p,185,2.2);
        // Avoid drawing a solid helix over a live layer emitter.
        tracer.transform.opacity.setValue(fall.enabled ? 14 : 54);
        return comp;
    } finally {app.endUndoGroup();}
}());
