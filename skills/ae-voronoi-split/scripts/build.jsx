(function () {
    app.beginUndoGroup('Orbit fracture');
    try {
        var W = 1920, H = 1080, fps = 25;
        var sites = [[185,150],[638,294],[1024,112],[1580,186],[335,620],
                     [932,510],[1430,597],[1806,815],[550,953],[1100,914]];
        function scene(name) { return app.project.items.addComp(name,W,H,1,5,fps); }
        function tr(layer,id) { return layer.property('ADBE Transform Group').property('ADBE '+id); }
        function disc(c,x,y,d,color) {
            var l = c.layers.addShape();
            var root = l.property('ADBE Root Vectors Group');
            root.addProperty('ADBE Vector Shape - Ellipse').property('ADBE Vector Ellipse Size').setValue([d,d]);
            root.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue(color);
            tr(l,'Position').setValue([x,y]);
        }
        function art(name,bg,ink,accent,x,y) {
            var c = scene(name), k, a;
            disc(c,960,540,2400,bg);
            for (k=0;k<10;k++) disc(c,x,y,1750-151*k,k%2 ? bg : ink);
            disc(c,x,y,335,accent);
            for (k=0;k<13;k++) {
                a = k*0.48;
                disc(c,x+563*Math.cos(a),y+563*Math.sin(a),18+7*k,accent);
            }
            return c;
        }
        // Keep the half-plane closer to s than to each other site.
        function cell(s) {
            var poly = [[0,0],[W,0],[W,H],[0,H]], j,k,q,nx,ny,b,out,u,v,du,dv,r;
            for (j=0;j<sites.length;j++) {
                q=sites[j]; if (q===s) continue;
                nx=q[0]-s[0]; ny=q[1]-s[1]; b=(nx*(q[0]+s[0])+ny*(q[1]+s[1]))/2;
                out=[];
                for (k=0;k<poly.length;k++) {
                    u=poly[k]; v=poly[(k+1)%poly.length];
                    du=nx*u[0]+ny*u[1]-b; dv=nx*v[0]+ny*v[1]-b;
                    if (du<=0) out.push(u);
                    if ((du<=0)!=(dv<=0)) {
                        r=du/(du-dv);
                        out.push([u[0]+r*(v[0]-u[0]),u[1]+r*(v[1]-u[1])]);
                    }
                }
                poly=out;
            }
            return poly;
        }
        function outline(poly,p,f) {
            var shape=new Shape(), vertices=[], zeros=[], k;
            for(k=0;k<poly.length;k++) {
                vertices.push([p[0]+f*(poly[k][0]-p[0]),p[1]+f*(poly[k][1]-p[1])]);
                zeros.push([0,0]);
            }
            shape.vertices=vertices; shape.inTangents=zeros; shape.outTangents=zeros; shape.closed=true;
            return shape;
        }
        function keys(prop,start,end,a,b) {
            prop.setValueAtTime(start,a); prop.setValueAtTime(end,b);
        }
        var night=[0.035,0.09,0.19], ice=[0.19,0.83,0.82], sun=[1,0.34,0.16], paper=[1,0.94,0.81];
        var front=art('Orbit A',night,ice,sun,770,536);
        var back=art('Orbit B',paper,sun,night,1220,470);
        var comp=scene('Orbit | Split');
        comp.layers.add(back);
        var plate=comp.layers.addShape(); plate.name='White ground';
        var vectors=plate.property('ADBE Root Vectors Group');
        vectors.addProperty('ADBE Vector Shape - Rect').property('ADBE Vector Rect Size').setValue([W,H]);
        vectors.addProperty('ADBE Vector Graphic - Fill').property('ADBE Vector Fill Color').setValue([1,1,1]);
        tr(plate,'Position').setValue([960,540]);
        keys(tr(plate,'Opacity'),1.8,3.2,100,0);
        var i,k,p,poly,l,path,fx,t,e,dx,dy,len,sign;
        for(i=0;i<sites.length;i++) {
            poly=cell(sites[i]); p=[0,0,0];
            for(k=0;k<poly.length;k++) { p[0]+=poly[k][0]/poly.length; p[1]+=poly[k][1]/poly.length; }
            l=comp.layers.add(front); l.name='Shard '+(i+1); l.threeDLayer=true;
            tr(l,'Anchor Point').setValue(p);
            path=l.property('ADBE Mask Parade').addProperty('ADBE Mask Atom').property('ADBE Mask Shape');
            keys(path,1,1.4,outline(poly,p,1),outline(poly,p,0.96));
            fx=l.property('ADBE Effect Parade').addProperty('ADBE Drop Shadow');
            keys(fx.property(2),1,1.4,0,173);
            fx.property(3).setValue(135); fx.property(4).setValue(13); fx.property(5).setValue(44);
            t=(40+2*((i*7)%10))/fps; e=t+2;
            dx=p[0]-960; dy=p[1]-540; len=Math.sqrt(dx*dx+dy*dy); sign=i%2 ? 1 : -1;
            keys(tr(l,'Position'),t,e,p,[p[0]+2050*dx/len,p[1]+2050*dy/len,-160-42*i]);
            keys(tr(l,'Rotate X'),t,e,0,sign*(70+9*i));
            keys(tr(l,'Rotate Y'),t,e,0,-sign*(135+7*i));
            keys(tr(l,'Rotate Z'),t,e,0,sign*(25+8*i));
            keys(tr(l,'Opacity'),e-0.48,e,100,0);
        }
        // An intact copy hides subpixel antialiasing along shared edges before the cut.
        var cover=comp.layers.add(front); cover.name='Intact'; cover.outPoint=1;
        return comp;
    } finally { app.endUndoGroup(); }
}());
