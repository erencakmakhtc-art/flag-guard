// droplet erosion on a square height field (float32 raw in/out, metres), also writes flow
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
static unsigned long long s=88172645463325252ULL;static double R(){s^=s<<13;s^=s>>7;s^=s<<17;return (s>>11)*(1.0/9007199254740992.0);}
int main(int c,char**v){int N=atoi(v[1]);long D=atol(v[2]);float cell=atof(v[3]);float*h=malloc(4L*N*N),*f=calloc(N*N,4),*hard=malloc(4L*N*N);FILE*a=fopen(v[4],"rb");fread(h,4,(long)N*N,a);fclose(a);a=fopen(v[5],"rb");fread(hard,4,(long)N*N,a);fclose(a);
 for(long i=0;i<(long)N*N;i++)h[i]/=cell;const int rad=3;float w[49];int ox[49],oy[49],bn=0;float ws=0;for(int y=-rad;y<=rad;y++)for(int x=-rad;x<=rad;x++){float d=sqrtf(x*x+y*y);if(d<=rad){ox[bn]=x;oy[bn]=y;w[bn]=1-d/(rad+.5f);ws+=w[bn++];}}for(int i=0;i<bn;i++)w[i]/=ws;
 for(long k=0;k<D;k++){float x=R()*(N-9)+4,y=R()*(N-9)+4,dx=0,dy=0,sp=1,wa=1,sed=0;for(int t=0;t<90;t++){int X=x,Y=y;float u=x-X,q=y-Y;long i=(long)Y*N+X;float a0=h[i],b=h[i+1],c0=h[i+N],d=h[i+N+1];float gx=(b-a0)*(1-q)+(d-c0)*q,gy=(c0-a0)*(1-u)+(d-b)*u,H=a0*(1-u)*(1-q)+b*u*(1-q)+c0*(1-u)*q+d*u*q;dx=dx*.08f-gx*.92f;dy=dy*.08f-gy*.92f;float l=sqrtf(dx*dx+dy*dy);if(l<1e-6)break;dx/=l;dy/=l;f[i]+=wa;float nx=x+dx,ny=y+dy;if(nx<4||ny<4||nx>N-5||ny>N-5)break;int X2=nx,Y2=ny;float u2=nx-X2,q2=ny-Y2;long j=(long)Y2*N+X2;float H2=h[j]*(1-u2)*(1-q2)+h[j+1]*u2*(1-q2)+h[j+N]*(1-u2)*q2+h[j+N+1]*u2*q2,dh=H2-H;float cap=fmaxf(-dh,.008f)*sp*wa*5.f;
   if(sed>cap||dh>0){float dep=dh>0?fminf(dh,sed):(sed-cap)*.28f;sed-=dep;h[i]+=dep*(1-u)*(1-q);h[i+1]+=dep*u*(1-q);h[i+N]+=dep*(1-u)*q;h[i+N+1]+=dep*u*q;}
   else{float e=fminf((cap-sed)*.3f*hard[i],-dh);for(int m=0;m<bn;m++)h[i+oy[m]*N+ox[m]]-=e*w[m];sed+=e;}
   sp=sqrtf(fmaxf(0,sp*sp-dh*3.f));wa*=.985f;x=nx;y=ny;}}
 // thermal: loose slopes slide
 for(int it=0;it<6;it++)for(int y=1;y<N-1;y++)for(int x=1;x<N-1;x++){long i=(long)y*N+x;const long n[4]={i-1,i+1,i-N,i+N};for(int m=0;m<4;m++){float d=h[i]-h[n[m]],T=1.5f+hard[i]*-.2f+1.2f*(1-hard[i]);if(d>T){float e=(d-T)*.2f;h[i]-=e;h[n[m]]+=e;}}}
 for(long i=0;i<(long)N*N;i++)h[i]*=cell;a=fopen(v[6],"wb");fwrite(h,4,(long)N*N,a);fclose(a);a=fopen(v[7],"wb");fwrite(f,4,(long)N*N,a);fclose(a);}
