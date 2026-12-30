// 絵を曲げて描く部品(WebGL2)。曲げ方は motion.js の bend と同じ物を、GPUの言葉で書いた物。
// どちらかの数を変えたら両方を直す(node design/motion/check.js が、ずれていないかを調べる)
const RIG=(()=>{const NX=76,NY=32;let gl,pr,loc,W=1,H=1;
const VS=`#version 300 es
precision highp float;in vec2 t;out vec2 v;out vec2 pos;uniform vec2 r;uniform vec4 A,B,C,D;uniform int part;
// A=lean,head,jaw,open  B=tail,tip,rot,y  C=sx,sy,-,-  D=画面のx,y,大きさ,向き   part 0=1枚の絵 1=u 2=l 3=f 4=t
float sm(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
void turn(inout vec2 p,vec2 c,float d){float q=radians(d),k=cos(q),s=sin(q);vec2 e=p-c;p=c+vec2(e.x*k-e.y*s,e.x*s+e.y*k);}
vec2 bend(vec2 o,int P){vec2 q=o;float x=o.x,y=o.y;
 float foot=(P==2||(P==1&&x<430.))?0.:P==3?.55+.45*sm(250.,330.,y):sm(262.,345.,y)*sm(205.,255.,x),neck=(1.-sm(225.,470.,x))*(1.-.85*foot);
 float my=212.+76.*pow(max(0.,(430.-x)/420.),1.5),low=sm(my-13.,my+13.,y);
 turn(q,vec2(430,212),A.z*(low<1.?.62*(1.-low)-.38*low:-.38)*(1.-sm(400.,440.,x))*(1.-foot));
 if(P==1||P==2){bool up=P==1;float dy=up?212.-y:y-212.,dx=405.-x,a=(dx==0.&&dy==0.)?0.:degrees(atan(dy,dx));if(a<-90.)a+=360.;turn(q,vec2(405,212),up?A.w*.62*(1.-sm(25.,150.,a)):-A.w*.38*(1.-sm(35.,125.,a)));}
 turn(q,vec2(450,240),A.y*neck);
 float ty=1.-sm(205.,262.,y);turn(q,vec2(775,175),-B.x*sm(745.,900.,x)*ty);turn(q,vec2(870,110),-B.y*sm(850.,985.,x)*ty);
 float h=(366.-q.y)/366.;q=vec2((q.x-520.)*C.x-A.x*h,(q.y-366.)*C.y);turn(q,vec2(B.z>0.?230.:-250.,0),B.z);q.y-=B.w;return q;}
float lip(float x,float k){return 212.+k*pow(max(0.,(410.-x)/390.),1.45);}
void main(){v=t;vec2 q;if(part==4){float x=20.+t.x*392.;q=mix(bend(vec2(x,lip(x,72.)-3.),1),bend(vec2(x,lip(x,94.)+3.),2),t.y);}else q=bend(t*vec2(988,395),part);
 pos=q;q=D.xy+vec2(D.w*q.x,q.y)*D.z;gl_Position=vec4(q.x/r.x*2.-1.,1.-q.y/r.y*2.,0,1);}`;
const FS=`#version 300 es
precision mediump float;in vec2 v;out vec4 o;uniform sampler2D s;uniform float f,a;void main(){vec4 c=texture(s,v);o=vec4(mix(c.rgb,vec3(c.a),f),c.a)*a;}`;
const PART={'':0,u:1,l:2,f:3,t:4};
function init(g){gl=g;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.transformFeedbackVaryings(pr,['pos'],gl.SEPARATE_ATTRIBS);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 loc=Object.fromEntries(['r','A','B','C','D','part','f','a'].map(n=>[n,gl.getUniformLocation(pr,n)]));
 const uv=[],ix=[];for(let j=0,n=0;j<=NY;j++)for(let i=0;i<=NX;i++,n++){uv.push(i/NX,j/NY);if(i<NX&&j<NY)ix.push(n,n+1,n+NX+1,n+1,n+NX+2,n+NX+1)}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(uv),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'t');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
// 1キャラぶんの絵 {a:1枚の絵, u,l,f,t} を読み込む
function load(imgs){const T={};gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);for(const k in imgs){gl.bindTexture(gl.TEXTURE_2D,T[k]=gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,imgs[k]);gl.generateMipmap(gl.TEXTURE_2D);
  for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}return T}
function begin(w,h){W=w;H=h;gl.viewport(0,0,gl.canvas.width,gl.canvas.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(loc.r,W,H)}
const set=(p,X,Y,s,f)=>{gl.uniform4f(loc.A,p.lean,p.head,p.jaw,p.open);gl.uniform4f(loc.B,p.tail,p.tip,p.rot,p.y);gl.uniform4f(loc.C,p.sx,p.sy,0,0);gl.uniform4f(loc.D,X,Y,s,f)};
// 足元のまん中を (X,Y) に、大きさ s、向き f(1=左 -1=右) で描く
function draw(T,p,X,Y,s,f,al,flash){if(al<=0)return;set(p,X,Y,s,f);gl.uniform1f(loc.f,flash);gl.uniform1f(loc.a,al);
 for(const k of p.open>2.5?['t','u','l','f']:['']){gl.uniform1i(loc.part,PART[k]);gl.bindTexture(gl.TEXTURE_2D,T[k||'a']);gl.drawElements(gl.TRIANGLES,NX*NY*6,gl.UNSIGNED_SHORT,0)}}
// 点検用: GPUが出した場所を取り出す
function probe(p,k){const n=(NX+1)*(NY+1),b=gl.createBuffer(),o=new Float32Array(n*2);set(p,0,0,1,1);gl.uniform1i(loc.part,PART[k]);gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,b);gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,n*8,gl.STREAM_READ);gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,null);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,b);gl.enable(gl.RASTERIZER_DISCARD);gl.beginTransformFeedback(gl.POINTS);gl.drawArrays(gl.POINTS,0,n);gl.endTransformFeedback();gl.disable(gl.RASTERIZER_DISCARD);gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);gl.bindBuffer(gl.COPY_READ_BUFFER,b);gl.getBufferSubData(gl.COPY_READ_BUFFER,0,o);return{o,NX,NY}}
return{init,load,begin,draw,probe}})();
const loadImg=src=>new Promise((y,n)=>{const im=new Image();im.onload=()=>y(im);im.onerror=n;im.src=src});
