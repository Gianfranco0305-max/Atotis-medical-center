// Display-referred colour. Sample the photographic plate through a bevel,
// then add grazing reflections from a virtual studio with long softboxes.
uniform sampler2D plate;
uniform vec2 viewport;
uniform float night;
uniform float amber;
varying vec3 eye;
varying vec3 norm;
varying vec3 world;
varying vec2 section;

float strip(float x,float c,float width) {
  float aa=min(fwidth(x)*.5,.15);
  return (1.-smoothstep(width*.60-aa,width+aa,abs(x-c)))*width/(width+.38*aa);
}
void main() {
  vec3 n=normalize(norm);
  vec3 v=normalize(eye);
  float facing=clamp(dot(n,v),0.,1.);
  vec3 r=reflect(-v,n);
  float fresnel=.048+.952*pow(1.-facing,4.);
  vec2 st=gl_FragCoord.xy/viewport;
  float u=section.x;
  vec2 offset=n.xy*vec2(.042,.065)*(1.2-facing*.74);
  vec3 through=texture2D(plate,clamp(st-offset,.002,.998)).rgb;
  vec3 ice=mix(vec3(.24,.56,.71),vec3(.94,.52,.11),amber);
  float a=r.x+r.z*.62+r.y*.32+.19*world.y+.07*world.x;
  float b=r.y-r.z*.19-.08*world.x;
  float room=.48+.23*sin(a*8.)+.16*cos(b*9.);
  float key=strip(a,.48,.18)+strip(a,.83,.035)+strip(a,-.88,.085)+strip(b,.57,.163);
  float soft=strip(b,-.32,.42)*.7+strip(a,-.44,.38)*.65;
  float absorb=.18+.5*abs(u*u)+.24*(1.-facing);
  vec3 body=through*mix(vec3(1.),ice,absorb);
  vec3 reflected=mix(vec3(.028,.097,.16),ice,room)*(1.-.4*night);
  vec3 colour=mix(body,reflected,.15+.46*(1.-facing)+.27*abs(u));
  colour+=ice*(.15+.3*night)*soft;
  colour+=vec3(.9,.98,1.)*key*(.16+.5*fresnel+.26*abs(u));
  colour+=vec3(.97,.98,1.)*(strip(u,.83,.035)+strip(u,-.76,.018))*(.21+.42*room);
  colour*=1.-.42*strip(u,-.92,.048);
  colour+=ice*pow(fresnel,2.)*.55;
  colour*=.76+.24*smoothstep(0.,.14,world.y);
  gl_FragColor=vec4(colour,1.);
}
