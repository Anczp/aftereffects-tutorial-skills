(function(){
    app.beginUndoGroup('Ink | sliced sprite trails');
    try {
        var items = app.project.items, white = [1,1,1];
        var comp = items.addComp('Ink | chromatic tide',960,540,1,5,25);
        function solid(c,n,col,w,h){ return c.layers.addSolid(col,n,w,h,1,5); }
        function fx(l,id){
            var g = l.property('ADBE Effect Parade');
            if (!g.canAddProperty(id)) throw Error('Ink: cannot add '+id);
            return g.addProperty(id);
        }
        function set(f,k,v){
            var id=f.matchName+'-'+k, p=f.property(id);
            if (!p || p.propertyValueType===PropertyValueType.CUSTOM_VALUE) throw Error('Ink: missing parameter '+id);
            p.setValue(v);
            if (p.propertyValueType===PropertyValueType.LAYER_INDEX && p.value!==v) throw Error('Ink: sprite link failed');
            return p;
        }
        var base = solid(comp,'Midnight paper',[0.024,0.036,0.092],960,540);
        var ramp = fx(base,'ADBE Ramp');
        set(ramp,'0002',[0.016,0.044,0.097,1]); set(ramp,'0004',[0.085,0.046,0.13,1]);
        var raw = items.addComp('Ink | bristle plate',760,220,1,5,25);
        solid(raw,'Paper',white,760,220);
        var i,j,b,sh,pts,zeros,x,y,t,width;
        for (i=0;i<15;i++) {
            b=solid(raw,'Bristle '+(i+1),[0.045,0.045,0.045],760,220);
            pts=[]; zeros=[];
            for (j=0;j<26;j++) {
                t=(j<13?j:25-j)/12;
                x=12+((i*23)%65)+t*(667-((i*13)%54));
                width=0.12+Math.sin(Math.PI*t);
                y=110+width*((i-7)*10+5*Math.sin(i+9*t)+(j<13?-1:1)*(2+i%5));
                pts.push([x,y]); zeros.push([0,0]);
            }
            sh=new Shape(); sh.vertices=pts; sh.inTangents=zeros; sh.outTangents=zeros; sh.closed=true;
            b.property('ADBE Mask Parade').addProperty('ADBE Mask Atom').property('ADBE Mask Shape').setValue(sh);
        }
        var slice=items.addComp('Ink | 300px moving profile',300,300,1,5,25);
        var ink=slice.layers.add(raw), extract=fx(ink,'ADBE Extract');
        set(extract,'0004',128); set(extract,'0006',50);
        set(fx(ink,'ADBE Fill'),'0002',[1,1,1,1]);
        ink.transform.position.setValuesAtTimes([0,3.6],[[-246,150],[546,150]]);
        solid(slice,'Sampling slit',white,16,300);
        ink.trackMatteType=TrackMatteType.ALPHA;
        var source=comp.layers.add(slice); source.enabled=false; source.collapseTransformation=false;
        var palette=[[0.55,0.92,0.93,1],[0.86,0.47,0.73,1],[0.43,0.91,0.68,1],
                     [0.96,0.72,0.41,1],[0.66,0.54,0.97,1],[0.41,0.69,1,1]];
        // Each emitter is one animated leader. Its stationary sprites retain one colour.
        var branch,f,p,angle,r,a,start,end,rate;
        for(i=0;i<9;i++){
            branch=solid(comp,'Ink | stroke '+(i+1),white,960,540);
            f=fx(branch,'tc Particular');
            if (!f.property('tc Particular-0703') || f.property('tc Particular-0703').maxValue!==6) throw Error('Ink: requires six-type Particular sprite menu');
            set(f,'0703',6); set(f,'0066',source.index); set(f,'0067',2);
            set(f,'0700',100); set(f,'0070',palette[i%palette.length]);
            set(f,'0011',0); set(f,'0013',0); set(f,'0002',3.6);
            set(f,'0027',52+(i%3)*8); set(f,'0029',0);
            start=0.08*(i%4); end=3.44+0.16*(i%5);
            rate=set(f,'0146',0);
            rate.setValueAtTime(start,0); rate.setValueAtTime(start+0.04,106);
            rate.setValueAtTime(end,106); rate.setValueAtTime(end+0.04,0);
            p=f.property('tc Particular-0581');
            if (!p) throw Error('Ink: missing 3D emitter position');
            angle=i*2*Math.PI/9;
            for(j=0;j<=20;j++){
                r=j/20; a=angle+0.64*r+0.12*Math.sin(7*r+i);
                p.setValueAtTime(start+(end-start)*r,[480+410*r*Math.cos(a),270+211*r*Math.sin(a)+14*Math.sin(12*r+i)*r,0]);
            }
        }
        return comp;
    } finally {app.endUndoGroup();}
}());
