(function(){
    app.beginUndoGroup('Radial tide - Form');
    try {
        var W=960,H=540,source=null,i,item;
        for(i=1;i<=app.project.numItems;i++){
            item=app.project.item(i);
            if(item.name==='INPUT_AUDIO' && (item instanceof FootageItem || item instanceof CompItem) && item.hasAudio && !item.footageMissing){source=item;break;}
        }
        function scene(name){return app.project.items.addComp(name,W,H,1,5,25);}
        function panel(c,name,col){return c.layers.addSolid(col,name,W,H,1,5);}
        function add(layer,id){
            var stack=layer.property('ADBE Effect Parade');
            if(!stack.canAddProperty(id)) throw new Error('Cannot add '+id+' to '+layer.name);
            return stack.addProperty(id);
        }
        function param(f,id){
            var p=f.property('tc Form-'+id);
            if(!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE) throw new Error('Missing Form control: '+id);
            return p;
        }
        function set(f,id,value){param(f,id).setValue(value);}
        var comp=scene(source?'Radial tide | Audio React':'Radial tide | SILENT keys');
        var base=panel(comp,'Night',[0.014,0.009,0.054]);
        if(!base.property('ADBE Effect Parade').canAddProperty('tc Form')) throw new Error('Install Trapcode Form for Radial tide.');
        // White centre with a soft edge. Silent previews add an outward-travelling crest.
        var map=scene('Size | radial envelope');
        panel(map,'Outside',[0,0,0]);
        function disc(name,radius,intensity,stroke){
            var l=map.layers.addShape(); l.name=name;
            l.property('ADBE Transform Group').property('ADBE Position').setValue([480,270]);
            var root=l.property('ADBE Root Vectors Group');
            root.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([radius*2,radius*2]);
            var op=root.addProperty('ADBE Vector Graphic - '+(stroke?'Stroke':'Fill'));
            op.property(stroke?'ADBE Vector Stroke Color':'ADBE Vector Fill Color').setValue([intensity,intensity,intensity,1]);
            if(stroke)op.property('ADBE Vector Stroke Width').setValue(38);
            return l;
        }
        for(i=0;i<8;i++)disc('Falloff '+i,263-i*10,0.16+i*0.085,false);
        if(!source){
            for(i=0;i<3;i++){
                var t=0.12+i*1.6, ring=disc('Crest '+i,240,1,true).property('ADBE Transform Group');
                ring.property('ADBE Scale').setValuesAtTimes([t,t+1.52],[[2,2],[108,108]]);
                ring.property('ADBE Opacity').setValuesAtTimes([t,t+0.12,t+1.2,t+1.52],[0,100,100,0]);
            }
        }
        // Target menus: Fractal, Disperse, Particle Size. Delay direction: Outwards.
        function react(f,ids,target,hz,threshold,amount,delay){
            set(f,ids[0],target); set(f,ids[1],hz); set(f,ids[2],threshold);
            set(f,ids[3],amount); set(f,ids[4],10); set(f,ids[5],delay);
        }
        function tide(echo){
            var name=echo?'Violet | echo':'Cyan | lead', c=scene(name), driver=null;
            if(source){
                driver=c.layers.add(source); driver.name='INPUT_AUDIO';
                if(source.hasVideo)driver.enabled=false;
                driver.audioEnabled=true;
            }
            var matte=c.layers.add(map); matte.enabled=false;
            var layer=panel(c,'Form | '+name,[0,0,0]);
            var cam=c.layers.addCamera('Oblique view',[480,270]);
            cam.property('ADBE Transform Group').property('ADBE Position').setValue([480,-430,-1000]);
            cam.property('ADBE Transform Group').property('ADBE Anchor Point').setValue([480,270,0]);
            cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(1040);
            var f=add(layer,'tc Form'), k=echo?0.6:1;
            set(f,'0489',2); set(f,'0004',840); set(f,'0005',840);
            set(f,'0009',1); set(f,'0007',94); set(f,'0008',94); set(f,'0012',-90);
            set(f,'0517',[480,echo?299:252,0]);
            set(f,'0036',echo?[1,0.23,0.65,1]:[0.2,0.88,1,1]);
            set(f,'0070',matte.index); set(f,'0071',2);
            set(f,'0165',2); set(f,'0167',60*k); set(f,'0168',45*k); set(f,'0172',72);
            if(source){
                set(f,'0033',3.8); set(f,'0159',10*k); set(f,'0086',driver.index);
                react(f,['0093','0089','0091','0092','0094','0095'],4,100,0,90*k,0.5);
                react(f,['0107','0103','0105','0106','0108','0109'],5,180,0,12*k,0.64);
                react(f,['0121','0117','0119','0120','0122','0123'],2,320,50,5*k,0.5);
                if(param(f,'0086').value!==driver.index)throw new Error('Form audio layer was not assigned.');
            }else{
                var times=[0,0.4,1.52,2,3.12,3.6,4.84];
                param(f,'0033').setValuesAtTimes(times,[3,6,3,5.5,3,6,3]);
                param(f,'0159').setValuesAtTimes(times,[0,10*k,0,8*k,0,10*k,0]);
                param(f,'0167').setValuesAtTimes(times,[8,125*k,8,110*k,8,125*k,8]);
                param(f,'0168').setValuesAtTimes(times,[8,90*k,8,75*k,8,90*k,8]);
            }
            var glow=add(layer,'ADBE Glo2');
            glow.property('ADBE Glo2-0003').setValue(16); glow.property('ADBE Glo2-0004').setValue(0.85);
            var pass=comp.layers.add(c); pass.blendingMode=BlendingMode.ADD;
            if(echo){
                pass.startTime=1; pass.outPoint=5;
                if(source)pass.audioEnabled=false;
                pass.property('ADBE Transform Group').property('ADBE Opacity').setValuesAtTimes([1,1.4],[0,70]);
            }
        }
        tide(true); tide(false);
        return comp;
    } finally {app.endUndoGroup();}
}());
