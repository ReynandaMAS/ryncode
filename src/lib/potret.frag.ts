/** Fragment shader: memilih karakter untuk tiap sel berdasarkan terang-gelap foto. */
export const FRAGMENT = `precision highp float;
uniform sampler2D photo,glyph;uniform vec2 res,lens;uniform vec4 box;uniform float cell,time,intro,rad,push;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec4 pic(vec2 p){vec2 u=(p-box.xy)/box.zw;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);vec4 c=texture2D(photo,u);
 float side=smoothstep(0.,.1,u.x)*smoothstep(1.,.9,u.x);return c*mix(1.,side,smoothstep(.72,.95,u.y))*smoothstep(1.,.86,u.y);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y);
 vec2 v=p-lens;float d=length(v);
 float edge=(n(p*.012+time*.35)-.5)*rad*.55;
 float in_=1.-smoothstep(rad*.62,rad,d+edge);
 float ring=exp(-pow((d-rad*.85)/(rad*.32),2.));
 vec2 q=p-normalize(v+.001)*ring*push;
 vec2 id=floor(q/cell),mid=(id+.5)*cell,f=fract(q/cell);
 vec4 c=pic(mid);
 float lum=dot(c.rgb,vec3(.3,.59,.11));
 float field=n(id*.045+vec2(time*.07,-time*.05))*n(id*.11-time*.06);
 float bg=smoothstep(.26,.62,field)*.42;
 float k=c.a>.4?clamp(pow(lum,.62)*1.12+.1,0.,1.):bg;
 k+=(h(id+floor(time*5.+h(id)*9.))-.5)*.09;
 float g0=h(id*1.7),t=clamp((intro*1.7-g0*.9-length(mid-box.xy-box.zw*.5)/res.y*.5)/.35,0.,1.);
 float pickd=t<1.?h(id+floor(time*18.)):clamp(k,0.,.999);
 float m=texture2D(glyph,vec2((floor(pickd*12.)+f.x)/12.,f.y)).r;
 vec3 ink=c.a>.4?mix(c.rgb*1.5+.05,vec3(.93,.95,1.),.12):vec3(.34,.46,.58)*(bg*1.5);
 if(c.a>.4&&lum<.13)ink=mix(vec3(.36,.49,.62),ink,lum/.13*.6)*.95;
 vec3 base=vec3(.059,.078,.102);
 vec3 col=base+ink*m*t+(c.a>.4?c.rgb*.16*t:vec3(0));
 vec4 r=pic(p-normalize(v+.001)*ring*0.);
 vec3 real=mix(mix(base,vec3(.18,.255,.325),smoothstep(1.,.35,length((p-box.xy-box.zw*vec2(.5,.45))/box.zw)*1.7)),r.rgb/max(r.a,.001),r.a);
 col=mix(col,real,in_*smoothstep(.75,1.,intro));
 gl_FragColor=vec4(col,1);}`;
