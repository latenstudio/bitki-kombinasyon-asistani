// Bitki veri tabanı: alanlar aşağıdaki sırayla yazılmıştır.
// Latince ad | Türkçe ad | form | iklim | ışık | su | renk | tarz | dikim aralığı (m) | yaklaşık boy (m)
// İklim: M=Marmara/geçiş, A=Akdeniz, K=Karasal, B=Karadeniz
// Işık: G=güneş, Y=yarı gölge, S=gölge. Su: az, orta, yüksek.
// Tarz: m=modern, d=doğal, a=Akdeniz, k=kırsal, s=minimalist.
const rawPlants = `
Lavandula angustifolia|Lavanta|Çalı|MAK|G|az|mor|mdaks|0.65|0.6
Salvia rosmarinus|Biberiye|Çalı|MA|G|az|mor|mdas|0.9|1.2
Salvia nemorosa|Orman adaçayı|Çok yıllık|MAKB|GY|az|mor|mdaks|0.45|0.6
Iberis sempervirens|İberis|Yer örtücü|MAK|G|az|beyaz|mdaks|0.4|0.3
Stachys byzantina|Kuzu kulağı|Yer örtücü|MAK|G|az|gümüş|mdaks|0.45|0.35
Festuca glauca|Mavi yumak|Süs otu|MAK|G|az|gümüş|mdas|0.35|0.3
Nepeta × faassenii|Kedi nanesi|Çok yıllık|MAK|G|az|mor|mdak|0.5|0.5
Achillea millefolium|Civanperçemi|Çok yıllık|MAKB|G|az|beyaz|dak|0.45|0.65
Achillea filipendulina|Sarı civanperçemi|Çok yıllık|MAK|G|az|sarı|dakm|0.6|1
Santolina chamaecyparissus|Santolina|Çalı|MA|G|az|sarı|mas|0.6|0.5
Helichrysum italicum|Ölmez çiçek|Çalı|MA|G|az|sarı|mdas|0.6|0.5
Thymus serpyllum|Sürünücü kekik|Yer örtücü|MAK|G|az|pembe|daks|0.3|0.12
Sedum album|Beyaz damkoruğu|Yer örtücü|MAK|G|az|beyaz|mdas|0.25|0.12
Hylotelephium spectabile|Güz damkoruğu|Çok yıllık|MAKB|G|az|pembe|mdks|0.45|0.5
Perovskia atriplicifolia|Rus adaçayı|Çok yıllık|MAK|G|az|mor|mdas|0.75|1.2
Gaura lindheimeri|Gaura|Çok yıllık|MA|G|az|beyaz|mdak|0.55|0.9
Echinacea purpurea|Ekinezya|Çok yıllık|MKB|G|orta|pembe|mdk|0.5|0.9
Rudbeckia fulgida|Rudbekya|Çok yıllık|MKB|GY|orta|sarı|mdk|0.5|0.8
Hemerocallis fulva|Gün zambağı|Çok yıllık|MAKB|GY|orta|turuncu|mdk|0.6|0.8
Coreopsis verticillata|Kız gözü|Çok yıllık|MAK|G|orta|sarı|mdk|0.4|0.5
Erigeron karvinskianus|Meksika papatyası|Yer örtücü|MA|GY|az|beyaz|dak|0.4|0.3
Dianthus gratianopolitanus|Kaya karanfili|Yer örtücü|MAK|G|az|pembe|daks|0.3|0.2
Phlox subulata|Sürünücü floksa|Yer örtücü|MKB|G|orta|pembe|dk|0.4|0.15
Vinca minor|Cezayir menekşesi|Yer örtücü|MKB|YS|orta|mor|mdks|0.35|0.2
Ajuga reptans|Mayasıl otu|Yer örtücü|MKB|YS|orta|mor|mdks|0.3|0.2
Pachysandra terminalis|Japon yer sarmaşığı|Yer örtücü|MB|YS|orta|beyaz|mds|0.3|0.25
Geranium macrorrhizum|Turnagagası|Yer örtücü|MAKB|GYS|orta|pembe|mdk|0.45|0.4
Bergenia cordifolia|Bergenya|Çok yıllık|MKB|YS|orta|pembe|mdks|0.5|0.45
Hosta plantaginea|Hosta|Çok yıllık|MB|YS|orta|beyaz|mds|0.75|0.6
Heuchera sanguinea|Mercan çanı|Çok yıllık|MKB|YS|orta|kırmızı|mdk|0.4|0.4
Astilbe chinensis|Astilbe|Çok yıllık|MKB|YS|yüksek|pembe|mdk|0.5|0.6
Dryopteris filix-mas|Erkek eğrelti|Çok yıllık|MKB|YS|orta|yeşil|mds|0.7|0.9
Carex oshimensis|Japon sazı|Süs otu|MB|YS|orta|yeşil|mds|0.45|0.4
Hakonechloa macra|Japon orman otu|Süs otu|MB|YS|orta|yeşil|mds|0.5|0.45
Calamagrostis × acutiflora|Kamış otu|Süs otu|MKB|GY|orta|kahve|mds|0.65|1.5
Miscanthus sinensis|Çin kamışı|Süs otu|MKB|G|orta|kahve|mdk|1.0|1.8
Panicum virgatum|Darı otu|Süs otu|MAKB|G|orta|kahve|mds|0.75|1.4
Pennisetum alopecuroides|Tilki kuyruğu|Süs otu|MAKB|G|orta|kahve|mds|0.75|0.9
Buxus sempervirens|Adi şimşir|Çalı|MKB|GYS|orta|yeşil|msk|0.8|1.5
Pittosporum tobira 'Nana'|Bodur pitosporum|Çalı|MA|GY|orta|yeşil|mas|0.9|0.8
Abelia × grandiflora|Abelya|Çalı|MA|GY|orta|beyaz|mdak|1.2|1.5
Spiraea japonica|Japon keçisakalı|Çalı|MKB|GY|orta|pembe|mdk|0.85|1
Hydrangea macrophylla|Ortanca|Çalı|MB|Y|yüksek|pembe|dk|1.2|1.5
Hydrangea paniculata|Salkım ortanca|Çalı|MKB|GY|orta|beyaz|mdk|1.5|2.2
Viburnum tinus|Defne yapraklı kartopu|Çalı|MA|GY|orta|beyaz|mdas|1.5|2
Photinia × fraseri|Alev çalısı|Çalı|MA|GY|orta|kırmızı|ms|1.5|2.5
Juniperus horizontalis|Yayılıcı ardıç|Yer örtücü|MAK|G|az|yeşil|mdas|0.9|0.3
Cotoneaster dammeri|Yayılıcı dağ muşmulası|Yer örtücü|MAKB|GY|orta|beyaz|mds|0.9|0.3
Erica carnea|Kış fundası|Yer örtücü|MKB|GY|orta|pembe|dk|0.4|0.3
Cistus × purpureus|Pembe laden|Çalı|MA|G|az|pembe|das|1.0|1
`.trim();
const plants = rawPlants.split('\n').map((r,i)=>{
 const [latin,name,type,climate,light,water,color,style,spacing,height]=r.split('|');
 return {id:i+1,latin,name,type,climate,light,water,color,style,spacing:+spacing,height:+height};
});
