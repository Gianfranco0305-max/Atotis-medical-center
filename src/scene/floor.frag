varying vec3 world;
uniform float night;
uniform vec4 feet[3];
void main(){
 vec2 p=world.xz;
 vec3 paper=mix(vec3(.977,.969,.945),vec3(.027,.113,.18),night);
 float light=0.;
 float shade=0.;
 for(int i=0;i<3;i++){
   vec4 foot=feet[i];
   vec2 d=p-foot.xy;
   d.x=abs(d.x)-foot.z;
   shade+=exp(-12.*length(d*vec2(.9,1.3)))*.69*foot.w;
   shade+=exp(-dot(d,d)*2.)*.36*foot.w;
   d=p-foot.xy;
   d.x=abs(d.x-d.y*.86)-foot.z;
   float k=d.x/(.28+abs(d.y)*.17);
   float fall=exp(-abs(d.y)*.91-k*k)*foot.w;
   shade+=.24*fall;
   light+=fall*(.72+.48*cos(k*8.+float(i)*.97));
 }
 float wash=exp(-.1*dot(p,p));
 vec3 base=paper+vec3(.024,.027,.039)*wash;
 base+=light*vec3(.07,.12,.17);
 base-=min(1.0,shade)*mix(vec3(.42,.39,.33),vec3(.034,.083,.10),night);
 base+=vec3(.02,.07,.10)*night*wash;
 gl_FragColor=vec4(base,1.);
}
