(function(){
    app.beginUndoGroup('Two-sided title | 7 x 4');
    try {
        var items=app.project.items, w=960, h=540;
        function make(name){ return items.addComp(name,w,h,1,5,25); }
        function tr(layer){ return layer.property('ADBE Transform Group'); }
        function poster(name,base,ink,word,label){
            var c=make(name);
            c.layers.addSolid(base,'Paper',w,h,1,5);
            function type(str,y,size){
                var t=c.layers.addText(str), p=t.property('ADBE Text Properties').property('ADBE Text Document');
                var d=p.value; d.resetCharStyle(); d.fontSize=size; d.applyFill=true; d.fillColor=ink;
                d.applyStroke=false; d.justification=ParagraphJustification.CENTER_JUSTIFY;
                p.setValue(d);
                var r=t.sourceRectAtTime(0,false);
                tr(t).property('ADBE Anchor Point').setValue([r.left+r.width/2,r.top+r.height/2]);
                tr(t).property('ADBE Position').setValue([480,y]);
                var k=Math.min(100,82000/Math.max(1,r.width));
                tr(t).property('ADBE Scale').setValue([k,k]);
            }
            type(word,265,220); type(label,443,25);
            var bar=c.layers.addSolid(ink,'Rule',816,6,1,5);
            tr(bar).property('ADBE Position').setValue([480,87]);
            return c;
        }
        var cream=[0.99,0.94,0.81], navy=[0.03,0.09,0.15];
        var a=poster('A | Edit front',[0.78,0.17,0.08],cream,'SOLAR','01     /     LIGHT STUDIES');
        var b=poster('B | Edit back',cream,navy,'LUNAR','02     /     LIGHT STUDIES');
        var comp=make('Flip title | SOLAR to LUNAR');
        for(var i=0;i<comp.renderers.length;i++){
            if(comp.renderers[i]==='ADBE Advanced 3d'){ comp.renderer=comp.renderers[i]; break; }
        }
        comp.layers.addSolid(navy,'Between tiles',w,h,1,5);
        function tile(src,id,x,y,u,v){
            var layer=comp.layers.add(src); layer.name=id; layer.threeDLayer=true;
            var s=new Shape(); s.closed=true; s.vertices=[[x,y],[u,y],[u,v],[x,v]];
            s.inTangents=[[0,0],[0,0],[0,0],[0,0]]; s.outTangents=s.inTangents;
            layer.property('ADBE Mask Parade').addProperty('ADBE Mask Atom').property('ADBE Mask Shape').setValue(s);
            var center=[(x+u)/2,(y+v)/2,0];
            tr(layer).property('ADBE Anchor Point').setValue(center);
            tr(layer).property('ADBE Position').setValue(center);
            return layer;
        }
        for(var row=0;row<4;row++) for(var col=0;col<7;col++){
            var x=Math.round(w*col/7), u=Math.round(w*(col+1)/7), y=135*row, v=y+135;
            var n=1+row*7+col, front=tile(a,'Front '+n,x,y,u,v), back=tile(b,'Back '+n,x,y,u,v);
            back.parent=front;
            tr(back).property('ADBE Position').setValue([(x+u)/2,(y+v)/2,2]);
            tr(back).property('ADBE Rotate X').setValue(180);
            var rot=tr(front).property('ADBE Rotate X'), start=(13+col*8+row*6)/25;
            rot.setValueAtTime(start,0); rot.setValueAtTime(start+1,180);
            var ease=new KeyframeEase(0,42);
            for(var k=1;k<=2;k++){
                rot.setInterpolationTypeAtKey(k,KeyframeInterpolationType.BEZIER,KeyframeInterpolationType.BEZIER);
                rot.setTemporalEaseAtKey(k,[ease],[ease]);
            }
        }
        var cam=comp.layers.addCamera('Front view',[480,270]), z=w*56.2/36;
        cam.property('ADBE Camera Options Group').property('ADBE Camera Zoom').setValue(z);

        tr(cam).property('ADBE Position').setValue([480,270,-z]);
        return comp;
    } finally {app.endUndoGroup();}
}());
