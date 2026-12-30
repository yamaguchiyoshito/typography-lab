"""Convert already-monochrome, isolated silhouette atlas images into smooth SVG paths.
The input is original generated artwork; no photographic extraction or external library.
"""
import json,sys,math
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage as ndi
import contourpy

def rdp(p,eps=.5):
    if len(p)<=2:return p
    a,b=p[0],p[-1];v=b-a;d=p-a;den=np.dot(v,v)
    dist=np.linalg.norm(d,axis=1) if den==0 else np.linalg.norm(d-np.outer(np.clip(d@v/den,0,1),v),axis=1)
    i=np.argmax(dist)
    if dist[i]<=eps:return p[[0,-1]]
    return np.concatenate([rdp(p[:i+1],eps)[:-1],rdp(p[i:],eps)])
def area(p):
    return abs(np.sum(p[:,0]*np.roll(p[:,1],-1)-p[:,1]*np.roll(p[:,0],-1))/2)
def smooth_path(points):
    # Simplify with a subpixel tolerance, then use cubic curves with corner-aware tangents.
    p=np.asarray(points)
    if np.linalg.norm(p[0]-p[-1])<.01:p=p[:-1]
    if len(p)<6:return ''
    i=np.argmax(np.linalg.norm(p-p[0],axis=1))
    if i<2 or i>len(p)-2:return ''
    p=np.concatenate([rdp(p[:i+1],.40)[:-1],rdp(np.vstack([p[i:],p[0]]),.40)[:-1]])
    if len(p)<3:return ''
    n=len(p)
    def unit(v):
        l=np.linalg.norm(v);return v/l if l>1e-9 else v*0
    tangents=[]
    for j in range(n):
        prev=p[j]-p[(j-1)%n];nxt=p[(j+1)%n]-p[j]
        a,b=unit(prev),unit(nxt)
        # Preserve actual sharp corners (shoe tips, elbows, cloth edges).
        if np.dot(a,b)<.25:tangents.append(None)
        else:tangents.append(unit(a+b))
    def pair(v):return f'{v[0]:.2f} {v[1]:.2f}'
    path='M'+pair(p[0])
    for j in range(n):
        k=(j+1)%n;v=p[k]-p[j];l=np.linalg.norm(v)
        t1=tangents[j];t2=tangents[k]
        a=p[j]+(t1 if t1 is not None else unit(v))*l/3
        b=p[k]-(t2 if t2 is not None else unit(v))*l/3
        path+='C'+pair(a)+' '+pair(b)+' '+pair(p[k])
    return path+'Z'
def convert(filename,rows,cols):
    a=np.asarray(Image.open(filename).convert('L'),dtype=float)/255
    h,w=a.shape
    ink=1-a
    threshold=ink>.47
    labels,n=ndi.label(threshold,structure=np.ones((3,3),int))
    sizes=np.bincount(labels.ravel());sizes[0]=0
    objects=ndi.find_objects(labels)
    cells={}
    for i in np.argsort(sizes)[::-1]:
        if sizes[i]<max(100,h*w*.001):break
        if i==0:continue
        sy,sx=objects[i-1]
        cx=(sx.start+sx.stop)/2;cy=(sy.start+sy.stop)/2
        row=min(rows-1,int(cy/h*rows));col=min(cols-1,int(cx/w*cols))
        if (row,col) in cells:continue
        # No neighboring subject or photo background in the vector path.
        pad=4;x0=max(0,sx.start-pad);y0=max(0,sy.start-pad);x1=min(w,sx.stop+pad);y1=min(h,sy.stop+pad)
        comp=labels[y0:y1,x0:x1]==i
        # Slightly repair antialiasing, preserving visible anatomical negative spaces.
        # Gaussian smooth at 0.6px then trace a subpixel isocontour.
        local=ndi.gaussian_filter(comp.astype(float),.63)
        xy=contourpy.contour_generator(z=local).lines(.5)
        paths=[]
        for p in xy:
            if len(p)<8 or area(p)<7:continue
            path=smooth_path(p)
            if path:paths.append(path)
        if not paths:continue
        cells[(row,col)]={'x':0,'y':0,'w':x1-x0,'h':y1-y0,'path':' '.join(paths),'pixels':int(sizes[i]),'cell':[row,col],'aspect':round((x1-x0)/(y1-y0),3),'bounds':[x0,y0,x1,y1]}
    return [v for k,v in sorted(cells.items())]
if __name__=='__main__':
    for f, r,c in [(sys.argv[i],int(sys.argv[i+1]),int(sys.argv[i+2])) for i in range(1,len(sys.argv),3)]:
        a=convert(f,r,c)
        Path(f+'.json').write_text(json.dumps(a,ensure_ascii=False))
        print(f,[(v['cell'],v['w'],v['h'],v['pixels']) for v in a])
