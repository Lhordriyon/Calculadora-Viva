/** A receita de cada bandeira (pais.ts › bandeira): as faixas e o que vai por cima, pelas cores da paleta. */
const LINHAS = `BRA h:ggg D
CAN v:rwwr Fr
USA h:rwrwrwrwr cBw
CRI h:BwrrwB
CUB h:bwbwb tr *w1
HTI h:Br ow
PAN h:wrbw *b2
GTM v:sws og
HND h:sws *s
SLV h:bwb og
ATG h:kysw tr
TTO h:rrr /wk
GRD h:ryyr or *y
VCT v:Byyg og
KNA h:gr /yk *w
NIC h:bwb os
BLZ h:rBBBBr ow
DMA h:ggg xy or
LCA h:sss oy *k
MEX v:gwr on
JAM h:ggkkgg Xy
BHS h:cyc tk
BRB v:ByB *k
DOM h:brb xw
ARG h:sws oy
PER v:rwr
ECU h:yybr on
BOL h:ryg og
CHL h:wr cB *w1
VEN h:ybr ow
COL h:yybr
PRY h:rwb oy
URY h:wbwbwbwbw cw Oy
GUY h:ggg ty *r1
SUR h:gwrrwg *y
ESP h:ryyr Or
PRT v:ggrrr Oy
FRA v:bwr
DEU h:kry
NLD h:rwB
BEL v:kyr
CHE h:rrr qw
AUT h:rwr
GBR h:BBB Xw xw =r
IRL v:gwo
NOR h:rrr +wB
SWE h:bbb +y
FIN h:www +B
DNK h:rrr +w
ISL h:BBB +wr
LVA h:mmwmm
EST h:bkw
LTU h:ygr
POL h:wr
CZE h:wr tB
SVK h:wbr Ow
HUN h:rwg
ROU v:Byr
HRV h:rwB or
SVN h:wbr Ob
MKD h:rrr Xy oy
BGR h:wgr
GRC h:bwbwbwbwb cb *w1
CYP h:www oo
MDA v:Byr on
UKR h:by
SRB h:rBw Ow
RUS h:wbr
BLR h:rrg |w
MNE h:rrr oy
BIH v:bybb *w1
LUX h:rws
MCO h:rw =r
SMR h:ws oy
MLT v:wr *a1
AND v:byr or
ITA v:gwr
LIE h:br *y1
VAT v:yw *y6
ALB h:rrr *k
MAR h:rrr *g
DZA v:gw Lr
LBY h:rkkg Lw
EGY h:rwk oy
TUN h:rrr ow Lr
CIV v:owg
TGO h:gygyg cr *w1
NER h:owg oo
NGA v:gwg
SEN v:gyr *g
GMB h:rwbbwg
CPV h:BBBwrwB *y2
MRT h:rggggr Ly
BFA h:rg *y
BEN h:yr |g
MLI v:gyr
LBR h:rwrwrwrwr cB *w1
SLE h:gws
GIN v:ryg
SDN h:rwk tg
GNB h:yg |r *k1
CAF h:bwgy *y1
TCD v:Byr
GHA h:ryg *k
STP h:gyyg tr *k5
ETH h:gyr ob *y
ERI h:gb tr *y1
SOM h:sss *w
TZA h:gb /yk
KEN h:krrg or *w
UGA h:kyrkyr ow
RWA h:ssyg *y6
ZMB h:gggg *o6
COD h:sss /yr *y1
COG d:gyr
AGO h:rk *y
DJI h:sg tw *r1
BDI h:rgr Xw ow
BWA h:sswkwss
ZWE h:gyrkryg tw *r1
NAM h:br /wr Oy
ZAF h:rwBBwg tk =g
LSO h:bwg ok
MDG h:rg |w
COM h:ywrb tg *w1
MUS h:rbyg
SYC d:byrwg
MOZ h:gkky tr *y1
MWI h:krg or
SSD h:kwrwg tb *y1
CMR v:gry *y
GAB h:gyb
GNQ h:gwr tb
SWZ h:byrryb ok
SYR h:gwk *r
LBN h:rwwr *g
ISR h:bwwwb *b
JOR h:kwg tr *w1
IRQ h:rwk *g
IRN h:gwr or
TUR h:rrr Lw
SAU h:ggg =w
ARE h:gwk |r
BHR h:rrr |w
OMN h:wrg |r
YEM h:rwk
QAT h:mmm |w
KWT h:gwr tk
PSE h:kwg tr
IND h:owg oB
PAK h:ggg |w Lw
BGD h:GGG or
LKA h:mmm |g oy
NPL h:www tr
BTN d:yo ow
MDV h:rrr og Lw
AFG v:krg ow
UZB h:swg Lwl
KAZ h:sss oy
AZE h:brg Lw
KGZ h:rrr oy
TJK h:rwwg *y
GEO h:www xr
ARM h:rbo
TKM h:ggg |r Lw
JPN h:www or
KOR h:www or =b
PRK h:bwrrrwb Ow *r3
MNG v:rbr *y1
VNM h:rrr *y
KHM h:brrb ow
LAO h:rbbr ow
THA h:rwBBwr
MMR h:ygr *w
MYS h:rwrwrwrwr cB Lyl
SGP h:rw Lwl
IDN h:rw
PHL h:br tw *y1
BRN h:yyy /wk or
TLS h:rrr ty *w1
CHN h:rrr *y1
AUS h:BBB u *w6
NZL h:BBB u *r6
PNG d:kr *y
SLB d:gyb *w1
FJI h:sss u *w6
TUV h:sss u *y6
NRU h:ByB *w1
KIR h:rrbw oy
FSM h:lll *w
MHL h:BBB /ow *w1
WSM h:rrr cB *w1
TON h:rrr cw *r1
VUT h:rkyg tk *y1
PLW h:sss Oy`;
export const BANDEIRAS: Readonly<Record<string, string>> = Object.fromEntries(LINHAS.split('\n').map((l) => [l.slice(0, 3), l.slice(4)]));
