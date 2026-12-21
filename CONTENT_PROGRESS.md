# Deutsch Meister — İçerik İlerleme Kaydı

Son kontrol: 20 Aralık 2026

## Hedefler ve mevcut durum

| İçerik | Hedef | Mevcut | İlerleme | Kalan |
|---|---:|---:|---:|---:|
| Global benzersiz kelime başlıkları (tüm seviyeler) | — | 4.688 | — | — |
| A1–A2 benzersiz kelime başlıkları | 5.200 | 3.932 | %75,6 | 1.268 |
| Benzersiz kalıp / ifade | 1.400 | 1.052 | %75,1 | 348 |
| Ana kelime kaynak kayıtları | — | 4.792 | — | — |
| Bu tur eklenen net yeni A1–A2 kelime | — | 120 | — | — |

### Kelimeler — alt seviyelere göre

Global benzersiz başlık sayısı artikelden bağımsız normalize edilir ve seviyeler arası tekrarlar tek kez sayılır. Güncel takip sayacı global benzersiz başlık sayısını **4.688**, A1–A2 banka sayacını **3.932** olarak gösterir. 5.200 kelimelik hedef yalnızca A1–A2 aktif bankası için izlenir; KAPITEL5 listesi ayrı tutulur. Aşağıdaki tablo uygulamadaki erişilebilir seviye kartlarını gösterir.

| Alt seviye | Erişilebilir kart |
|---|---:|
| A1.1 | 433 |
| A1.2 | 898 |
| A2.1 | 1.399 |
| A2.2 | 1.202 |
| B1.1 | 198 |
| B1.2 | 193 |
| B2.1 | 212 |
| B2.2 | 223 |
| **Toplam** | **4.758** |

WORDS + EXTRA_WORDS + EXTRA2–61 ve B_WORDS kaynaklarında toplam **4.792 ham kelime kaydı** bulunur; KAPITEL5 listesi ayrı olarak 105 kayıttır. Güncel erişilebilir seviye kartı toplamı **4.758**'dir. A1–A2 erişilebilir kart sayıları A1.1 **433**, A1.2 **898**, A2.1 **1.399** ve A2.2 **1.202** olmak üzere toplam **3.932**'dir. Global benzersiz başlık takip sayacı **4.688**, A1–A2 benzersiz başlık sayacı **3.932**'dir. **Tarihsel sayım notu:** Önceki A1–A2 takip sayacı ile erişilebilir banka arasında 21 kayıtlık fark tespit edilmişti. Bu farkın kaynak dosya düzeyindeki kök nedeni kesinleştirilemediği için hedef ilerlemesi erişilebilir aktif banka tabanından izlenmektedir; kullanıcı ilerleme kimlikleri ve Supabase şeması değiştirilmemiştir. KAPITEL5 ayrı tutulur.

### Kalıplar — alt seviyelere göre

| Alt seviye | Benzersiz kalıp |
|---|---:|
| A1.1 | 110 |
| A1.2 | 119 |
| A2.1 | 127 |
| A2.2 | 134 |
| B1.1 | 114 |
| B1.2 | 116 |
| B2.1 | 121 |
| B2.2 | 121 |
| **Toplam** | **962** |

Kalıp kaynaklarında 962 kayıt ve 962 benzersiz ifade bulunur. Tekrarlar temizlenmiş, mevcut normalizasyon kuralıyla yeniden kontrol edilmiştir.

## 2 Aralık 2026 — A1–A2 Kelime Paketi 56

- Tema: evde bakım ve onarım; el aletleri, elektrikli aletler, fayans/duvar/zemin işleri, yalıtım ve bağlantı elemanları.
- Bu tur eklenen kayıt: **60 net yeni benzersiz A1–A2 kelime**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca başlık, artikel ve cinsiyet, çoğul biçimi veya doğal tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA55 kaynaklarının tamamındaki mevcut bankalarla artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam üzerinden karşılaştırıldı. **Mevcut başlık çakışması: 0; mevcut anlam çakışması: 0; paket içi başlık ve anlam tekrarı: 0.** Aynı kavramı yineleyen adaylar çıkarıldı; örneğin mevcut Akkuschrauber, Wasserwaage, Dübel, Schutzbrille, Schleifpapier, Farbroller, Feile, Tacker, Grundierung, Sockelleiste ve Kleister kayıtları yeni kelime olarak sayılmadı.
- Net artış: global benzersiz başlık **4.268 → 4.328**; A1–A2 benzersiz başlık **3.512 → 3.572**. 5.200 hedefinde ilerleme **%68,7**, kalan **1.628**.
- Ana kelime kaynak kayıtları **4.372 → 4.432**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **4.338 → 4.398**; A1–A2 erişilebilir kart toplamı **3.512 → 3.572**. Alt seviye artışları A1.2 **+15**, A2.1 **+25**, A2.2 **+20**.
- EXTRA56_WORDS, index.html script yükleme zincirine ve ana DB havuzuna EXTRA55_WORDS sonrasına eklendi. Önceki kayıt sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine Paket 56 eklendi; kabuk önbelleği **v78 → v79** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; normalize başlık/anlam tekilliği 60/60; mevcut bankalarla 0 başlık ve 0 anlam çakışması; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul veya tekil kullanım notu; Almanca örnek ve Türkçe çeviri; HTML script/DB entegrasyonu; Service Worker varlık/sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 2 Aralık 2026 — A1–A2 Kelime Paketi 52

- Tema: okul ve öğrenme; okul malzemeleri, sınıf ve özel derslikler, okul organizasyonu, eğitim türleri, öğrenme çalışmaları, yazı ve noktalama.
- Bu tur eklenen kayıt: **60 net yeni benzersiz kelime**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren Almanca başlık, ayrı artikel ve cinsiyet alanı, çoğul biçimi veya doğal tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA51 kaynaklarının tamamıyla artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam üzerinden karşılaştırıldı. **Mevcut başlık çakışması: 0; mevcut anlam çakışması: 0; paket içi başlık ve anlam tekrarı: 0.** Yakın anlamlı adaylar ayrıca gözden geçirildi; örneğin okul çantası/der Ranzen, sınıf gezisi/die Klassenfahrt, okul bahçesi/der Schulhof ve sınıf sunumu/die Präsentation gibi mevcut kavramlar yeni kelime olarak sayılmadı.
- Net artış: global benzersiz başlık **4.028 → 4.088**; A1–A2 benzersiz başlık **3.272 → 3.332**. 5.200 hedefinde ilerleme **%64,1**, kalan **1.868**.
- Ana kelime kaynak kayıtları **4.132 → 4.192**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **4.098 → 4.158**; A1–A2 erişilebilir kart toplamı **3.272 → 3.332**. Alt seviye artışları A1.2 **+15**, A2.1 **+25**, A2.2 **+20**.
- EXTRA52_WORDS, index.html script yükleme zincirine ve ana DB havuzuna EXTRA51_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket 52 eklendi; kabuk önbelleği **v74 → v75** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul veya tekil kullanım notu; Almanca örnek ve Türkçe çeviri; paket JavaScript veri yapısı; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 2 Aralık 2026 — A1–A2 Kelime Paketi 51

- Tema: düğün ve evlilik, aile kutlamaları, yıldönümleri, halk festivalleri, panayır/lunapark ve takvimdeki özel günler.
- Bu tur eklenen kayıt: **60 net yeni benzersiz kelime**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren Almanca başlık, ayrı artikel ve cinsiyet alanı, çoğul biçimi veya doğal tekil/çoğul kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS ve EXTRA_WORDS–EXTRA50 kaynaklarının tamamındaki mevcut bankalarla normalize başlık ve Türkçe anlam üzerinden kontrol edildi. **Mevcut başlık çakışması: 0; mevcut anlam çakışması: 0; paket içi başlık ve anlam tekrarı: 0.** die Hochzeit KAPITEL5'te bulunduğu için çıkarıldı; der Jahrmarkt ise die Kirmes ile yakın anlamlı olduğundan ayrıca kelime gibi sayılmadı. Farklı kavram olan der Hochzeitsgast ve das Fahrgeschäft pakette kullanıldı.
- Net artış: global benzersiz başlık **3.968 → 4.028**; A1–A2 benzersiz başlık **3.212 → 3.272**. 5.200 hedefinde ilerleme **%62,9**, kalan **1.928**.
- Ana kelime kaynak kayıtları **4.072 → 4.132**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **4.038 → 4.098**; A1–A2 erişilebilir kart toplamı **3.212 → 3.272**. Alt seviye artışları A1.2 **+15**, A2.1 **+25**, A2.2 **+20**.
- EXTRA51_WORDS, index.html script yükleme zincirine ve ana DB havuzuna EXTRA50_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket 51 eklendi; kabuk önbelleği **v73 → v74** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul veya tekil kullanım notu; Almanca örnek ve Türkçe çeviri; paket JSON/veri yapısı; HTML script/DB entegrasyonu; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 2 Aralık 2026 — A1–A2 Kelime Paketi 50

- Tema: hava olayları ve meteorolojik ölçümler, iklim dönemleri, kıyı/dağ/orman coğrafyası, doğal afetler ve çevre koruma.
- Bu tur eklenen kayıt: **60 net yeni benzersiz kelime**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren Almanca başlık, açık cinsiyet alanı, çoğul biçimi veya doğal tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA49 kaynaklarının tamamındaki **4.012 ana banka kaydı** ile karşılaştırıldı. Artikelden bağımsız normalize başlık ve normalize Türkçe anlam eşleşmesinde mevcut banka çakışması **0**; paket içi başlık tekrarı **0**, anlam tekrarı **0**. Yakın anlamlı adaylar ayrıca gözden geçirildi; aynı hava olayı, coğrafi oluşum veya çevre kavramını farklı adlarla yineleyenler pakete alınmadı.
- Net artış: global benzersiz başlık **3.908 → 3.968**; A1–A2 benzersiz başlık **3.152 → 3.212**. 5.200 hedefinde ilerleme **%61,8**, kalan **1.988**.
- Ana kelime kaynak kayıtları **4.012 → 4.072**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **3.978 → 4.038**; A1–A2 erişilebilir kart toplamı **3.152 → 3.212**. Alt seviye artışları A1.2 **+15**, A2.1 **+25**, A2.2 **+20**.
- `EXTRA50_WORDS`, `index.html` script yükleme zincirine ve ana `DB` havuzuna EXTRA49_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket 50 eklendi; kabuk önbelleği **v72 → v73** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul veya tekil kullanım notu; Almanca örnek ve Türkçe çeviri; paket JavaScript veri yapısı; HTML script/DB entegrasyonu; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 49

- Tema: doktor ziyareti, klinik bölümleri, muayene ve laboratuvar testleri, ilk yardım, doğum/yenidoğan bakımı, acil sağlık durumları ve ilaç bilgisi.
- Bu tur eklenen kayıt: **60 net yeni kelime**; seviye dağılımı A1.2 **9**, A2.1 **27**, A2.2 **24**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren Almanca başlık, çoğul biçimi veya doğal tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA48 kaynaklarının tamamındaki **3.952 ana banka kaydı** ile karşılaştırıldı. Artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam eşleşmesinde mevcut banka çakışması **0**; paket içi başlık tekrarı **0**, anlam tekrarı **0**. Yakın anlamlı adaylar ayrıca gözden geçirildi; aynı kavramı farklı adlarla yineleyen veya yalnızca bir sözcüğün cinsiyet/çekim biçimi olanlar pakete alınmadı.
- Net artış: global benzersiz başlık **3.848 → 3.908**; A1–A2 benzersiz başlık **3.092 → 3.152**. 5.200 hedefinde ilerleme **%60,6**, kalan **2.048**.
- Ana kelime kaynak kayıtları **3.952 → 4.012**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **3.918 → 3.978**; A1–A2 erişilebilir kart toplamı **3.092 → 3.152**. Alt seviye artışları A1.2 **+9**, A2.1 **+27**, A2.2 **+24**.
- `EXTRA49_WORDS`, `index.html` script yükleme zincirine ve ana `DB` havuzuna EXTRA48_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, mevcut ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket 49 eklendi; kabuk önbelleği **v71 → v72** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 9/27/24; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; paket JavaScript veri yapısı; HTML script/DB entegrasyonu; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 48

- Tema: günlük dijital cihazlar, internet arayüzü, e-posta, dosya yönetimi, yazdırma, mobil bağlantı, televizyon ve oyun.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren Almanca başlık, çoğul biçimi veya doğal tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS ve EXTRA_WORDS–EXTRA47 kaynaklarının tamamındaki **3.892 ana banka kaydı** ile karşılaştırıldı. Artikelden bağımsız normalize başlık ve Türkçe anlam eşleşmesinde eklenen 60 kayıtta mevcut banka çakışması **0**; paket içi başlık tekrarı **0**, anlam tekrarı **0**. Yakın anlam denetiminde `die Bildschirmauflösung` mevcut `die Auflösung` ile, `die Audioaufnahme` ise mevcut `die Tonaufnahme` ile örtüştüğü için paketten çıkarıldı. Bunların yerine farklı anlamlı `die Bildwiederholrate` ve `der Internetanbieter` eklendi.
- Net artış: global benzersiz başlık **3.788 → 3.848**; A1–A2 benzersiz başlık **3.032 → 3.092**. 5.200 hedefinde ilerleme **%59,5**, kalan **2.108**.
- Ana kelime kaynak kayıtları **3.892 → 3.952**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir alt seviye kartları A1.1 **433**, A1.2 **688**, A2.1 **1.034**, A2.2 **937**, B1.1 **198**, B1.2 **193**, B2.1 **212**, B2.2 **223**; toplam **3.918** karttır. A1–A2 erişilebilir kart toplamı **3.092**'dir.
- Uygulama entegrasyonu: `vocabulary-expansion-48.js` HTML script zincirine ve ana `DB` havuzuna eklendi. Mevcut kelime ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket 48 eklendi; kabuk önbelleği v70 → **v71** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; paket JavaScript veri yapısı; HTML script etiketi ve `DB` entegrasyon bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 47

- Tema: sürüş eğitimi, araç içi bölümler, yol türleri, araç parçaları ve bakımı, park/yakıt, trafik kuralları, arıza ve hasar süreçleri.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca başlık ve artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, doğal ve seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, B_WORDS ve EXTRA_WORDS–EXTRA46 kaynaklarının tamamıyla artikelden bağımsız normalize başlık ve normalize Türkçe anlam üzerinden kontrol edildi. KAPITEL5'in ayrı 105 kayıtlık listesi de başlık/anlam kontrolüne dahil edildi. Mevcut bankalarla çakışma **0**; paket içi normalize başlık tekrarı **0**, anlam tekrarı **0**. Yakın anlamlı adaylar ayrıca incelendi; aynı araç parçasını veya trafik kavramını farklı adlarla yineleyenler dışarıda bırakıldı.
- Net artış: global benzersiz başlık **3.728 → 3.788**; A1–A2 banka benzersiz başlığı **2.972 → 3.032**. 5.200 hedefinde ilerleme **%58,3**, kalan **2.168**.
- **Sayım düzeltmesi:** Önceki A1–A2 takip sayacı **2.993**, erişilebilir A1–A2 kart toplamı ise **2.972** idi. Kaynağı güvenilir biçimde eşleştirilemeyen 21 kayıtlık farkın hedefi şişirmemesi için A1–A2 hedef sayacı, bu paketten önce erişilebilir banka tabanı olan **2.972**'ye yeniden bazlandı. Global sayaç, bu 21 kaydın global kapsamdaki karşılığına dair yeterli kanıt olmadığından **3.728** olarak korundu. KAPITEL5 ayrı tutulur. Bu raporlama düzeltmesi kullanıcı ilerleme kimliklerini veya Supabase şemasını değiştirmez; tarihsel farkın kaynak dosya düzeyindeki kök nedeni ayrıca doğrulanmış değildir.
- Ana kelime kaynak kayıtları **3.832 → 3.892**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **3.798 → 3.858**; A1–A2 erişilebilir kart toplamı **2.972 → 3.032**. Alt seviye artışları A1.2 **+15**, A2.1 **+25**, A2.2 **+20**.
- `EXTRA47_WORDS`, index.html script yükleme zincirine ve ana DB dizisine EXTRA46_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 47. paket eklendi; kabuk önbelleği **v69 → v70** yükseltildi.
- Statik/sentetik kontroller: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve anlam tekilliği; mevcut bankalar ve KAPITEL5 ile 0 çakışma; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; JavaScript veri yapısı; index script/DB entegrasyonu; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 46

- Tema: acil durumlar, yangın güvenliği, kaza ve trafik güvenliği, kurtarma hizmetleri ve doğal afet hazırlığı.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **12**, A2.1 **24**, A2.2 **24**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta Almanca başlık ve artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, doğal ve seviyeye uygun Almanca örnek, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA45 kaynaklarının tamamıyla artikelden bağımsız normalize başlık ve normalize Türkçe anlam üzerinden kontrol edildi. Son pakette mevcut bankalarla tam başlık/anlam çakışması **0**; paket içi normalize başlık ve anlam tekrarı **0**. Yakın anlamlı adaylar ayrıca incelendi; aynı cihazı, uyarıyı veya kurtarma kavramını farklı adlarla yineleyenler pakete alınmadı.
- Net artış: takip edilen global benzersiz başlık sayacı **3.668 → 3.728**; A1–A2 benzersiz başlık sayacı **2.933 → 2.993**. Bu tur net yeni A1–A2 kelime **+60**. 5.200 hedefinde takip sayacına göre ilerleme **%57,6**, kalan **2.207**. A1–A2 kümülatif sayımındaki 21 kartlık tarihsel tutarsızlık yukarıdaki notta açıklandı; bu turun +60 artışı ayrı ve doğrulanmış durumdadır.
- Ana kelime kaynak kayıtları **3.772 → 3.832**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **3.738 → 3.798**; A1–A2 erişilebilir kart toplamı **2.912 → 2.972**. Alt seviye artışları A1.2 **+12**, A2.1 **+24**, A2.2 **+24**.
- `EXTRA46_WORDS`, index.html script yükleme zincirine ve ana DB dizisine EXTRA45_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 46. paket eklendi; kabuk önbelleği **v68 → v69** yükseltildi.
- Statik/sentetik kontroller: 60 kayıt; seviye dağılımı 12/24/24; 60/60 normalize başlık ve anlam tekilliği; mevcut bankalarla 0 tam çakışma; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; JavaScript veri yapısı; index script/DB entegrasyonu; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 45

- Tema: spor ekipmanları ve koruyucu giysiler, jimnastik aletleri, antrenman, atletizm, yüzme ve futbol terimleri.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca başlık ve artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, doğal ve seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA44 kaynaklarının tamamıyla artikelden bağımsız normalize başlık ve Türkçe anlam üzerinden karşılaştırıldı. Seçilen 60 kayıtta mevcut bankalarla başlık/anlam çakışması **0**; paket içi normalize başlık ve anlam tekrarı **0**. Yakın anlamlı veya aynı spor ekipmanını farklı adlarla yineleyen adaylar dışarıda bırakıldı.
- Net artış: global benzersiz başlık **3.608 → 3.668**; A1–A2 benzersiz başlık **2.873 → 2.933**. Bu tur net yeni A1–A2 kelime **+60**. 5.200 hedefinde ilerleme **%56,4**, kalan **2.267**.
- Ana kelime kaynak kayıtları **3.712 → 3.772**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir alt seviye kartları A1.2 **631 → 646**, A2.1 **935 → 960**, A2.2 **853 → 873**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı **2.852 → 2.912**; tüm seviyelerde erişilebilir kart toplamı **3.678 → 3.738**.
- `EXTRA45_WORDS`, index.html script yükleme zincirine ve ana DB dizisine EXTRA44_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 45. paket eklendi; kabuk önbelleği **v67 → v68** yükseltildi.
- Statik/sentetik kontroller: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; JavaScript sözdizimi; index script/DB entegrasyonu; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 44

- Tema: bahçe işleri, bitki yetiştirme, çiçekler, meyve/sebze bahçesi, bahçe donanımı ve hasat.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca başlık ve artikel, çoğul biçim veya tekil/plural kullanımı notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA43 kaynaklarının tamamıyla artikelden bağımsız normalize başlık ve Türkçe anlam üzerinden kontrol edildi. Seçilen 60 kayıtta mevcut bankalarla başlık/anlam çakışması **0**; paket içinde normalize başlık ve anlam tekrarı **0**. Yakın anlamlı adaylar ayrıca gözden geçirildi; aynı bahçe aracı, saksı türü veya bakım işlemini farklı adlarla yineleyen adaylar pakete alınmadı.
- Net artış: global benzersiz başlık **3.548 → 3.608**; A1–A2 benzersiz başlık **2.813 → 2.873**. Bu tur net yeni A1–A2 kelime **+60**. 5.200 hedefinde ilerleme **%55,3**, kalan **2.327**.
- Kaynak dosyaları yeniden sayıldığında, önceki ilerleme notunda 10 fazla raporlanan ham kayıt düzeltildi: Paket 43 öncesi gerçek kaynak kayıt sayısı **3.592**, Paket 43 sonrasında **3.652**; Paket 44 sonrasında **3.712** oldu. KAPITEL5 105 kayıt olarak ayrı tutulur. Erişilebilir alt seviye kartları A1.2 **616 → 631**, A2.1 **910 → 935**, A2.2 **833 → 853**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı **2.792 → 2.852**; tüm seviyelerde erişilebilir kart toplamı **3.618 → 3.678**.
- EXTRA44_WORDS, index.html yükleme zincirine ve ana DB dizisine EXTRA43_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 44. paket eklendi; kabuk önbelleği **v66 → v67** yükseltildi.
- Statik/sentetik kontroller: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; paket JavaScript sözdizimi; index yükleme/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 40

- Tema: müzik aletleri, müzik toplulukları, müzik eğitimi, nota okuma, müzik teorisi ve ses ekipmanları.
- Son paket 60 kayıt içerir; seviye dağılımı A1.2 **10**, A2.1 **25**, A2.2 **25**. B1–B2 için yeni içerik üretilmedi.
- Son kalite turunda çok sözcüklü nota değerleri olan iki aday, tekil sözlük başlıklarıyla değiştirildi: `die Klaviertaste` ve `der Gitarrenständer`. Böylece 60 kaydın tamamı tekil kelime başlığıdır.
- Net artış: global benzersiz başlık **3.324 → 3.384**; A1–A2 benzersiz başlık **2.589 → 2.649**. 5.200 hedefinde ilerleme **%50,9**, kalan **2.551**.
- Service Worker kabuk önbelleği **v62 → v63** yükseltildi; 40. paket uygulama yükleme ve çevrimdışı varlık listesinde yer alır.
- Paket alanları, örnek/çeviri doluluğu, başlık ve anlam tekilliği ile uygulama entegrasyonu statik olarak kontrol edildi. Gerçek tarayıcı, mobil cihaz ve Supabase E2E testi yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 41

- Tema: banka işlemleri, hesap güvenliği, krediler ve faiz, ödeme/fatura terimleri, ücret ve vergi, sigorta ve tasarruf.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **9**, A2.1 **26**, A2.2 **25**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, doğal A2 düzeyinde Almanca örnek, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA40 kaynaklarının tamamıyla normalize başlık ve Türkçe anlam bazında karşılaştırıldı. Seçilen 60 kayıtta mevcut bankalarla çakışma **0**; paket içi normalize başlık ve anlam tekrarı **0**. Yakın anlamlı adaylar (nakit çekme/para yatırma, kartla/nakit ödeme, cüzdan türleri, makbuz ve ödeme kanıtı, aynı vergi/sigorta kavramının eş adları) pakete alınmadı.
- Net artış: global benzersiz başlık **3.384 → 3.444**; A1–A2 benzersiz başlık **2.649 → 2.709**. Bu tur net yeni A1–A2 kelime **+60**. 5.200 hedefinde ilerleme **%52,1**, kalan **2.491**.
- Ham ana kaynak kayıtları yeniden sayımla **3.488 → 3.548**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.2 **582 → 591**, A2.1 **839 → 865**, A2.2 **774 → 799**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı **2.628 → 2.688**; tüm seviyelerde erişilebilir kart toplamı **3.454 → 3.514**.
- `EXTRA41_WORDS`, ana DB dizisine `EXTRA40_WORDS` sonrasına eklendi. Önceki kelime sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 41. paket eklendi; kabuk önbelleği **v63 → v64** yükseltildi.
- Statik/sentetik kontroller: 60/60 kayıt; 9/26/25 seviye dağılımı; 60/60 normalize başlık ve anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; JavaScript sözdizimi; HTML script dengesi ve DB bağlantısı; Service Worker varlık/sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 42

- Tema: posta hizmetleri ve adresler, paket teslimatı, çevrim içi siparişler, ambalaj, iadeler ve gümrük işlemleri.
- Bu tur eklenen kayıt: **44**; seviye dağılımı A1.2 **10**, A2.1 **20**, A2.2 **14**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek, Türkçe çeviri ve tema alanı bulunur.
- Eklenmeden önce WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA41 kaynaklarının tamamı artikelden bağımsız normalize başlık ve Türkçe anlam üzerinden tarandı. Seçilen 44 kayıtta mevcut bankalarla başlık/anlam çakışması **0**; paket içi normalize başlık ve anlam tekrarı **0**. Aynı teslimat/teslim alma kavramını farklı adlarla yineleyen adaylar pakete alınmadı.
- Net artış: global benzersiz başlık **3.444 → 3.488**; A1–A2 benzersiz başlık **2.709 → 2.753**. Bu tur net yeni A1–A2 kelime **+44**. 5.200 hedefinde ilerleme **%52,9**, kalan **2.447**.
- Ana kelime kaynak kayıtları **3.548 → 3.592**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.2 **591 → 601**, A2.1 **865 → 885**, A2.2 **799 → 813**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı **2.688 → 2.732**; tüm seviyelerde erişilebilir kart toplamı **3.514 → 3.558**.
- `EXTRA42_WORDS`, ana DB dizisine `EXTRA41_WORDS` sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 42. paket eklendi; kabuk önbelleği **v64 → v65** yükseltildi.
- Statik/sentetik kontroller: 44 kayıt; seviye dağılımı 10/20/14; 44/44 normalize başlık ve anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; paket JavaScript sözdizimi; index yükleme/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 1 Aralık 2026 — A1–A2 Kelime Paketi 43

- Tema: sahil yaşamı, plaj tatili, yüzme ve su güvenliği, deniz/kıyı coğrafyası ve temel tekne türleri.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA42 kaynaklarıyla artikelden bağımsız normalize başlık ve Türkçe anlam üzerinden kontrol edildi. Seçilen 60 kayıtta mevcut bankalarla başlık/anlam çakışması **0**; paket içinde normalize başlık ve anlam tekrarı **0**. Yakın anlamlı terimler ayrı kelime gibi sayılmadı; cankurtaran ile yüzme alanı gözetimi, plaj koltuğu ile şezlong, yüzme iskelesi ile tekne iskelesi ve gelgitin genel adı ile alçak/yüksek gelgit ayrıştırıldı.
- Net artış: global benzersiz başlık **3.488 → 3.548**; A1–A2 benzersiz başlık **2.753 → 2.813**. Bu tur net yeni A1–A2 kelime **+60**. 5.200 hedefinde ilerleme **%54,1**, kalan **2.387**.
- Ana kelime kaynak kayıtları **3.592 → 3.652**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.1 **433**, A1.2 **601 → 616**, A2.1 **885 → 910**, A2.2 **813 → 833**; A1–A2 erişilebilir kart toplamı **2.732 → 2.792**; tüm seviyelerde erişilebilir kart toplamı **3.558 → 3.618**.
- EXTRA43_WORDS, index.html yükleme zincirine ve ana DB dizisine EXTRA42_WORDS sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 43. paket eklendi; kabuk önbelleği **v65 → v66** yükseltildi.
- Statik/sentetik kontroller: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; paket JavaScript yükleme/sözdizimi; HTML script ve DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 30 Kasım 2026 — A1–A2 Kelime Paketi 39

- Tema: hayvanat bahçesi, vahşi hayvanlar, deniz canlıları, doğal yaşam alanları ve türlerin korunması.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca başlık ve artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA38 kaynaklarının tamamıyla karşılaştırıldı. Artikelden bağımsız normalize Almanca başlık ve Türkçe anlam denetiminde son 60 kayıtta mevcut bankalarla çakışma yok; paket içinde de 60/60 başlık ve anlam tekil. Ön kontrolde mevcut bankalarda bulunan `der Löwe`, `der Elefant`, `die Schildkröte`, `der Tierpfleger`, `das Gehege`, `die Fütterung`, `der Schnabel`, `die Feder`, `die Pfote`, `der Schwanz` ve `die Kralle` yeni kelime olarak sayılmadı.
- Net artış: global benzersiz kelime **3.264 → 3.324**; A1–A2 benzersiz kelime **2.529 → 2.589**. Bu tur net yeni A1–A2 kelime **+60**. 5.200 hedefinde ilerleme **%49,8**, kalan **2.611**.
- Ana kelime kaynak kayıtları **3.368 → 3.428**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.2 **557 → 572**, A2.1 **789 → 814**, A2.2 **729 → 749**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı **2.508 → 2.568**; tüm seviyelerde erişilebilir kart toplamı **3.334 → 3.394**.
- `index.html` yükleme zincirine ve ana `DB` havuzuna `EXTRA39_WORDS`, `EXTRA38_WORDS` sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 39. paket eklendi; kabuk önbelleği **v61 → v62** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; JSON veri yapısı; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 30 Kasım 2026 — A1–A2 Kelime Paketi 38

- Tema: evcil hayvan bakımı, beslenme, veteriner sağlığı, güvenli gezdirme, hayvan sahiplendirme ve küçük ev hayvanları.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca başlık ve artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, doğal ve seviyeye uygun Almanca örnek, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, KAPITEL5, B_WORDS ve EXTRA_WORDS–EXTRA37 kaynaklarının tamamıyla karşılaştırıldı. Artikelden bağımsız normalize Almanca başlık ve Türkçe anlam denetiminde seçilen 60 kayıtta mevcut bankalarla çakışma yok; paket içinde de 60/60 başlık ve anlam tekil. Yakın anlamlı adaylar ayrıca gözden geçirildi; aynı kavramı farklı hayvan adıyla yineleyen ve yalnızca çekim biçimi olan adaylar pakete alınmadı.
- Net artış: global benzersiz kelime **3.204 → 3.264**; A1–A2 benzersiz kelime **2.469 → 2.529**. Bu tur net yeni A1–A2 kelime **+60**. 5.200 hedefinde ilerleme **%48,6**, kalan **2.671**.
- Ana kelime kaynak kayıtları **3.308 → 3.368**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.2 **542 → 557**, A2.1 **764 → 789**, A2.2 **709 → 729**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı **2.448 → 2.508**; tüm seviyelerde erişilebilir kart toplamı **3.274 → 3.334**.
- `index.html` yükleme zincirine ve ana `DB` havuzuna `EXTRA38_WORDS`, `EXTRA37_WORDS` sonrasına eklendi. Önceki kelime kayıtlarının sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine 38. paket eklendi; kabuk önbelleği **v60 → v61** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 30 Kasım 2026 — A1–A2 Kelime Paketi 37

- Tema: doğa yürüyüşü, kampçılık, dağ coğrafyası, açık hava güvenliği ve tırmanış.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **8**, A2.1 **32**, A2.2 **20**.
- Her kayıtta doğru Almanca başlık ve artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, doğal Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Eklenmeden önce WORDS, B_WORDS, EXTRA_WORDS–EXTRA36 ve KAPITEL5 ile artikelden bağımsız normalize başlık ve Türkçe anlam kontrolü yapıldı. Paket içi tekrar, mevcut başlık çakışması ve normalize anlam çakışması: **0**. Yakın anlamlı adaylar da gözden geçirildi; aynı kavramı yineleyen adaylar pakete alınmadı.
- Kaynak kayıtları **3.248 → 3.308**; bu tur net yeni A1–A2 benzersiz kelime **+60**.
- Güncel global benzersiz başlık **3.204**; A1–A2 benzersiz başlık **2.469 / 5.200 (%47,5)**; A1–A2 hedefinde kalan **2.731**.
- EXTRA37_WORDS, ana DB dizisine EXTRA36_WORDS sonrasına eklendi; mevcut kelime ilerleme kimliklerinin sırası korunuyor.
- Service Worker önbelleği **v59 → v60** yükseltildi ve 37. paket çevrimdışı varlık listesine eklendi.
- Paket alanları, 8/32/20 seviye dağılımı, artikel, çoğul, örnek cümle, Türkçe çeviri, tema, başlık/anlam tekilliği ve uygulama entegrasyon kontrolleri başarılı.
- Gerçek tarayıcı, mobil cihaz ve Supabase E2E testi bu turda yapılmadı.

## 30 Kasım 2026 — A1–A2 Kelime Paketi 36

- Tema: kişisel bakım, saç bakımı ve şekillendirme, tıraş, kozmetik, tırnak bakımı ve lens/gözlük bakımı.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **12**, A2.1 **28**, A2.2 **20**.
- Her kayıtta Almanca başlık ve artikel, çoğul biçim veya tekil kullanım notu, Türkçe anlam, doğal Almanca örnek cümle, Türkçe çeviri ve tema alanı dolduruldu.
- Eklenmeden önce WORDS, B_WORDS, EXTRA_WORDS–EXTRA35 ve KAPITEL5 ile artikelden bağımsız normalize başlık ve Türkçe anlam kontrolü yapıldı. Paket içinde ve mevcut bankalarda çakışma: **0**.
- Kaynak kayıtları **3.188 → 3.248**; bu tur net yeni A1–A2 benzersiz kelime **+60**.
- Güncel global benzersiz başlık **3.144**; A1–A2 benzersiz başlık **2.409 / 5.200 (%46,3)**; A1–A2 hedefinde kalan **2.791**.
- Uygulama yükleme zincirine EXTRA36_WORDS eklendi; DB dizisine yalnızca sona eklenerek mevcut kelime ilerleme kimliklerinin sırası korundu.
- Service Worker önbelleği v58 → v59 yükseltildi ve 36. paket çevrimdışı varlık listesine eklendi.
- Paket alanları, seviye dağılımı, başlık/anlam tekilliği, örnek ve çeviri doluluğu ile uygulama entegrasyon kontrolleri başarılı.
- Gerçek tarayıcı, mobil cihaz ve Supabase E2E testi bu turda yapılmadı.

### Kalıplar — alt seviyelere göre

| Alt seviye | Benzersiz kalıp |
|---|---:|
| A1.1 | 110 |
| A1.2 | 119 |
| A2.1 | 127 |
| A2.2 | 134 |
| B1.1 | 114 |
| B1.2 | 116 |
| B2.1 | 121 |
| B2.2 | 121 |
| **Toplam** | **962** |

Kalıp kaynaklarında 962 kayıt ve 962 benzersiz ifade bulunur. Tekrarlar temizlenmiş, mevcut normalizasyon kuralıyla yeniden kontrol edilmiştir.

## İçerik kalite kuralları

- Yeni kelimeler mevcut bankalara karşı kontrol edilir; artikel farkı tek başına yeni kelime sayılmaz.
- İsimlerde doğru artikel korunur; yazma alıştırmasında önce artikel seçilir, sonra yalnızca isim yazılır.
- Çekimli biçimler, ayrı öğretilen sözlüksel birimler olmadıkça yeni başlık olarak sayılmaz.
- Her yeni kalıpta Türkçe karşılık ve Almanca örnek cümle bulunur.
- CEFR yerleşimleri pedagojik tahmindir; resmî Goethe-Institut onayı iddiası değildir.

## Teknik doğrulama

- Uygulama içi JavaScript sözdizimi kontrolü: başarılı.
- Yeni kelime ve kalıp dosyalarının HTML yükleme zincirine bağlandığı doğrulandı.
- Artikel-önce-yazma akışı, `deutsch_meister_v1` yerel ilerleme anahtarı ve Supabase kimlik doğrulama/kayıt kodu korundu.
- Tarayıcıda uçtan uca, mobil cihazda ve gerçek Supabase oturumuyla test henüz yapılmadı.

## Yayın durumu

- Çalışma dalı: `content-expansion-2026-11`
- PR: https://github.com/monurc80/deutsch-meister/pull/1
- Dal, `main` dalından ayrışmış durumdadır; PR incelemesi açık tutulmaktadır.
- PR açık; birleştirme ve GitHub Pages yayını yapılmadı.

## 24 Kasım kalite kontrolü

- `vocabulary-expansion-16.js` içindeki 110 kayıt önceki kelime bankalarıyla yeniden karşılaştırıldı; yinelenen başlık kalmadı.
- `Salzkartoffel` artikel/tekil kullanımı düzeltilerek doğal çoğul biçim `die Salzkartoffeln` yapıldı.
- Önceki bankada zaten bulunan `Feierabend` ve `Verein` kayıtları, benzersiz `Mittagspause` ve `Kantine` kayıtlarıyla değiştirildi.
- Güncellenen kelime dosyasının JavaScript sözdizimi ve zorunlu alan kontrolleri başarılı.
- Kelime hedef sayısı değişmedi; düzeltmeler mevcut 110 kaydın niteliğini artırdı.
- Kalıp bankasındaki 18 yinelenen ifade farklı ve bağlama uygun cümlelerle değiştirildi; tüm 962 kayıtta benzersiz ifade, Türkçe karşılık ve Almanca örnek cümle kontrolü başarılı.
- A2.2 seviyesindeki iade süreci örnek cümlesinde soru kelime dizilişi düzeltildi; ilgili 23 kayıt yeniden ayrıştırıldı ve zorunlu alan kontrolü başarılı.
- A2 dilbilgisi paketinde Perfekt alıştırmasının öznesi belirsiz `Sie` yerine `Maria` yapıldı; `wenn` alıştırmasının ipucu, boşluğun ana cümledeki fiil konumunu ölçtüğünü doğru açıklayacak şekilde düzeltildi.
- A1.1–A2.2 paketinde 20 ders, 24 dilbilgisi alıştırması, 16 diyalog ve 8 okuma metninin veri yapısı, zorunlu alanları ve grup sayıları doğrulandı.
- A1–A2 ders alıştırmaları genel denetiminde iki boşluklu `anrufen` sorusunun tek yanıt alanında `rufe ... an` beklediği saptandı. Soru tek boşluğa indirildi ve cevap `rufe` olarak düzeltildi; uygulamanın birebir normalize edilmiş yanıt kontrolüyle uyumu doğrulandı.
## 25 Kasım A1–A2 kelime kartı kalite kontrolü

- `vocabulary-expansion-16.js` içindeki 110 kelimenin tamamına, kelimeyi doğal bağlamda kullanan Almanca örnek cümle eklendi. Bu örnekler Yeni Kelimeler ve tekrar kartlarında görüntülenip seslendirilebilir.
- 15 Türkçe karşılık daha kesin ve ayırt edici hâle getirildi; özellikle `Kenntnis`–`Fähigkeit`, `Tatsache`, `Selbstständigkeit`, `Rücksichtnahme` ve `Wahrnehmung` anlamları netleştirildi.
- Dosya JavaScript sözdizimi, 110 kayıt sayısı, dört A1–A2 alt seviyesi, zorunlu alanlar ve örnek cümlelerin hedef kelimeyi içermesi bakımından yeniden doğrulandı.
- İlk geniş taramada 18 yinelenen başlık raporlanmıştı; alt-seviye bazlı yeniden denetim bu sayının eksik olduğunu gösterdi. Aynı alt seviyede 19 tekrar grubu (20 fazla kayıt) doğrulandı. Farklı alt seviyelerdeki tekrarlar ayrı öğrenme basamakları olabileceği için bu temizlik kapsamına alınmadı.
- Kelime başlığı toplamı değişmedi; bu geliştirme yeni kelime değil, mevcut kartların örnek ve anlam kalitesini artırır.


## 25 Kasım A1–A2 soru netliği denetimi

- Tek yanıt alanında birebir cevap kontrolü yapılan ders ve dil bilgisi soruları, birden fazla makul cevaba açık olmaması için yeniden düzenlendi.
- Olumsuzluk sorularına `sondern` karşıtlığı, artikel/iyelik sorularına temel biçim ipucu, modal fiil sorusuna `dürfen` fiil ipucu eklendi.
- Dativ ve yer bildiren edat sorularında hedeflenen belirli artikelin cinsiyeti belirtildi; zaman ve sıfat sorularında hedeflenen fiil/temel sıfat açıkça verildi.
- `a1-a2-completion.js` yeniden ayrıştırıldı: A1.1–A2.2 için 20 ders, 24 dil bilgisi sorusu, 16 diyalog ve 8 okuma metni korundu. 44 ders/dil bilgisi sorusunun her birinde tek boşluk ve boş olmayan cevap doğrulandı.
- JavaScript sözdizimi ve veri grubu kontrolleri başarılı. Tarayıcıda, mobilde ve gerçek Supabase hesabıyla uçtan uca test yapılmadı.
- Kod commit'i: `65ffac8aa07aacafda009fe978186c83e3452883`.


## 25 Kasım A1–A2 yinelenen kelime temizliği

- A1.1–A2.2 kelime havuzunda aynı kelimenin aynı alt seviyede birden fazla bulunması nedeniyle 19 tekrar grubu ve 20 fazla kayıt tespit edildi.
- Kart havuzu, sınav ve mevcut seviye çalışması aynı alt seviyedeki tekrarları tek karta indiriyor. Farklı alt seviyelerdeki tekrarlar korunuyor; seviye bağlamı silinmiyor.
- Kayıt sırasına bağlı `w0`, `w1`… kimlikleri değiştirilmedi ve kaynak kayıtlar silinmedi. İlk görünen kimlik kanonik kimlik olarak korunuyor; yinelenen kimlikler çalışma anında bu kimliğe eşleniyor.
- Kanonik kartta örnek cümle yoksa yinelenen kaydın örneği kanonik karta aktarılıyor.
- Yerel ve Supabase ilerleme verilerinde `known`, `seen`, `missed` alanları hem `w*` hem `nw_w*` anahtarları için birleştiriliyor. Tekrar kayıtlarında en erken vade ve daha düşük tekrar sayısı korunarak kullanıcıya ek tekrar fırsatı veriliyor.
- Eşleme/migrasyon uygulama açılışında, hesap verisi yüklendiğinde ve yedek geri yüklendiğinde çalışıyor; ikinci çalıştırmada değişiklik yapmadığı test edildi.
- Alt seviyelere göre kart sayıları: A1.1 323 → 318; A1.2 309 → 301; A2.1 278 → 273; A2.2 285 → 283. Toplam A1–A2 kayıt sayısı 1.195'ten seviye bazında benzersiz 1.175 karta indi.
- 20 eski kimlik için örnek kullanıcı ilerlemesiyle migrasyon testi yapıldı: bilinen/yanlış/çalışma sayaçları, tekrar tarihi ve tekrar sayısı korundu; özel kullanıcı kelimelerine dokunulmadı.
- Ana uygulama JavaScript sözdizimi, tüm A1–A2 havuzlarının tekilleştirilmesi, örnek cümle aktarımı, kimlik eşlemesi ve migrasyonun idempotent olması kontrol edildi.
- Kod commit'leri: `6dbda86864bf6e2cdb3e370b58579ee39f98f366`, `ac020b839715c4e0eafa6bda3958f255a12ff406`.
- Tarayıcı, mobil cihaz ve gerçek Supabase hesabıyla uçtan uca test henüz yapılmadı.


## 25 Kasım kelime/kalıp tekrar ve hata defteri tutarlılığı

- Kelime ilerlemesinde eski `w*`, `nw_w*` ve aynı alt seviyede DB ile eşleşen Kapitel 5 `k5_*` kimlikleri tek kanonik kimliğe bağlandı. Eşleştirme alt seviye sınırını korur; farklı seviyelerdeki aynı kelimeler ayrı öğrenme kayıtları olarak kalır.
- Yerel kayıt, yedek geri yükleme ve Supabase'den yüklenen ilerleme için aynı migrasyon kullanılır. `known` kayıtları mantıksal OR ile, `seen` ve `missed` sayaçları toplanarak birleştirilir. Eski tekrar kayıtlarında daha düşük tekrar sayısı ve daha erken vade korunur; kalıp kayıtlarının anahtarlarına dokunulmaz.
- Ana kelime kartları, Yeni Kelimeler, yazma modu, akıllı tekrar kuyruğu, seviye ilerlemesi ve sınav geçiş kontrolü aynı kanonik kimliği kullanır. Böylece bir ekranda bilinen/yanlış görünen kelimenin diğer ekranda yeni görünmesi ve aynı kelimenin iki kez sayılması engellenir.
- Kelime havuzu artık tekrarları yalnızca aynı alt seviye içinde tekilleştirir. A1'de ve A2'de ayrı öğrenme basamağı olan aynı kelimeler akıllı tekrar kuyruğunda ayrı kalır.
- Hata defteri kayıt eşlemesi doğru cevap bilgisini de dikkate alır. Aynı soru metninin farklı doğru cevapları tek kayıtta yanlışlıkla birleşmez; aynı doğru cevaba ait tekrarlar mevcut kaydın sayacını artırır.
- JavaScript sözdizimi, eski kimliklerin birleştirilmesi, `known/seen/missed` değerlerinin korunması, tekrar kaydı birleştirmesi, migrasyonun ikinci çalıştırmada değişiklik yapmaması, farklı seviye tekrarlarının korunması ve hata defteri cevap ayrımı için sentetik regresyon kontrolleri başarılı.
- Güncellenen kelime ilerleme referanslarının tamamı kanonik kimlik kullanımı açısından tarandı; eski doğrudan `w.id/nw_w.id` ilerleme erişimi kalmadı.
- Kod commit'leri: `8601babf557063ee0c0ded44e3ecfb084e29b14a`, `0f903141b03a6e3f5987134981655ad36f401c0a`.
- Tarayıcı, mobil cihaz ve gerçek Supabase hesabıyla uçtan uca test henüz yapılmadı.


## 25 Kasım hata defteri yeniden çözme akışı

- Hata defterindeki açık kelime, kalıp, ders, dil bilgisi, yazma ve dinleme kayıtları için doğrudan `Tekrar çöz` akışı eklendi. Kayıt türü ve özgün soru/cevap verisi korunur; mevcut `data.errors` yapısı geriye dönük uyumlu kalır.
- Yanıt doğruysa hata otomatik olarak pekiştirilen kayıtlarına taşınır; yanlışsa aynı hata kaydının sayacı ve son yanıtı güncellenir. Tekrar denemeleri ayrıca `retryCount` alanında tutulur; mevcut kayıtlar için zorunlu migrasyon gerekmez.
- Dinleme hatalarında, eski kayıtlarda tam cümle saklanmış olsa bile beklenen kelime soru görünümünde boşlukla maskelenir. Dinleme düğmesi cümlenin tam sesini çalar; yanıt kontrol edilmeden doğru kelime gösterilmez.
- Açık hata listesindeki doğru yanıt varsayılan olarak gizlendi; isteyen kullanıcı ayrıntıyı açabilir. Önceki elle “Pekiştirdim” seçeneği korundu.
- Hata kimlikleri buton olaylarına güvenli biçimde aktarılır; mevcut yerel kayıt anahtarı ve Supabase senkronizasyon akışı değiştirilmedi.
- JavaScript sözdizimi, dinleme sorusunun maskelenmesi/seslendirmede geri kurulması, yanlış denemede kaydın açık kalması ve sayacın artması, doğru denemede kaydın kapanması, deneme/doğru sayaçları, doğru yanıtın varsayılan gizlenmesi ve özel karakter içeren kimliklerin HTML olay niteliğinde güvenli kodlanması için sentetik kontroller başarılı.
- Kod commit'leri: `30fe6520940a86370af2c69f2000a228fe350c5a`, `64488c87f51ab573e58a05d507e9093fb30516eb`.
- Tarayıcı, mobil cihaz ve gerçek Supabase hesabıyla uçtan uca test henüz yapılmadı.

## 25 Kasım hata defteri ve aralıklı tekrar bağlantısı

- Hata defterinde yeniden çözülen kelime kayıtları, `nwAll()` üzerinden özgün kelime kaydına eşlenerek kanonik `w*` kimliğiyle mevcut `known`, `seen`, `missed` ve `review` alanlarına yazılır. Kalıp kayıtları seviye kapsamı korunarak `phraseProgressId` ve mevcut kalıp tekrar anahtarıyla eşlenir.
- Doğru tekrar, ilgili kelime/kalıp için mevcut 1–3–7–14–30–60 günlük aralıklı tekrar takvimindeki sıradaki vadeyi ilerletir. Yanlış tekrar, öğrenme durumunu yeniden `learning` yapar ve kartı bugünün tekrarına alır.
- Eşleşmeyen eski/özel hata kayıtları güvenli biçimde mevcut hata defteri akışında kalır; yeni veri şeması, zorunlu migrasyon, yerel kayıt anahtarı veya Supabase şeması değişikliği gerekmez.
- Ana `index.html` içindeki inline JavaScript sözdizimi doğrulandı. Sentetik kontroller; kelime doğru/yanlış yanıtı, kanonik kimlik eşlemesi, kalıp doğru yanıtı ve eşleşmeyen eski kayıt davranışı için başarılı.
- Kod commit'i: `e2be85f9ac4ac409d277cd363d143908574bc1ea`.
- Tarayıcı, mobil cihaz ve gerçek Supabase hesabıyla uçtan uca test henüz yapılmadı.

## 25 Kasım dinleme ve dil bilgisi tekrar takvimi

- Dinleme Laboratuvarı'nda yanlış yanıtlanan cloze soruları ve dil bilgisi bölümündeki yanlış yanıtlar, kelime/kalıp kayıtlarından ayrı `exercise:Dinleme` ve `exercise:Dil bilgisi` tekrar anahtarlarıyla mevcut `data.review` yapısına kaydedilir. Anahtar; alıştırma türü, alt seviye, normalize edilmiş soru ve doğru cevabı birlikte içerir.
- İlk yanlış yanıt alıştırmayı bugünkü tekrar listesine ekler. Hata defterinden yeniden doğru çözüldüğünde veya akıllı tekrar kuyruğunda doğru yanıtlandığında mevcut 1–3–7–14–30–60 günlük aralık ilerler; yanlış yanıt aynı gün tekrarını açık tutar.
- Akıllı tekrar kuyruğu artık kelime ve kalıplara ek olarak vadesi gelen dinleme ve dil bilgisi alıştırmalarını da gösterir. Dinleme sorusunda cevap metinde gizlenir; seslendirme için tam Almanca cümle korunur. Alıştırma tekrarları kelime sayaçlarına yazılmaz.
- Eski kelime/kalıp kayıtları geriye dönük uyumlu tutuldu. Yinelenen kelime migrasyonu `exercise:` anahtarlarını açıkça atlar; böylece yeni alıştırma kayıtları yanlışlıkla `word:` kaydına dönüştürülmez. Yerel kayıt anahtarı, Supabase tablo/şeması ve mevcut kimlik doğrulama akışı değiştirilmedi.
- JavaScript sözdizimi kontrolü başarılı. Sentetik regresyonlar; dinleme ve dil bilgisi kayıtlarının oluşturulması, tür/seviye çakışmasının önlenmesi, doğru yanıtla 1 günlük aralığa geçiş, due kuyruğunda görünme, dinleme boşluğunun maskelenmesi ve tam ses metninin korunması, yanlış kuyruk yanıtında yeni hata oluşturulması ve kaydın bugünkü kuyruğa dönmesi, eski kelime migrasyonunun `exercise:`/`phrase:` anahtarlarını koruması senaryolarında başarılı.
- Kod commit'i: `1e9dc29d88b5fcdcd15595e774f465e080f780e9`.
- Tarayıcı, mobil cihaz, mikrofon/ses motoru ve gerçek Supabase hesabıyla uçtan uca test henüz yapılmadı.

## 25 Kasım konuşma çalışmasının kişisel tekrar takvimine bağlanması

- Gerçek konuşma alıştırmalarında kullanıcı artık yanıtını yazabilir veya tarayıcı mikrofonuyla dikte edebilir; ardından kendi performansını açıkça değerlendirir. Başarılı öz değerlendirme diyalog modülünün ilerlemesini kaydeder ve `exercise:Konuşma` türünde mevcut aralıklı tekrar kaydını oluşturur/ilerletir. Tekrar çalışılması gerektiği seçilirse soru hata defterine eklenir ve bugünkü tekrar kuyruğuna alınır.
- Konuşma tekrarları akıllı tekrar ekranında soru seslendirmesi ve örnek yanıtla çalışılabilir. Hata defterinden yeniden çalışırken de soru seslendirilir ve kullanıcı tekrarını kendi değerlendirir; serbest konuşma yanıtı örnek cümleyle birebir karşılaştırılmaz.
- Web Speech Recognition yalnızca konuşmayı metne dönüştürür. Uygulama bunu fonetik doğruluk veya aksan puanı olarak sunmaz; telaffuz puanlaması yapılmış gibi bir iddia eklenmedi.
- Mevcut `data.review`, `data.errors` ve `moduleProgress.dialogue` alanları kullanıldı. Yerel kayıt anahtarı, Supabase şeması ve mevcut kullanıcı kayıtları değiştirilmedi. Eski `Dinleme` ve `Dil bilgisi` tekrarları aynı akışta kalır.
- Ana `index.html` inline JavaScript sözdizimi doğrulandı. Sentetik regresyon kontrolleri; konuşma tekrar kaydı oluşturma, başarılı/başarısız öz değerlendirme, hata defterinden başarılı/başarısız tekrar ve konuşma kaydının vadesi geldiğinde akıllı tekrar kuyruğuna girmesi senaryolarında başarılı.
- Kod commit'leri: `7746a0628763a53d9e151dcc92ebfc20afca3240` (konuşma tekrar akışı), `59644a3462197f244c3e9d6c31000cc199ca0634` (değerlendirme kaydında mikrofonu güvenli kapatma).
- Gerçek tarayıcı, mobil cihaz ve mikrofonla uçtan uca test henüz yapılmadı. Tarayıcı desteği bulunmayan ortamlarda metinle cevap verme seçeneği korunuyor.



## 25 Kasım yazma ve cümle kurma modülü

- Yeni `sentence-writing.js` veri paketiyle A1.1–B2.2 seviyelerinde günlük yaşam, alışveriş, randevu, iş, planlama, görüş bildirme ve resmî iletişim gibi senaryolarda cümle kurma görevleri eklendi. A1.1–A2.2 için seviye başına 5, B1.1–B2.2 için seviye başına 3 görev bulunur.
- Yeni `Cümle kurma` sekmesinde kullanıcı Türkçe yönerge ve kelime ipuçlarından hareketle Almanca cümle yazar; örnek cümleyi dinleyip karşılaştırabilir. Serbest yanıtlar otomatik doğru/yanlış veya CEFR puanına çevrilmez; kullanıcı öz değerlendirmesiyle tamamlanır.
- Yeterli bulunan çalışma mevcut `moduleProgress.writing` alanına kaydedilir ve `exercise:Yazma` türünde aralıklı tekrar takvimine eklenir. Tekrar çalışılması gereken yanıt hata defterine yazılır ve aynı gün tekrarına alınır.
- Yazma hataları hata defterinden serbest metin ve öz değerlendirme ile yeniden çalışılabilir; örnek yanıt gösterimi desteklenir. Akıllı tekrar kuyruğu Yazma türünü mevcut egzersiz tekrar yapısı üzerinden işler.
- Yerel kayıt anahtarı, mevcut ilerleme alanları ve Supabase tablo/şeması değiştirilmedi; yeni bir zorunlu migrasyon eklenmedi. AI olmadan yazma alıştırması çalışır.
- Sekiz seviyenin içerik sayısı ve zorunlu alanları doğrulandı; yeni veri dosyası ve ana uygulamanın inline JavaScript sözdizimi derleme kontrolünden geçti. Aynı yazma çalışmasının art arda birden fazla kez puanlanmasını önleyen koruma eklendi.
- Sentetik akış kontrolleri dışında tarayıcı, mobil cihaz ve gerçek Supabase hesabıyla uçtan uca test henüz yapılmadı.
- Kod commit'leri: `cf37f7a1c77477a4e3ea03bdaa69013e52f71fbc` (içerik), `c3878b94b70fa889c079423a807c25e7411f1f76` (entegrasyon), `4a4ef52d1de7ab8661581be8b36162c61f129609` (hata defteri), `3ac405ab6ea61de15e54dbe232820d0220c59a7b` (çift değerlendirme koruması).


## 25 Kasım A1–A2 CEFR beceri sınavı ve ilerleme raporu

- A1.1, A1.2, A2.1 ve A2.2 için ayrı deneme sınavları eklendi. Her seviyede 4 kelime, 4 dil bilgisi, 4 okuma ve 4 dinleme sorusu; ayrıca bir serbest yazma görevi bulunur. Toplam 64 çoktan seçmeli soru ve 4 seviye yazma görevi vardır.
- Çoktan seçmeli bölümlerin her biri 20 puan değerindedir. Yazma 0–4 öz değerlendirme ölçeğiyle 20 puana çevrilir. Toplam 100 puandır. Başarı için toplam en az 70 ve beş beceri alanının her birinde en az 10 puan gerekir.
- Soru seçenekleri her denemede karıştırılır; puanlama karıştırılmış seçeneklerin doğru cevap indeksini kullanır. Bu nedenle doğru cevabın daima ilk seçenek olmasına dayanan bir örüntü yoktur.
- Dinleme metni sınav ekranında ve hata defteri soru başlığında gösterilmez; seslendirme için ayrı audioText alanında tutulur. Hata defteri ve akıllı tekrar düğmeleri metni seslendirir. Okuma pasajı soru bağlamıyla birlikte tekrar edilebilir.
- Yanlış kelime/sınav, gramer ve dinleme yanıtları hata defterine kaydedilir ve mevcut exercise:* aralıklı tekrar sistemiyle bugünkü tekrar listesine eklenir. Yazma öz değerlendirmesi 0–1 ise hata defterine ve bugünkü tekrara eklenir; daha yüksek puanda çalışma başarılı tekrar olarak takvime kaydedilir.
- Yeni CEFR raporu her A1–A2 alt seviyesi için son sınav puanını, beş beceri skorunu ve modül tamamlama yüzdesini gösterir; en düşük beceri alanına uygun mevcut çalışma ekranına yönlendirir. Son 40 deneme saklanır. Puanlar uygulama içi pratik göstergesidir; resmî CEFR/Goethe/telc belgesi değildir.
- Sonuçlar mevcut kullanıcı veri nesnesindeki isteğe bağlı cefrAssessments alanında tutulur. Yerel kayıt anahtarı, Supabase şeması, mevcut kelime/kalıp kimlikleri veya eski sınav akışı değiştirilmedi; zorunlu migrasyon yoktur.
- JavaScript sözdizimi ve içerik yapısı kontrolleri başarılı: dört seviye, her seviyede dört bölüm ve bölüm başına dört soru; seçeneklerin benzersizliği ve cevap indeksleri doğrulandı.
- Sentetik regresyon testleri başarılı: 100 puan/tam başarı, 0 puan/başarısızlık, toplam puanı yüksek olsa da bir beceri alanı 10'un altında kaldığında başarısızlık; karıştırılmış seçeneklerle puanlama; sınav bitirme ve sonuç kaydı; yanlış cevapların hata defteri/tekrar kaydı; dinleme transkriptinin görünmemesi ve yalnızca ses düğmesinden çalınması; yazma taslağının sekme ve soru yanıtı değişiminde korunması; raporda son denemenin ve en zayıf alan önerisinin gösterilmesi.
- Tarayıcıda gerçek kullanım, iOS/Android cihaz, gerçek mikrofon/ses motoru ve gerçek Supabase oturumuyla uçtan uca test henüz yapılmadı. Depoda bu akış için otomatik tarayıcı test altyapısı bulunmuyor.
- Kod commit'leri: 9e1197635a7018230929438a0ef7afda05a11080 (sınav içerikleri), aadb54eb7fb9b6671aecd294bcb2942bdec380b5 (sınav ve rapor entegrasyonu), 4e7740efcea27691c2bd888f822109292cee9fb1 (yazma taslağı koruması), 223975b56af1523ccd97552a87ac6d4504f0a62c (karıştırılmış seçenek puanlaması), 60e544988a7d23c4c59cf38d0e009f3eaf4e4f0a (dinleme metni gizliliği), e0e85b7653f5fdf27f0d97870b50b7a736f9751a (sonuç metinleri).

## 25 Kasım arama, favoriler ve çevrimdışı uygulama kabuğu

- Yeni **Ara & Favoriler** sekmesi Almanca kelime, Türkçe anlam, örnek cümle, kalıp ve kalıp örnekleri içinde arama yapar. Sonuçlar kelime/kalıp türüne ve favori filtresine göre daraltılabilir; sonuçlar seslendirilebilir ve ilgili çalışma ekranında açılabilir.
- Favoriler mevcut kullanıcı veri nesnesinin isteğe bağlı `favorites` dizisinde saklanır. Kelimelerde kanonik kelime kimliği, kalıplarda seviye kapsamlı kalıp ilerleme kimliği kullanılır; böylece yinelenen eski kelime kimlikleri aynı favoriye bağlanır, aynı ifade farklı seviyelerde ayrı tutulur. Var olan yerel kayıt anahtarı ve Supabase `state` senkronizasyonu kullanılır; tablo veya şema migrasyonu yoktur.
- GitHub Pages alt yoluyla uyumlu `manifest.webmanifest`, `icon.svg` ve `sw.js` eklendi. Service worker uygulama HTML'sini, stil dosyasını ve sayfada kullanılan 39 yerel JavaScript kaynağını (toplam 44 shell kaynağı) önbelleğe alır. Navigasyon isteklerinde ağ önceliklidir; bağlantı kesilirse önbellekteki ana sayfaya düşer. Yerel statik kaynaklar önbellekten sunulur.
- Üst bilgi alanında çevrimiçi/çevrimdışı durumu gösterilir. Çevrimdışı açılışta süresi dolmuş oturum yenilemesi başarısız olsa bile kayıtlı oturum ve kullanıcıya ait yerel ilerleme korunarak uygulama açılabilir; yapılan değişiklikler cihazda saklanır ve bağlantı geri geldiğinde mevcut Supabase eşitleme kuyruğu tekrar dener.
- Arama sonuçlarından kelime açılırken Yeni Kelimeler filtresi güvenli biçimde `all` durumuna alınır; böylece aranan kartın yanlış indeksle açılması önlenir. Kilitli seviyeye çalışma ekranı üzerinden geçiş engellenir. Ayrıca yazma modülünde sonraki senaryoya geçerken değerlendirme kilidi ve taslak temizliği sıfırlanır.
- Kontroller: ana uygulamadaki iki inline JavaScript bloğu ve service worker sözdizimi; manifest JSON; sayfadaki 39 yerel script ve CSS'nin service worker önbellek listesinde bulunması; Almanca/Türkçe kelime araması, kalıp araması, favori ekleme/çıkarma/filtreleme, arama sonucunu doğru kelime veya kalıp ekranında açma, kilitli seviye engeli; service worker'ın 44 kaynağı önbelleğe alması, eski uygulama önbelleğini temizlemesi, ilgisiz cache'i koruması, çevrimdışı navigasyon ve CSS yanıtı; süresi dolmuş oturumla çevrimdışı yerel hesaba dönüş senaryoları başarılı.
- Gerçek tarayıcıda service worker kurulumu, ana ekrana ekleme, uçak modu, iOS Safari/Android Chrome ve gerçek Supabase hesabıyla çevrimdışı-çevrimiçi eşitleme henüz test edilmedi. Bu nedenle çevrimdışı davranış kod ve sentetik service worker testleriyle doğrulandı; cihaz üzerinde doğrulanmış olarak sunulmuyor.
- Kod commit'leri: `6fdb7959a47395d4db888fd348d4c7e01177de98` (arama/favori ekranı), `a9e57037335267a10dc711132ae631e22978fa6a` (arama sonuçlarının çalışma ekranına bağlanması), `c612dc5a2d3267fcdbf5dac9f26ccc68ee20a26c` (filtreli kart indeksini düzeltme), `f3d5915aa8421e99ab1482c812369149bc4917aa` (çevrimdışı durum ve yerel oturum), `5aa9e32f72292f053072ae8f74c29f3263025243` (service worker), `35eb3e05b55cb9d4bee8f739f13b0682166a7c30` (manifest), `08ca159dc29c68ebca5c083bad9055e7b6688ec1` (ikon).


## 25 Kasım B1–B2 içerik ve CEFR sınav altyapısı

- B1.1, B1.2, B2.1 ve B2.2 için yeni `b-levels-expansion.js` paketi eklendi. Her alt seviyede ders sayısı 4'ten 8'e, dil bilgisi alıştırması 4'ten 8'e, diyalog 3'ten 6'ya ve okuma/dinleme metni 2'den 4'e çıkarıldı. Yeni konular arasında zu + Infinitiv, sabit edatlı fiiller, Plusquamperfekt, indirekte Fragen, Passiv mit Modalverb, Konjunktiv I, Nominalisierung, Futur II, Konjunktiv II der Vergangenheit, je ... desto ve Genitiv nach trotz bulunur.
- B1.1–B2.2 cümle kurma içerikleri genel ve tekrarlı üç örnekten, alt seviye başına beş farklı günlük/akademik/iş yaşamı görevine dönüştürüldü. A1.1–A2.2 yazma görevleri aynen korundu.
- Yeni `b-cefr-assessment.js` ile B1.1, B1.2, B2.1 ve B2.2 için ayrı beceri sınavları eklendi. Her alt seviyede kelime, dil bilgisi, okuma ve dinleme alanlarında dörder soru (toplam 16 çoktan seçmeli soru) ve seviyeye uygun bir serbest yazma görevi bulunur. Dört B seviyesi toplam 64 yeni çoktan seçmeli soru ve 4 yazma görevi sağlar.
- Mevcut CEFR sınavı ve raporu A1.1–B2.2 aralığındaki sekiz seviyeyi destekleyecek şekilde genişletildi. Her seviyenin son sınavı, beş beceri puanı ve modül tamamlama oranı aynı `data.cefrAssessments` ve mevcut `moduleProgress` yapısında saklanır. 100 puanlık sınavın yazma bileşeni öz değerlendirmesidir; uygulama resmî sertifika iddiasında bulunmaz.
- Çevrimdışı uygulama kabuğuna iki yeni veri paketi eklendi ve Service Worker önbelleği `deutsch-meister-shell-v2` sürümüne yükseltildi. B1–B2 dersleri, yazma görevleri ve CEFR sınavları önceden önbelleğe alınmışsa AI veya ağ bağlantısı olmadan temel akışta kullanılabilir.
- Geriye dönük uyumluluk: A1–A2 yazma içeriği korunmuştur; mevcut `deutsch_meister_v1` yerel kayıt anahtarı, `data.cefrAssessments`, `moduleProgress`, Supabase tablo/şeması ve kimlik doğrulama akışı değiştirilmemiştir. Zorunlu veritabanı migrasyonu yoktur.
- Kontroller: B1–B2 ders/dil bilgisi/diyalog/metin sayıları sırasıyla 8/8/6/4 olarak her alt seviyede doğrulandı; yazma bankasında sekiz seviyenin her birinde beş görev bulunduğu ve A1–A2 kayıtlarının değişmediği doğrulandı. Dört B CEFR sınavının her birinde 4×4 soru, benzersiz seçenekler, geçerli doğru cevap indeksi, okuma bağlamı, dinleme sesi ve dört yazma ölçütü kontrol edildi.
- Sentetik regresyonlar: B1.1–B2.2 sınav başlatma ve 16 soruluk set üretimi, tüm doğru yanıtlarla 100 puan, bir beceri alanı 10/20 altındayken başarı engeli, CEFR raporunda sekiz seviyenin görünmesi ve B2.2 son sınav puanının gösterilmesi başarılı. Ana uygulamanın inline JavaScript'i, yeni veri paketleri, Service Worker ve manifest sözdizimi kontrol edildi; yeni yerel scriptlerin tümü Service Worker varlık listesinde bulunuyor.
- Tarayıcıda gerçek kullanım, iOS/Android çevrimdışı kurulum ve gerçek Supabase oturumuyla senkronizasyon testi henüz yapılmadı.
- Kod commit'leri: `090892f38a769faa22e15f00155497a2446b1e34` (B ders/dil bilgisi/diyalog/metin paketi), `d7ee8b2019054e6d0151f302ebbeb08d2fd28df4` (B CEFR sınav bankası), `f61f182350dd4a023fd005651d0e0c2f5a61c0fc` (B yazma görevleri), `d0fe4baf5bb807a29039adae043fa3e58b76d1f8` (soru netliği), `477f0ff684ac9cc52ef6622acd53e6e50c6a6a20` (sınav/rapor entegrasyonu), `690978488a6ae405fa382ff84b44d0618db1cca9` (çevrimdışı önbellek).


## 25 Kasım A1–A2 içerik ve tekrar sistemi düzeltmeleri

- A1 kelime bankasında `aufhören` için Türkçe karşılık, fiilin bağlamdaki anlamını daha doğru verecek şekilde “bırakmak, sona ermek” olarak düzeltildi.
- A2.2 `Ich freue mich darauf, dich wiederzusehen.` kalıbının Türkçe karşılığı daha doğal ve işlevsel biçimde “Seni tekrar görmeyi dört gözle bekliyorum.” olarak güncellendi.
- Dil bilgisi alıştırmalarında doğru yanıtlar da aralıklı tekrar takvimine eklenir. Aynı sorunun doğru yanıtı art arda tıklanarak tekrar aralığının yanlışlıkla hızlandırılması engellendi; yeni soruya ve yeni seviyeye geçişte kontrol sıfırlanır.
- Dinleme alıştırmalarında doğru yanıtlar da tekrar takvimine eklenir; tekrar kartında seslendirilecek Almanca metin saklanır. Yanlış kaydedilmiş aynı soru daha sonra doğru yanıtlandığında hata defterindeki açık kayıt otomatik olarak pekiştirilenlere taşınır. Aynı çözümleme dil bilgisi alıştırmalarına da uygulandı.
- Dil bilgisi geri bildirimi sekme değişimi ve yeniden çizim sonrasında korunur; yeni soruya veya seviyeye geçildiğinde temizlenir.
- Kontroller: uygulamanın iki inline JavaScript bloğu ve değişen A2 kalıp dosyası sözdizimi kontrolünden geçti. Sentetik testlerde yanlış yanıtın aynı gün tekrar kuyruğuna alınması, doğru yanıtın ileri tarihe planlanması, başarılı yanıtın yinelenen tıklamayla çoğaltılmaması, önceki hatanın otomatik çözülmesi, dinleme ses metninin saklanması ve dil bilgisi geri bildiriminin yeniden çizimde korunması doğrulandı.
- Yerel kayıt anahtarı, Supabase veri modeli/senkronizasyonu, kelime-kalıp kimlikleri ve kullanıcı ilerlemesi şeması değiştirilmedi. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test bu çalışmada yapılmadı.
- Kod commit'leri: `065975ba75b1ccbd15708ec7ba14413cdfab2e5f` (A1 kelime karşılığı), `bcf137baf6eb8e305f785cd4d1e86bbefcc56cc2` (A2 kalıp çevirisi), `4a483e0420a481da1d2f79c4fccc541d4579b352` (dil bilgisi/dinleme tekrarları ve hata çözümleme), `3ceebb23a4b760dd4f71b805a901151a9b17b161` (dil bilgisi geri bildirimini koruma).
- Bu çalışmada B1–B2 içerik veya özelliklerine yeni ekleme yapılmadı.


## 26 Kasım A1–A2 diyalog dil seviyesi düzeltmesi

- A1.1 isim heceleme diyaloğundaki pasif `wird ... geschrieben` yapısı başlangıç seviyesini aşıyordu; yanıt doğal ve etkin A1 düzeyindeki `Ich buchstabiere: M-A-R-I-A.` biçimine çevrildi.
- A1.2 kartla ödeme yanıtındaki isimleştirilmiş `Kartenzahlung ist möglich` ifadesi, seviyede öğretilen modal fiil yapısıyla `Ja, Sie können mit Karte bezahlen.` olarak sadeleştirildi.
- Veri kontrolü: dört alt seviyede 4'er diyalog (16 toplam), tüm soru/çeviri/yanıt alanları dolu; 20 ders, 24 dil bilgisi sorusu ve 8 okuma metni sayıları korundu. JavaScript ayrıştırma ve hedefli regresyon kontrolleri başarılı.
- Yerel ilerleme, kullanıcı kimlikleri, Supabase senkronizasyonu ve diğer modüller değiştirilmedi. Tarayıcı, mobil cihaz ve gerçek Supabase hesabıyla uçtan uca test yapılmadı.


## 26 Kasım A1.1 kalıp seviyesi ve tekrar temizliği

- A1.1'deki `Ist auch eine Zahlung mit Karte möglich?` ifadesi, aynı seviyede zaten bulunan `Kann ich mit Karte zahlen?` kalıbını anlamsal olarak tekrarlıyor ve isimleştirilmiş `Zahlung` yapısıyla gereksiz derecede ağır kalıyordu. Aynı kayıt kimliği korunarak `Wo ist die Kasse?` ile değiştirildi.
- `Die Heizung ist zu kalt eingestellt.` ifadesi A1.1 için `eingestellt` yapısı ve sözcük yükü bakımından ileri seviyedeydi. Aynı kayıt kimliği korunarak günlük A1.1 cümlesi `Es ist kalt im Zimmer.` yapıldı.
- Türkçe karşılıklar ve örnek cümleler yeni ifadelerle uyumlu hâle getirildi. Kayıt sayısı, `id`, seviye ve alt seviye indeksi değiştirilmedi.
- HTML script sürümü `v2`, Service Worker önbellek sürümü `deutsch-meister-shell-v3` yapıldı; çevrimdışı kurulumda güncel kalıp paketi önbelleğe alınır.
- Kontroller: A1–A2 kalıp paketlerinde 490 kayıt, alt seviye dağılımı (A1.1 110, A1.2 119, A2.1 127, A2.2 134) ve yinelenen ifade bulunmaması yeniden kontrol edildi. Güncellenen dosya, HTML içi JavaScript, Service Worker sözdizimi, 46 çevrimdışı kaynak ve sürüm referansları kontrol edildi.
- Yerel ilerleme anahtarı, kalıp kimlikleri, kullanıcı verisi, Supabase senkronizasyonu ve B1–B2 içerikleri değiştirilmedi. Gerçek tarayıcı/cihaz ve Supabase uçtan uca testi yapılmadı.


## 26 Kasım 2026 — Kelime yazma hatalarının akıllı tekrara bağlanması

- Kelime kartlarının yazma modunda oluşan `Yazma` hataları artık ilgili kelimenin kanonik kimliğiyle saklanıyor. Hata defterinden doğru tekrar yapıldığında aynı kelimenin `seen/known/missed` ilerlemesi ve kelime tekrar takvimi güncelleniyor; yanlış tekrar kelimeyi bugünkü kuyruğa döndürüyor.
- Önceden kaydedilmiş `Yazma` hataları için geriye dönük uyumlu çıkarım eklendi: yalnızca soru ve beklenen yanıt aynı kelime olduğunda kelime kartına bağlanır. Serbest cümle yazma görevleri mevcut alıştırma tekrar sistemini kullanmaya devam eder.
- Hata kaydına isteğe bağlı `wordId` alanı eklendi; mevcut kayıtların alanları, kullanıcı ilerleme anahtarları ve Supabase tablo yapısı değiştirilmedi.
- Çevrimdışı kabuk önbelleği `v4` sürümüne yükseltildi; yeni tekrar düzeltmesi güncel Service Worker kurulumu sırasında çevrimdışı ana sayfaya da alınır.
- Doğrulama: ana HTML içi JavaScript ve Service Worker sözdizimi kontrol edildi; yeni kayıt kimliği, eski kayıttan güvenli çıkarım, doğru/yanlış tekrar ve genel cümle yazma gerileme testleri başarılı. Gerçek tarayıcı ve Supabase hesabıyla uçtan uca test yapılmadı.


## 26 Kasım A1–A2 kelime örnek cümlelerinin doğallık denetimi

- A1–A2 kelime bankasındaki 12 örnek cümle, hedef kelimeyi koruyarak daha doğal ve seviyeye daha uygun Almancayla yenilendi. Özellikle maaşın ödenmesi, düzen, kalite, kamuya açık konuşma, katılım koşulu, bağımsızlık, memnuniyetsizlik, algı ve takdir ifadeleri sadeleştirildi.
- Kelime başlıkları, Türkçe karşılıklar, seviye atamaları, kayıt sırası ve toplam 110 kayıt değiştirilmedi; dolayısıyla mevcut kelime kimlikleri ve kullanıcı ilerleme anahtarları korunur.
- Ana HTML ve Service Worker'da yalnızca bu veri paketinin sürüm referansı v1 → v2, önbellek kabuğu v4 → v5 yapıldı; çevrimdışı kurulum aynı güncel dosyayı alır.
- Doğrulama: veri paketi JavaScript ayrıştırması, 110 kayıt ve zorunlu alan kontrolü, örnek cümle-hedef kelime eşleşmesi, alt seviye dağılımı, HTML/Service Worker sürüm eşleşmesi ve tüm yerel script kaynaklarının önbellek listesinde bulunması başarılı. Uygulama tarayıcısı ve gerçek Supabase oturumuyla uçtan uca test bu çalışmada yapılmadı.


## 26 Kasım A1–A2 kelime kartı örnek cümleleri

- `vocabulary-expansion.js` içindeki 103 A1.1–A2.2 kelime kaydına kısa, doğal ve seviyeye uygun Almanca örnek cümle eklendi. Örnekler ev, ulaşım, alışveriş, sağlık, iş, seyahat ve günlük iletişim bağlamlarını kapsar.
- Kelime başlıkları, Türkçe karşılıklar, seviye dağılımı, kayıt sırası ve toplam 192 kaynak kaydı aynen korundu. B1–B2 kayıtları değiştirilmedi; mevcut kelime kimlikleri ve kullanıcı ilerleme eşlemesi etkilenmez.
- Ana HTML veri paketi sürümü v1 → v2, Service Worker kabuk önbelleği v5 → v6 yapıldı; çevrimdışı kaynak listesi güncellendi.
- Doğrulama: 103/103 yeni örnek cümle hedef kelimeyi içeriyor; kelime/çeviri/seviye/sıra karşılaştırması, B1–B2 değişmezliği, veri JavaScript sözdizimi, Service Worker ve ana HTML inline script sözdizimi kontrolleri başarılı. Tarayıcı, mobil cihaz ve gerçek Supabase uçtan uca testi yapılmadı.
- Kod commit'leri: `94b299b9befdff7ec55d3986b389945a110acad7`, `376412a07c97709463c6137d3cfbd2c7ef95b21d`, `1bb37f0a93c0150f36a418f7cd9ce333242d7f3b`.


## 27 Kasım A1–A2 kelime seviye yerleşimi

- `der Bahnhofsvorplatz` ve `die Notaufnahme` A1.1'den A2.2'ye; `der Kassenzettel`, `der Hausarzt` ve `die Lebensmittel` A1.1'den A1.2'ye taşındı.
- 110 kelimelik bankanın kayıt sayısı ve sırası değişmedi. Uygulama kimlikleri kayıt sırasından üretildiği için kelime kimlikleri ve mevcut ilerleme anahtarları korundu.
- Erişilebilir seviye toplamları A1.1: 373, A1.2: 256, A2.1: 211, A2.2: 220 olarak güncellendi. Genel toplam 1.799 olarak kaldı.
- Bu yerleşimler pedagojik düzey tahminidir; resmî CEFR/Goethe sertifikasyonu iddiası değildir.


## 27 Kasım — Hata defterinden manuel pekiştirmenin tekrar takvimine bağlanması

- Açık hata kaydındaki “Pekiştirdim” eylemi artık yalnızca hatayı kapatmaz; ilgili kelime, kalıp veya alıştırmayı doğru tekrar olarak mevcut aralıklı tekrar sistemine de işler.
- Kelime ve kalıplarda mevcut seen / known ilerlemesi güncellenir ve 1–3–7–14–30–60 günlük tekrar takviminin ilk uygun aralığı başlatılır. Alıştırma türlerinde mevcut exercise:* kaydı ve eşleşebilen modül ilerlemesi kullanılır.
- wordId taşıyan veya eski kayıtlardan güvenle eşleştirilebilen kelime yazma hataları, serbest yazma alıştırması gibi değil ilgili kanonik kelime kartı üzerinden ilerletilir.
- Aynı hata için yinelenen tıklama tekrar sayısını artırmaz. Eşleşmeyen eski/özel hata kayıtları silinmez; mevcut hata defteri davranışıyla kapatılabilir.
- Yerel ilerleme anahtarları, data.errors / data.review yapısı, Supabase şeması ve mevcut kimlikler değiştirilmedi; zorunlu veri migrasyonu yoktur. Service Worker kabuk önbelleği v14 → v15 yapıldı.
- Sentetik regresyon kontrolleri: kelime, kalıp, dil bilgisi alıştırması, kelimeye bağlı yazma hatası, yinelenen tıklama ve eşleşmeyen eski kayıt senaryoları başarılı. Ana HTML inline JavaScript blokları ve Service Worker JavaScript sözdizimi kontrol edildi. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 27 Kasım — A1–A2 cümle kurma ve günlük yazma pratiği

- A1.1, A1.2, A2.1 ve A2.2 yazma bankalarının her birine iki yeni günlük senaryo eklendi. Her seviyede 5 olan senaryo sayısı 7'ye çıktı; toplam 8 yeni görev telefon numarası sorma, aileyi tanıtma, market alışverişi, iş günü, doktora şikâyet anlatma, ev arama, gecikmeyi açıklama ve sinemaya davet konularını kapsıyor.
- A1–A2 cümle kurma ekranına çevrimdışı çalışan kelime sıralama adımı eklendi. Öğrenci örnek cümlenin parçalarını dokunarak dizer, yanlış seçtiği parçayı geri alabilir, sıralamayı kontrol edip yeniden karıştırabilir; doğru sıralamadan sonra aynı cümleyi serbest metin alanında kendisi yazar.
- Serbest yazma hâlâ öz değerlendirmeye dayanır; otomatik dil doğruluğu veya CEFR puanı üretilmez. Tamamlandı/tekrar kayıtları mevcut `moduleProgress.writing`, `data.errors` ve egzersiz tekrar takvimini kullanır.
- Eski ilk 5 senaryonun sırası ve indeksleri değişmedi; yeni kayıtlar her A1–A2 seviyesinin sonuna eklendi. Bu nedenle mevcut yazma ilerleme anahtarları korunur. B1–B2 yazma bankası aynen bırakıldı; yeni kelime/kalıp kimliği, Supabase alanı veya veri migrasyonu eklenmedi.
- `sentence-writing.js` varlık referansı v3 → v4, Service Worker kabuk önbelleği v20 → v21 yapıldı.
- Doğrulama: A1–A2 seviyelerinin her birinde 7, B1–B2 seviyelerinin her birinde 5 senaryo olduğu; B1–B2 verisinin değişmediği; zorunlu alanlar ve senaryo benzersizliği; ana HTML inline JavaScript blokları ve Service Worker sözdizimi kontrol edildi. Kelime sıralama için eksik seçim, doğru sıra, yanlış sıra, kelimeyi geri alma ve benzersiz parça havuzu sentetik testleri başarılı. Gerçek tarayıcı, iPhone ve Supabase oturumuyla uçtan uca test yapılmadı.


## 27 Kasım A1–A2 karşılıklı konuşma senaryoları

- Dalın güncel HTML dosyası `conversation-expansion.js?v=1` dosyasını yüklüyordu; ancak dosya depoda bulunmadığından rol yapma senaryoları boş dönüyor ve konuşma ekranı kısa soru moduna düşüyordu.
- Eksik varlık yeniden oluşturuldu: A1.1, A1.2, A2.1 ve A2.2 seviyelerinin her birinde iki günlük senaryo ve üçer öğrenci repliği bulunur; toplam 8 senaryo ve 24 replik.
- Her replikte Almanca soru, Türkçe anlam, en az iki kabul edilebilir örnek yanıt ve karşı tarafın devam cümlesi bulunur.
- Eski kısa konuşma bankasının ilerleme indeksleri korunur; yeni rol yapma replikleri mevcut diyalog ilerleme anahtarlarının sonuna eklenir. Kullanıcı ilerlemesi veya Supabase veri şeması değiştirilmedi.
- HTML varlık sürümü `v2`, Service Worker önbelleği `v22` yapıldı ve yeni dosya çevrimdışı varlık listesine eklendi.
- JavaScript sözdizimi, 8 senaryo/24 replik veri yapısı, alternatif yanıtlar, seviye kapsamı, eski ilerleme indekslerinin korunması ve çevrimdışı dosya referansları doğrulandı.
- Gerçek tarayıcı, mikrofon ve Supabase oturumuyla uçtan uca test henüz yapılmadı.


## 27 Kasım — A1–A2 CEFR sınavına konuşma becerisinin eklenmesi

- A1.1, A1.2, A2.1 ve A2.2 için seviyeye uygun birer sözlü anlatım görevi eklendi: kendini tanıtma, günlük rutin, geçmiş hafta sonu ve bir gecikmeyi açıklama. B1–B2 için yeni içerik eklenmedi; bu seviyelerdeki mevcut beş becerili sınav akışı korundu.
- A1–A2 CEFR sınavı artık kelime, dil bilgisi, okuma, dinleme, konuşma ve yazma olmak üzere altı alanı ayrı ayrı gösterir. Her beceri 20 üzerinden raporlanır; genel sonuç altı alanın ortalaması alınarak 100 puana normalize edilir. Geçme koşulu tüm alanlarda en az 10/20 ve genel sonuçta en az 70/100 olarak korunur.
- Konuşma görevi sözlü yanıt ve 0–4 öz değerlendirme gerektirir. Tarayıcı SpeechRecognition destekliyorsa isteğe bağlı transkript alınır; desteklemiyorsa öğrenci yanıtı cihazına sesli verip tamamlandı olarak işaretleyebilir. Transkript uzunluğu dışında ses veya transkript metni ilerleme kaydına yazılmaz. Bu mekanizma fonetik telaffuz veya otomatik dil doğruluğu puanı iddiasında bulunmaz.
- Düşük konuşma öz değerlendirmesi mevcut hata defterine “Konuşma” türünde eklenir ve mevcut egzersiz tekrar takvimine bağlanır. Başarılı konuşma öz değerlendirmesi de tekrar planına kaydedilir.
- Eski `data.cefrAssessments` sonuçları silinmedi veya dönüştürülmedi. Yeni A1–A2 sonuçları `assessmentVersion: 2` etiketi taşır. Önceki sonuçlarda bulunmayan konuşma becerisi “Bu sınav modelinde ölçülmedi” olarak gösterilir ve eski raporların zayıf alan önerisini yanlışlıkla sıfır konuşma puanına yönlendirmesi engellenir.
- B1–B2 sınavlarında önceki beş becerili puanlama korunur; konuşma alanı henüz puanlanmaz. Beş becerili modelde genel puan hesabı önceki formülle matematiksel olarak aynı kalır.
- Yerel kayıt anahtarı, mevcut `data.cefrAssessments` dizisi, `moduleProgress`, hata/tekrar kayıtları ve Supabase şeması değişmedi; veritabanı migrasyonu gerekmez. Çevrimdışı kabuk önbelleği v22 → v23 yükseltildi; yeni A1–A2 konuşma sınavı paketi önbelleğe eklendi ve eski kullanılmayan konuşma varlığı referansı kaldırıldı.
- Kontroller: sekiz seviyenin mevcut 16 çoktan seçmeli soruları ve yazma görevleri; dört A1–A2 sözlü görevin alanları/seviye sırası; doğru yanıt indeksleri ve seçenek benzersizliği; altı becerili 100 puan, düşük konuşma puanında geçememe; B1–B2 eski beş becerili puanının aynı kalması; eski sonuç uyumluluğu; script/çevrimdışı varlık eşleşmesi; ana HTML inline JavaScript ve Service Worker sözdizimi doğrulandı. Sentetik puanlama regresyonları başarılı.
- Gerçek tarayıcı, mikrofon, iPhone/Android ve Supabase oturumuyla uçtan uca test henüz yapılmadı.

## 27 Kasım — A1.1–A1.2 kelime kartlarında örnek cümle tamamlama

- `vocabulary-expansion-2.js` içindeki 41, `vocabulary-expansion-3.js` içindeki 24 ve `vocabulary-expansion-4.js` içindeki 18 A1.1–A1.2 kelime kaydına toplam **83** kısa, doğal Almanca örnek cümle eklendi (A1.1: 29; A1.2: 54).
- Kelime başlıkları, Türkçe karşılıklar, seviyeler, kayıt sayıları ve sıraları değiştirilmedi; mevcut kayıt indeksleri ve kullanıcı ilerleme anahtarları korundu. Yeni kelime veya kalıp eklenmedi.
- HTML veri sürümleri sırasıyla v3, v3 ve v2 yapıldı; Service Worker çevrimdışı kabuğu v26'ya yükseltildi ve aynı sürümler önbellek listesine işlendi.
- Doğrulama: üç bankanın JSON veri yapısı yeniden ayrıştırıldı; 83 hedef kaydın tamamında örnek cümle bulundu, A1.1/A1.2 kayıt sayıları ve sıraları korundu; HTML/Service Worker sürüm referansları ve çevrimdışı önbellek eşleşmesi doğrulandı. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.
- Kod commit'leri: `b8677abcd352ab7e82522650e91f86617bc10810`, `e551b41a141bb27a41b95a940167ca397feb0510`, `3ec1ab7854ed77d289e418b45a51822ac6d92613`, `2450fb9de4d7fa2e0124a0d61f883508f3d6ca40`, `45e2187a6b35a90b01ba676598dd56608d57b07a`.


## 27 Kasım — A1–A2 telaffuz atölyesi

- A1.1, A1.2, A2.1 ve A2.2 seviyelerine beşer ses ayrımı çalışması eklendi; toplam 20 çalışma ve 40 farklı Almanca hedef kelime bulunur. Kısa/uzun ünlüler, umlautlar ve başlangıç ünsüzleri gibi temel ayrımlar çalışılır.
- Yeni Telaffuz sekmesi, cihazın Almanca metin-seslendirme özelliğiyle her turda iki kelimeden birini rastgele okur. Öğrenci duyduğu kelimeyi seçer; doğru yanıtta örnek cümleleri dinleyebilir.
- Yanlış seçimler mevcut hata defterine Dinleme türünde, hedef ses metniyle kaydedilir ve mevcut aralıklı tekrar kuyruğuna eklenir. Hata defterinden veya tekrar kuyruğundan doğru pekiştirme, ilgili telaffuz çalışmasının ilerlemesini de tamamlar.
- Hata defteri ve tekrar istemlerinde kelime metnini doğrudan birleştirmek yerine sabit çalışma kimliği kullanılır; böylece Kamm/kam gibi bir kelimenin diğerinin içinde geçmesi yanlış boşluk oluşturmaz.
- Çalışma yalnızca A1–A2 içindir. Fonetik doğruluk puanı iddia edilmez; tarayıcı SpeechRecognition veya yapay zekâ gerekmez. Seslendirme cihazın Almanca TTS sesine bağlıdır.
- Yeni veri dosyası pronunciation-drills.js eklendi; index.html ve Service Worker güncellendi. Çevrimdışı kabuk önbelleği v26 → v27 oldu.
- Veri kontrolleri: 4 seviye × 5 çalışma, 20 benzersiz çalışma kimliği, 40 benzersiz kelime, her seçenek için Türkçe anlam ve hedef kelimeyi içeren Almanca örnek cümle doğrulandı. Yeni veri dosyası, ana HTML içindeki iki inline JavaScript bloğu ve Service Worker sözdizimi kontrol edildi; HTML script referansı ve çevrimdışı önbellek girdisi eşleşti.
- Mevcut moduleProgress, review ve errors alanları kullanıldı; Supabase tablo şeması, eski ilerleme anahtarları ve B1–B2 içerikleri değiştirilmedi. Gerçek tarayıcı, cihaz TTS sesi ve Supabase oturumuyla uçtan uca test henüz yapılmadı.
- Kod commit'leri: dba14ddab963fea8d6b234f74bff298ed1d74469, 70a7c868d416761ebecada0debc85352f1928695, 23f49eb5fe282aec3e7d6ecbd4f6f6d72df7150f, b9155c1b3be8a7c756be915acd2713c3f95f17cc.


## 28 Kasım — A1–A2 kelime örnek cümlesi tamamlama denetimi

- A1–A2 kapsamındaki ilk sekiz kelime genişletme bankasında 431 kayıt kontrol edildi; aynı alt seviyede yinelenen başlık bulunmadı.
- `vocabulary-expansion-3.js` ve `vocabulary-expansion-4.js` dosyalarında örnek cümlesi eksik 34 A1–A2 kaydı tamamlandı (13 + 21). Bu iki dosyadaki toplam 76 A1–A2 kaydının tamamında artık Almanca örnek cümle bulunuyor.
- Kelime başlıkları, Türkçe karşılıklar, seviyeler, kayıt sayısı ve sıra korunmuştur; yalnızca eksik `example` alanları eklendi. Yeni kelime veya ilerleme kimliği oluşturulmadı.
- HTML ve Service Worker varlık referansları sırasıyla v4/v3 olarak güncellendi; çevrimdışı kabuk önbelleği v28 → v29 yükseltildi.
- Kontroller: iki veri dizisi yeniden ayrıştırıldı; 34 hedef kaydın tamamı bulundu; diğer alanların ve kayıt sırasının değişmediği; iki dosyada A1–A2 örnek cümlesi eksiği kalmadığı; HTML/Service Worker sürüm referanslarının eşleştiği doğrulandı. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 28 Kasım — A1–A2 kelime bankasında yinelenen başlıkların güvenli temizliği

- 16 kelime genişletme bankasındaki 706 A1–A2 kaydı aynı alt seviye ve artikelden bağımsız başlık normalizasyonuyla denetlendi. 15 fazla kayıt oluşturan yinelenen başlık bulundu: A1.1'de 5, A1.2'de 8, A2.1'de 2. Bu kayıtlar aynı seviyeye uygun, bankada daha önce bulunmayan 15 günlük kelimeyle değiştirildi; A1–A2 genişletme bankalarında artık aynı alt seviyede yinelenen başlık kalmadı.
- Yeni kelimeler: A1.1 — der Kleiderbügel, die Türklingel, die Fernbedienung, die Zimmerpflanze, die Mülltonne; A1.2 — der Zebrastreifen, das Verkehrsschild, der Radweg, der Sicherheitsgurt, die Einbahnstraße, der Bahnübergang, die Fußgängerbrücke, der Gehweg; A2.1 — die Anfrage, die Wohnlage.
- Üç veri dosyasındaki kayıt sayısı, sıra ve seviye korundu. Yeni kelimelere sabit progressId verildi; böylece eski indeks tabanlı kimliklerin yeni kelimelere yanlışlıkla aktarılması önlendi.
- Eski yinelenen kayıt kimlikleri için 15 açık alias eklendi. Yerel kayıt, yedek ve Supabase'den yüklenen ilerlemede eski known, seen, missed ve tekrar kayıtları önceki kanonik kelimeye taşınır; eski favoriler ve kelimeye bağlı hata kayıtları da aynı kanonik kimliğe yönlendirilir. Yeni kelimeler temiz ilerlemeyle başlar. Supabase tablo/şeması ve kullanıcı veri nesnesinin mevcut alanları değiştirilmedi.
- A1.1 erişilebilir kelime sayısı 373 → 378, A1.2 256 → 264, A2.1 211 → 213 oldu; A1–A2 toplamı 1.060 → 1.075, genel erişilebilir toplam 1.799 → 1.814. Kalıp sayısı değişmedi.
- Ana uygulama dosyası yeni sabit kimlikleri ve eski kimlik alias'larını kullanacak şekilde güncellendi. Veri dosyası sürümleri ve Service Worker önbelleği v29 → v30 yükseltildi.
- Doğrulama: 706 A1–A2 genişletme kaydı, zorunlu alanlar ve örnek cümleler; aynı alt seviyede tekrar bulunmaması; yeni kimliklerin benzersizliği; 15 eski kimliğin kanonik eşlemesi; known/seen/missed/review/favorites/errors.wordId sentetik migrasyonu ve migrasyonun tekrar çalıştırıldığında değişiklik yapmaması; HTML/Service Worker varlık sürümleri kontrol edildi. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test henüz yapılmadı.
- Kod commit'leri: `5a7004157ce19ad63a03cc9de362a16588a8a695`, `ca1f0ea8a1424fd75c6d8ef1743e5cb628d560ce`, `294b3ce0c968eced9bc925565626a2ca1ab90723`, `8e3b2ca255bf022451b683e31d17050cbf244b55`, `f67ace0f053c311ba4d435a1f83fe101160a14b5`, `2dc612be07532255847d0559f6dc1817d7ba678c`, `1ef8d7414753840a70c758439fc7c706a2ed8b30`.

## 28 Kasım — Eski kelime ilerlemesinde tekrar durumu etiketi düzeltmesi

- Tekrar kuyruğunda `nw_` ön ekli kelime kimliğiyle gösterilen kartların, eski kullanıcı verisinde `known` kaydı kanonik (ön eksiz) kimlikle taşınmışsa durum rozeti yanlışlıkla “Yeni” görünebiliyordu. `reviewStatus` artık önce kanonik kimliği, ardından geriye dönük uyumluluk için ham kimliği kontrol eder.
- Mevcut tekrar kaydı varsa onun durumu önceliklidir; kelime/kalıp tekrar anahtarları, `known/seen/missed` verileri, hata defteri ve Supabase veri şeması değişmedi.
- Regresyon kontrolleri: kanonik eski kayıt, ön ekli eski kayıt, bilinmeyen kart, kayıtlı “mastered” durumu ve kalıp ilerleme geri dönüşü başarılı. Ana HTML inline JavaScript ve Service Worker sözdizimi kontrol edildi; çevrimdışı kabuk v30 → v31 yükseltildi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test henüz yapılmadı.


## 28 Kasım — A1–A2 kalıp çevirisi ve hata defterinde kararlı kelime kimliği

- A1.1 düzeyindeki `Das ist sehr nett.` kalıbının Türkçe karşılığı, bağlama uygun ve doğal kullanım için “Bu çok nazik bir davranış.” olarak düzeltildi. Kalıp kimliği, seviyesi, örnek cümlesi, kayıt sayısı ve sırası korunmuştur.
- Kelime kartı, yeni kelime yazma ve akıllı tekrar akışlarında oluşturulan `Kelime` hata kayıtlarına kanonik `wordId` eklenir. Hata defterinden yeniden çözüm sırasında önce bu kimlik kullanılır; eski kayıtlarda kimlik yoksa mevcut seviye + Almanca başlık eşlemesi geri dönüş olarak korunur.
- Hata defterinde başarısız yeniden denemeler de mevcut `wordId` değerini korur. Yerel veri alanları, Supabase şeması, mevcut kullanıcı ilerlemesi ve kelime/kalıp tekrar anahtarları değiştirilmedi.
- Doğrulama: içerik JSON ayrıştırma ve kayıt sayısı/sırası; kanonik eski kimlik ve prompt tabanlı eski kayıt için sentetik hata-tekrar regresyonları; kart/yeni kelime/akıllı tekrar hata kaydı kimlik bağlantıları; HTML inline JavaScript ve Service Worker sözdizimi; HTML–Service Worker sürüm eşleşmesi kontrol edildi.
- Çevrimdışı kabuk önbelleği v31 → v32 yükseltildi. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test henüz yapılmadı.


## 28 Kasım — Kelime yazarak öğren modülünde hata defteri eşitlemesi

- `checkWrite()` içinde doğru Almanca yanıt verildiğinde, aynı kelime için daha önce açılmış `Kelime` hataları (Türkçe anlam eşleşmesiyle) ve `Yazma` hataları (kelime + seviye eşleşmesiyle) çözülür. Yanlış kelime veya yanlış artikel bu kayıtları çözmez.
- Mevcut `known/seen/missed`, aralıklı tekrar kaydı ve hata defteri alanları korunmuştur; yeni veri şeması veya Supabase değişikliği yoktur.
- Regresyon testleri: doğru yanıt iki ilgili açık hata kaydını çözer; yanlış kelime ve yanlış artikel hiçbirini çözmez, yanlış sayacı/ilerleme davranışı korunur. Ana HTML inline JavaScript blokları ve Service Worker sözdizimi kontrol edildi.
- Çevrimdışı kabuk önbelleği v32 → v33 yükseltildi. Gerçek cihaz ve Supabase uçtan uca testi henüz yapılmadı.

## 28 Kasım — A1–A2 kalıp örnek cümlelerinin kalite düzeltmesi

- 962 kalıplık genişletme bankası denetlendi; 490 A1–A2 kaydında zorunlu alan, sabit kimlik ve seviye/indeks eşleşmesi kontrol edildi. Aynı alt seviyede birebir yinelenen kalıp bulunmadı.
- İki kaydın Almanca örnek cümlesi kalıp ifadesinin aynısıydı. A2.1 `Könnten Sie mir eine Bescheinigung ausstellen?` için işveren bağlamı eklenerek doğal bir örnek oluşturuldu; A2.2 `Ich bin müde, aber ich gehe noch einkaufen.` için bu cümleyi günlük bir gerekçeyle tamamlayan `weil` yan cümlesi eklendi.
- Kalıp kimlikleri, başlıkları, Türkçe karşılıkları, seviyeleri, sıra ve kayıt sayıları değiştirilmedi. Yerel kullanıcı ilerlemesi, tekrar/hata kayıtları ve Supabase veri şeması etkilenmedi.
- HTML varlık sürümleri phrase-expansion-3 v1→v2 ve phrase-expansion-19 v3→v4; çevrimdışı kabuk önbelleği v34→v35 güncellendi.
- Doğrulama: iki hedef kimliğin korunması, örneklerin kalıptan farklı ve bağlama uygun olması, kayıt sayısı/sırası ve seviye alanlarının korunması, HTML–Service Worker URL eşleşmesi ve önbellek sürümü kontrol edildi. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 28 Kasım — A1–A2 kalıp örneklerinde doğallık ve bağlam düzeltmeleri

- 17 kalıp genişletme dosyasındaki 490 A1–A2 kayıt; zorunlu alanlar, aynı alt seviyede yinelenen ifade ve eksik örnek açısından tarandı. Beş örnek cümlede belirgin dil veya bağlam sorunu bulundu ve düzeltildi:
  - A1.1 `Das weiß ich nicht.`: yanlış virgül kullanımı kaldırılarak `Das weiß ich leider nicht.` yapıldı.
  - A1.1 `Was kostet das?`: birbirini tekrar eden iki fiyat sorusu yerine kitap satın alma bağlamı eklendi.
  - A1.1 `Ich habe heute frei.`: `Am Sonntag` ve `heute` çelişkisi giderildi.
  - A1.1 `Ich brauche einen Stift.`: aynı cümlenin gereksiz tekrarı yerine ev ödevi bağlamı eklendi.
  - A1.2 `Ich steige hier aus.`: `nächsten Haltestelle` ile `hier` arasındaki konum çelişkisi giderildi.
- Yalnızca beş `example` alanı değiştirildi. Kalıp kimlikleri, başlıkları, Türkçe karşılıkları, seviyeleri, indeksleri, kayıt sayıları ve sıraları korundu; kullanıcı ilerlemesi, hata/tekrar kayıtları ve Supabase şeması değiştirilmedi.
- Veri dosyası sürümleri phrase-expansion-3 v2→v3, phrase-expansion-4 v1→v2 ve phrase-expansion-6 v1→v2; çevrimdışı kabuk önbelleği v35→v36 güncellendi.
- Doğrulama: değiştirilen üç bankanın kayıt sayısı/sırası ve değişmeyen alanları; hedef kimliklerin tekilliği; JSON ve JavaScript sözdizimi; ana HTML klasik inline script sözdizimi; HTML–Service Worker varlık sürümü eşleşmesi ve önbellek adı kontrol edildi. Gerçek tarayıcı, mobil cihaz, ses ve Supabase oturumuyla uçtan uca test yapılmadı.


## 28 Kasım A1–A2 kalıp çevirisi ve kullanım doğallığı

- A1.1 `Ich bin gleich da.` karşılığı, yakın gelecek anlamını daha doğru vermesi için `Az sonra oradayım.` olarak düzeltildi.
- A1.2 `Das passt mir gut.` karşılığı `Bu bana uyuyor.` yapıldı; giysi bedeni ve uygunluk bağlamında doğal Türkçe kullanıldı.
- A1.2 `Einmal hin und zurück.` karşılığı, bilet gişesindeki doğal isteği yansıtacak biçimde `Bir gidiş-dönüş bilet, lütfen.` olarak düzeltildi.
- A2.1 `Ich bin gleich bei dir.` karşılığı, örnekteki iki dakikalık bekleme bağlamına uygun olarak `Hemen yanına geliyorum.` yapıldı.
- A2.1 `Die Unterlagen sind noch nicht vollständig.` karşılığı `Evraklar henüz tamam değil.` olarak sadeleştirildi.
- Beş düzeltmede de kalıp kimlikleri, Almanca ifadeler, örnekler, seviye ve kayıt sırası korundu; yalnızca Türkçe karşılıklar değiştirildi.
- İlgili üç içerik dosyası yeniden ayrıştırıldı; kayıt sayıları ve benzersiz kimlikler korundu.
- HTML ve Service Worker içerik sürümleri eşitlendi; önbellek kabuğu v36'dan v37'ye yükseltildi.


## 28 Kasım A1–A2 kelime anlamı ve örnek doğallığı

- A1.2 `die Traube` Türkçe karşılığı, Almanca sözcüğün salkım anlamını doğru vermesi için `üzüm salkımı` olarak düzeltildi; örnek cümle meyve kâsesi bağlamına taşındı.
- A1.2 `die Nuss` karşılığındaki yanıltıcı `ceviz türü` ifadesi kaldırılarak daha kapsayıcı `kabuklu yemiş` kullanıldı.
- A1.1 `die Türklingel` için aynı kökü gereksiz yere tekrarlayan örnek, zilin konumunu gösteren doğal bir cümleyle değiştirildi. Mevcut `progressId` aynen korundu.
- Üç düzeltmede de kayıt sayısı, sıra, seviye ve ilerleme kimliği korundu; yeni kelime eklenmedi ve mevcut kullanıcı ilerleme verisi dönüştürülmedi.
- İlgili kelime dosyalarının JavaScript/JSON yapısı, değişen kayıtlar ve HTML–Service Worker varlık sürümü eşleşmesi doğrulandı. Tarayıcı ve gerçek Supabase oturumuyla uçtan uca test yapılmadı.


## 28 Kasım — A1–A2 kelime anlamı ve örnek cümle tutarlılığı

- 603 A1–A2 kelime kaydında alan, seviye, aynı alt seviyede tekrar ve örnek cümle kontrolleri yeniden çalıştırıldı. Kayıt sayısı ve sıralama korunarak yedi içerik düzeltmesi yapıldı.
- A2.2 `die Versorgung` karşılığı, su sağlama bağlamına uygun olarak `tedarik, sağlama`; `die Beschädigung` karşılığı ise eylem değil sonuç bildirecek şekilde `hasar, zarar` yapıldı.
- A1.2 `die Strecke` örneği, güzergâhın kendisine süre yükleyen hatalı yapıdan çıkarılıp `Die Strecke zum Bahnhof ist kurz.` olarak düzeltildi.
- A2.2 `die Überzeugung` için doğal Almanca `Meiner Überzeugung nach ist Bildung sehr wichtig.` kullanıldı.
- A2.1 `die Öffnungszeit` örneğinde tekil başlık ile çoğul örnek uyumsuzluğu giderildi; müze saatlerini anlatan tekil cümle kullanıldı.
- A2.2 `die Teilnahme` örneği, A2.1 bankasındaki birebir aynı örnekten ayrıştırılarak etkinlik ve ön kayıt bağlamına taşındı. A1.2 `der Eingang` örneği de daha işlevsel bir yönlendirme cümlesiyle çeşitlendirildi.
- Yalnızca yedi kelime kaydının `tr`/`example` alanları değiştirildi. Tüm kelime başlıkları, seviyeler, kayıt sırası, dizilerin uzunluğu ve otomatik ilerleme kimliklerinin dayandığı konumlar korundu. Kullanıcı ilerlemesi, tekrar/hata kayıtları ve Supabase şeması değiştirilmedi.
- JavaScript sözdizimi, JSON dizi ayrıştırma, hedef kayıtların tekilliği, alan dışı değişiklik olmaması, sıra/sayı korunumu ve HTML–Service Worker varlık sürümü eşleşmesi commit öncesinde doğrulandı. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 29 Kasım — A1–A2 için 50 yeni benzersiz kelime

- Yeni paket `vocabulary-expansion-17.js` içine 50 kelime eklendi: A1.1 12, A1.2 13, A2.1 13, A2.2 12.
- Temalar: mutfak ve ev araçları; giyim ve kişisel bakım; ev elektriği ve alışveriş; atık ayrıştırma ve çamaşır işleri.
- Her kayıtta Almanca başlık (isimlerde artikel), Türkçe anlam, seviyeye uygun Almanca örnek cümle, sözlük/çoğul bilgisi ve tema alanı bulunur. Sayılmayan topluluk adlarında çoğul kullanılmadığı açıkça belirtilir.
- Yeni 50 başlık, mevcut `WORDS`, Kapitel 5, B1/B2 eski bankası ve `vocabulary-expansion-1..16` dosyalarının tamamına karşı artikelden bağımsız başlık normalizasyonuyla kontrol edildi; hiçbir başlık tekrarı bulunmadı. Yeni paket kendi içinde de 50/50 benzersizdir.
- Güncel yüklenen bankalar yeniden sayıldığında, bu tur öncesi global benzersiz başlık sayısı 1.974; A1–A2 global benzersiz başlık sayısı 1.239 olarak bulundu. Eski üst özetin 1.814 sayısı güncel kaynak dosyalarını eksik yansıtıyordu. Bu turdaki net +50 ile global benzersiz başlık 2.024'e, A1–A2 benzersiz başlık 1.289'a yükseldi. 5.200 hedefinde ilerleme %38,9; kalan 3.176.
- Uygulama içi seviye kartları aynı seviye içinde tekilleştirilir ve farklı seviyelerdeki tekrarları ayrı öğrenme adımı olarak korur. Bu nedenle erişilebilir kart sayısı 2.154; global hedef sayısı bundan ayrıdır.
- Yeni dosya HTML yükleme zincirine ve Service Worker çevrimdışı varlık listesine eklendi; kabuk önbelleği v39 → v40 yükseltildi. Mevcut kelime sırası, eski `w*` kimlikleri, yerel ilerleme, hata/tekrar kayıtları ve Supabase şeması değiştirilmedi.
- Doğrulama: 50 kayıt; zorunlu alanlar; A1–A2 seviye dağılımı; örnek cümlede hedef başlık; çoğul/sözlük biçimi alanı; mevcut bankalarla ve kendi içinde tekrar kontrolü; HTML/Service Worker sürüm ve varlık eşleşmesi. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 29 Kasım A1–A2 kelime genişletme: 18. paket

- A1–A2 için 50 yeni isim eklendi: okul ve öğrenme araçları (20), bahçe ve bitkiler (15), aletler ve tamir (15).
- Her kayıtta artikel/cinsiyet başlıkta korundu; çoğul veya tekil kullanım notu `forms`, Türkçe anlam `tr`, Almanca örnek `example`, örnek cümle çevirisi `exampleTr`, seviye ve tema alanları dolduruldu.
- 50 başlık, mevcut A1–A2 ve B1–B2 bankalarıyla normalize edilmiş başlık ve Türkçe anlam karşılaştırmasından geçirildi; başlık ve birebir anlam tekrarı bulunmadı.
- Önceki 17. paketteki 50 kelimenin örnek cümlelerine de Türkçe çeviri eklendi. `Deckel` örneği daha doğal Almanca kullanım için `Leg bitte den Deckel auf den Topf.` olarak düzeltildi.
- Kritik yükleme hatası giderildi: `vocabulary-expansion-17.js` HTML'de yüklendiği hâlde `DB` kelime havuzuna eklenmemişti. `EXTRA17_WORDS` ve yeni `EXTRA18_WORDS` artık havuza dâhil; önceki kayıtların sırası ve ilerleme kimlikleri korunarak iki paket mevcut bankanın sonuna eklendi.
- Yeni örnek cümle Türkçe çevirileri ve tema bilgisi, kart çevrildiğinde ve yanıt geri bildiriminde gösterilir.
- Yeni 50 kayıt için zorunlu alan, seviye, benzersiz başlık/anlam ve örnek cümle kontrolleri başarılı. 17. pakette 50/50 örnek çevirisi eklendi.
- HTML yükleme zinciri ve Service Worker varlık listesi eşleştirildi; çevrimdışı önbellek v40 → v41 yükseltildi.
- Yeni toplamlar: **2.074 global benzersiz kelime** (5.200 hedefin %39,9'u; 3.126 kaldı), bunun **1.339'u A1–A2**. Bu turdaki net artış **50**; A1–A2 kart sayısı 1.378'e, tüm seviye kartları 2.204'e çıktı.
- JavaScript veri paketleri JSON yapısı ve HTML/Service Worker bağlantı kontrolleri başarılı. Gerçek tarayıcı, mobil cihaz ve Supabase uçtan uca testi yapılmadı.


## 29 Kasım — A1–A2 sağlık ve kişisel bakım için 60 yeni benzersiz kelime

- Yeni `vocabulary-expansion-19.js` paketine 60 isim eklendi: A1.1 3, A1.2 10, A2.1 19 ve A2.2 28.
- Temalar: kişisel bakım ve banyo; diş sağlığı; doktor ziyareti; belirtiler; ilaçlar; ilk yardım, yaralanmalar ve tıbbi cihazlar.
- Her kayıtta artikel/cinsiyet başlıkta, Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, tekil/çoğul kullanım notu ve tema alanı bulunur. Yalnızca tek kelimelik isim başlıkları kullanıldı; çok sözcüklü "Erste Hilfe" gibi ifadeler kelime hedefine eklenmedi.
- Yeni 60 başlık, `WORDS`, `KAPITEL5`, `B_WORDS`, `EXTRA_WORDS` ve `EXTRA2_WORDS`–`EXTRA18_WORDS` kaynaklarının tamamına karşı artikelden bağımsız normalize edilmiş başlık ve Türkçe anlam kontrolünden geçirildi. Paket içinde de başlık ve Türkçe karşılık tekilliği doğrulandı; yinelenen başlık veya birebir yinelenen anlam yok.
- Net artış: global benzersiz kelime 2.074 → **2.134**; A1–A2 benzersiz kelime 1.339 → **1.399**. 5.200 hedefinde ilerleme **%41,0**; kalan **3.066**.
- Alt seviye erişilebilir kart sayıları: A1.1 433, A1.2 345, A2.1 321, A2.2 339; A1–A2 toplamı 1.438. Tüm seviyelerde erişilebilir kart toplamı 2.264. DB kaynak kayıt sayısı 2.178 → 2.238; KAPITEL5 105 kayıt olarak korundu.
- `index.html` yükleme zincirine ve `DB` havuzuna `EXTRA19_WORDS` eklendi; mevcut kelime kayıtlarının sırası ve ilerleme kimlikleri değiştirilmedi. Service Worker çevrimdışı varlık listesine paket eklendi ve kabuk önbelleği v41 → v42 yükseltildi.
- Doğrulama: 60/60 kayıt; zorunlu alanlar; artikel, seviye ve biçim notları; Almanca örnek ve Türkçe çeviri; paket içi tekillik; önceki tüm kelime bankalarıyla tekrar kontrolü; HTML yükleme ve DB bağlantısı; Service Worker varlık/sürüm eşleşmesi. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 29 Kasım — A1–A2 spor, açık hava ve müzik için 50 yeni benzersiz kelime

- Yeni `vocabulary-expansion-20.js` paketine 50 isim eklendi: A1.2 10, A2.1 20 ve A2.2 20.
- Temalar: yüzme ve plaj; kamp ve yürüyüş; spor ve müsabaka; müzik ve konser; kış etkinlikleri; hava ve doğa.
- Her kayıtta artikel/cinsiyet başlıkta, Türkçe anlam, Almanca örnek cümle ve Türkçe çevirisi, tekil/çoğul kullanım notu ve tema alanı bulunur.
- Başlıklar, `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA_WORDS`–`EXTRA19_WORDS` içindeki toplam 2.343 mevcut kaynak kaydına karşı artikelden bağımsız; Türkçe anlamlar da noktalama ve boşluk normalizasyonuyla kontrol edildi. Önceki bankalarda başlık eşleşmesi 0, birebir normalize edilmiş Türkçe anlam eşleşmesi 0. Önceden bulunan `die Regenjacke` ve `die Sonnencreme` adayları tekrar oldukları için pakete alınmadı; `der Wettbewerb` ile yakın anlamlı olabilecek `der Wettkampf` yerine farklı kavram olan `das Turnier` seçildi. Paket içinde 50/50 başlık ve Türkçe karşılık tekil.
- Net artış: global benzersiz kelime 2.134 → **2.184**; A1–A2 benzersiz kelime 1.399 → **1.449**. 5.200 hedefinde ilerleme **%42,0**; kalan **3.016**.
- Alt seviye erişilebilir kart sayıları: A1.1 433, A1.2 355, A2.1 341, A2.2 359; A1–A2 toplamı 1.488. Tüm seviyelerde erişilebilir kart toplamı 2.314. DB kaynak kayıt sayısı 2.238 → 2.288; KAPITEL5 105 kayıt olarak korundu.
- `index.html` yükleme zincirine ve `DB` havuzuna `EXTRA20_WORDS` eklendi; mevcut kelime kayıtlarının sırası ve ilerleme kimlikleri değiştirilmedi. Service Worker çevrimdışı varlık listesine paket eklendi ve kabuk önbelleği v42 → v43 yükseltildi.
- Paket içi 50 kayıt, zorunlu alanlar, A1–A2 seviye dağılımı, örnek cümle/çeviri ve başlık/anlam tekilliği ön kontrolleri başarılı. Son dil kontrolünde piyano edatı `am Klavier`, konser yönelimi `zu einem Konzert` ve takım rakibi ifadesi daha doğal Almanca ile düzeltildi. Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 29 Kasım A1–A2 konut ve ev bakımı kelime paketi 21

- `vocabulary-expansion-21.js` dosyasına 60 yeni A1–A2 isim başlığı eklendi: 10 A1.2, 25 A2.1 ve 25 A2.2.
- Temalar: kiralama ve ev arama, bina bölümleri, bina güvenliği, tesisat ve onarım, enerji/yan giderler, atık yönetimi, sigorta ve taşınma belgeleri.
- Her kayıtta doğru artikel, Türkçe karşılık, doğal Almanca örnek, Türkçe çeviri, çoğul bilgisi (sayılmayan/çoğunlukla tekil adlarda tekil notu), seviye ve tema bulunur.
- Paket, temel `WORDS` ve `EXTRA1–20` kaynakları, `B_WORDS` ve `KAPITEL5` ile artikelden bağımsız normalize edilmiş başlık ve normalize edilmiş Türkçe anlam üzerinden karşılaştırıldı. Paket içinde veya mevcut bankalarda başlık/anlam çakışması bulunmadı; 60 kaydın tamamı net yeni başlıktır.
- Global benzersiz kelime sayısı 2.184 → **2.244**; A1–A2 benzersiz kelime sayısı 1.449 → **1.509**. Bu tur net artış **60**, 5.200 hedefine kalan **2.956**.
- Erişilebilir seviye kartları: A1.2 355 → 365, A2.1 341 → 366, A2.2 359 → 384; toplam 2.314 → **2.374**. B1–B2 içerik ve sayaçları değiştirilmedi.
- `index.html` içinde paket hem script olarak yüklendi hem de ana `DB` kelime havuzuna eklendi. Service Worker varlık listesi güncellendi; önbellek sürümü v43 → v44.
- Statik kontrol: 60 kayıt, 60 farklı normalize edilmiş başlık, 60 farklı Türkçe karşılık, zorunlu alanlar, A1–A2 seviye dağılımı, çoğul/tekil notları ve örnek cümlelerde hedef başlığın bulunması başarılı.
- Gerçek tarayıcı, mobil cihaz ve Supabase hesabıyla uçtan uca test bu turda yapılmadı.


## 29 Kasım — A1–A2 seyahat, ulaşım, konaklama ve yol güvenliği kelime paketi 22

- Yeni `vocabulary-expansion-22.js` paketine 60 yeni isim eklendi: A1.2 10, A2.1 25 ve A2.2 25.
- Temalar: posta ve gönderi; seyahat ve bagaj; tren, otobüs ve havaalanı; otel ve konaklama; turizm; otopark, otoyol ve araç güvenliği.
- Her kayıtta doğru artikel, Türkçe karşılık, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema bulunur.
- 60 başlık, temel `WORDS`, `B_WORDS`, `KAPITEL5` ve `EXTRA1–21` kaynaklarının tamamına karşı artikelden bağımsız normalize edilmiş başlık ve normalize edilmiş Türkçe anlamla kontrol edildi. Önceki kaynaklarda başlık veya birebir normalize edilmiş anlam çakışması yok; paket içinde 60/60 başlık ve anlam tekil.
- Net artış: global benzersiz kelime 2.244 → **2.304**; A1–A2 benzersiz kelime 1.509 → **1.569**. Bu tur net artış **60**, 5.200 hedefine ilerleme **%44,3**, kalan **2.896**.
- Erişilebilir alt seviye kartları: A1.2 365 → **375**, A2.1 366 → **391**, A2.2 384 → **409**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 1.548 → **1.608**; tüm seviyelerde erişilebilir kart toplamı 2.374 → **2.434**. B1–B2 içeriği değiştirilmedi.
- `index.html` yükleme zincirine ve ana `DB` kelime havuzuna `EXTRA22_WORDS` eklendi; yeni kayıtlar önceki kayıtların sırasını ve ilerleme kimliklerini değiştirmeden sona eklendi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v44 → v45 yükseltildi.
- Statik doğrulama: 60 kayıt; 60/60 benzersiz normalize başlık ve Türkçe karşılık; zorunlu alanlar; A1–A2 seviye dağılımı; artikel, çoğul/tekil notu, örnek cümle ve çeviri; HTML yükleme/DB bağlantısı ve Service Worker dosya/sürüm eşleşmesi başarılı.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test bu turda yapılmadı.

## 29 Kasım — A1–A2 dijital yaşam, bankacılık ve hava durumu için 60 yeni benzersiz kelime (paket 23)

- Yeni vocabulary-expansion-23.js paketine 60 isim eklendi: dijital cihazlar ve internet (29), bankacılık ve ödeme (13), hava durumu ve doğa (18).
- Seviye dağılımı: A1.2 16, A2.1 18, A2.2 26. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel/cinsiyet başlıkta, Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur.
- Paket başlıkları ve anlamları, temel WORDS, KAPITEL5, B_WORDS ve EXTRA1–22 kaynaklarına karşı artikelden bağımsız başlık normalizasyonu ve Türkçe anlam normalizasyonuyla denetlendi. Önceden bulunan başlıklar (ör. die Fernbedienung, der Ordner, die Verbindung, der Geldautomat, die Überweisung, der Blitz, der Nebel) pakete alınmadı. Paket içinde 60/60 başlık ve Türkçe karşılık tekil.
- Net artış: global benzersiz kelime 2.304 → **2.364**; A1–A2 benzersiz kelime 1.569 → **1.629**. 5.200 hedefinde ilerleme **%45,5**; kalan **2.836**.
- Erişilebilir kartlar: A1.2 375 → **391**, A2.1 391 → **409**, A2.2 409 → **435**; A1.1 433 olarak korundu. A1–A2 toplamı 1.608 → **1.668**; tüm seviyelerde toplam 2.434 → **2.494**. Ana kelime kaynak kayıtları 2.408 → **2.468**; KAPITEL5 105 olarak korundu.
- index.html yükleme zincirine ve ana DB havuzuna EXTRA23_WORDS eklendi. Yeni kayıtlar mevcut kayıtların sonuna eklendi; eski ilerleme kimlikleri ve Supabase şeması değiştirilmedi. Service Worker listesine yeni paket eklendi, kabuk önbelleği v45 → v46 yükseltildi.
- Doğrulama: 60 kayıt; 60 benzersiz başlık ve anlam; zorunlu alanlar; artikel, çoğul/tekil notları; seviye dağılımı; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi. Gerçek tarayıcı, mobil cihaz ve Supabase hesabıyla uçtan uca test yapılmadı.

## 29 Kasım — A1–A2 kamu hizmetleri ve evcil hayvan bakımı için 60 yeni benzersiz kelime (paket 24)

- Yeni `vocabulary-expansion-24.js` paketine 60 isim eklendi: kamu hizmetleri ve resmî belgeler (27), evcil hayvanlar ve hayvan bakımı (33).
- Seviye dağılımı: A1.2 10, A2.1 19, A2.2 31. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel/cinsiyet başlıkta, Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur.
- Yeni 60 başlık, temel `WORDS`, `KAPITEL5`, `B_WORDS`, `EXTRA_WORDS` ve `EXTRA2_WORDS`–`EXTRA23_WORDS` kaynaklarının tamamıyla artikelden bağımsız normalize edilmiş başlık ve normalize edilmiş Türkçe anlam üzerinden karşılaştırıldı. Önceki bankalarda başlık veya birebir normalize edilmiş anlam çakışması yok; paket içinde de 60/60 başlık ve Türkçe karşılık tekil.
- Net artış: global benzersiz kelime 2.364 → **2.424**; A1–A2 benzersiz kelime 1.629 → **1.689**. Bu tur net artış **60**; 5.200 hedefinde ilerleme **%46,6**, kalan **2.776**.
- Erişilebilir alt seviye kartları: A1.2 391 → **401**, A2.1 409 → **428**, A2.2 435 → **466**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 1.668 → **1.728**; tüm seviyelerde erişilebilir kart toplamı 2.494 → **2.554**. Ana kelime kaynak kayıtları 2.468 → **2.528**; KAPITEL5 105 kayıt olarak korundu.
- `index.html` yükleme zincirine ve ana `DB` kelime havuzuna `EXTRA24_WORDS` eklendi. Önceki kayıtların sırası ve ilerleme kimlikleri korunarak yeni 60 kayıt sona eklendi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v46 → v47 yükseltildi.
- Doğrulama: 60 kayıt; zorunlu alanlar; artikel; A1–A2 seviye dağılımı; örnek cümle/çeviri; çoğul/tekil notu; paket içi tekillik; tüm önceki kelime kaynaklarıyla tekrar kontrolü; HTML script/DB bağlantısı ve Service Worker varlık/sürüm eşleşmesi. Gerçek tarayıcı, mobil cihaz ve Supabase hesabıyla uçtan uca test yapılmadı.


## 29 Kasım — A1–A2 kitap, tiyatro/sinema, fotoğraf ve görsel sanatlar için 60 yeni benzersiz kelime (paket 25)

- Yeni `vocabulary-expansion-25.js` paketine 60 isim eklendi: kitap ve kütüphane (20), tiyatro ve film (20), fotoğrafçılık (12), görsel sanatlar (8).
- Seviye dağılımı: A1.2 12, A2.1 29, A2.2 19. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru artikel/cinsiyet başlıkta, Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur.
- 60 aday; temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA1_WORDS`–`EXTRA24_WORDS` kaynaklarıyla artikelden bağımsız normalize edilmiş başlık ve Türkçe anlam üzerinden kontrol edildi. İlk aday havuzundaki `die Rückgabefrist` mevcut `EXTRA15_WORDS` kaynağında bulunduğu için çıkarıldı; `die Ausleihe`, `die Kulisse` ve `die Theaterkarte` de anlam yakınlığı nedeniyle daha ayırt edici `der Bibliothekskatalog`, `der Bühneneingang` ve `das Programmheft` ile değiştirildi. Son pakette 60/60 başlık ve anlam tekil; önceki bankalarla başlık veya birebir normalize edilmiş anlam çakışması yok.
- Net artış: global benzersiz kelime 2.424 → **2.484**; A1–A2 benzersiz kelime 1.689 → **1.749**. Bu tur net artış **60**; 5.200 hedefinde ilerleme **%47,8**, kalan **2.716**.
- Erişilebilir alt seviye kartları: A1.2 401 → **413**, A2.1 428 → **457**, A2.2 466 → **485**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 1.728 → **1.788**; tüm seviyelerde erişilebilir kart toplamı 2.554 → **2.614**. Ana kelime kaynak kayıtları 2.528 → **2.588**; KAPITEL5 105 kayıt olarak korundu.
- `index.html` yükleme zincirine ve ana `DB` kelime havuzuna `EXTRA25_WORDS` eklendi. Yeni kayıtlar önceki kayıtların sonuna eklendi; mevcut ilerleme kimlikleri ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v47 → v48 yükseltildi.
- Statik doğrulama: 60 kayıt; 60/60 benzersiz normalize başlık ve Türkçe anlam; zorunlu alanlar; artikel; seviye dağılımı; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 29 Kasım — A1–A2 iş yaşamı, lojistik, telefon iletişimi ve iş güvenliği için 60 yeni benzersiz kelime (paket 26)

- Yeni `vocabulary-expansion-26.js` paketine 60 isim eklendi: iş günü ve ofis (12), iş güvenliği (6), depo ve lojistik (15), telefon iletişimi (13), toplantı ve organizasyon (8), ofis belgeleri (2) ve ilgili işyeri terimleri.
- Seviye dağılımı: A1.2 12, A2.1 28, A2.2 20. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel/cinsiyet başlıkta; Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur.
- 60 aday; temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA1_WORDS`–`EXTRA25_WORDS` kaynaklarının tamamıyla artikelden bağımsız normalize edilmiş başlık ve normalize edilmiş Türkçe anlam üzerinden karşılaştırıldı. Başlık veya birebir normalize edilmiş anlam çakışması yok; paket içinde de 60/60 başlık ve Türkçe karşılık tekil.
- Net artış: global benzersiz kelime 2.484 → **2.544**; A1–A2 benzersiz kelime 1.749 → **1.809**. Bu tur net artış **60**; 5.200 hedefinde ilerleme **%48,9**, kalan **2.656**.
- Erişilebilir alt seviye kartları: A1.2 413 → **425**, A2.1 457 → **485**, A2.2 485 → **505**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 1.788 → **1.848**; tüm seviyelerde erişilebilir kart toplamı 2.614 → **2.674**. Ana kelime kaynak kayıtları 2.588 → **2.648**; KAPITEL5 105 kayıt olarak korundu.
- `index.html` yükleme zincirine ve ana `DB` kelime havuzuna `EXTRA26_WORDS` eklendi. Yeni kayıtlar önceki kayıtların sonuna eklenir; mevcut ilerleme kimlikleri ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v48 → v49 yükseltildi.
- Statik doğrulama: 60 kayıt; 60/60 benzersiz normalize başlık ve Türkçe anlam; zorunlu alanlar; artikel; A1–A2 seviye dağılımı; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 29 Kasım — A1–A2 mutfak, yemek hazırlama, restoran ve gıda güvenliği için 60 yeni benzersiz kelime (paket 27)

- Yeni `vocabulary-expansion-27.js` paketine 60 isim eklendi: mutfak araçları ve yüzeyleri (10), fırıncılık ve hamur (10), sebze ve baklagiller (10), otlar ve çeşniler (10), restoran ve sipariş (8), gıda etiketi ve güvenliği (12).
- Seviye dağılımı: A1.2 12, A2.1 28, A2.2 20. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel/cinsiyet başlıkta; Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur.
- 60 aday; temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA_WORDS`–`EXTRA26_WORDS` kaynaklarının tamamıyla artikelden bağımsız normalize edilmiş başlık ve normalize edilmiş Türkçe anlam üzerinden karşılaştırıldı. Önceki bankalarla başlık veya birebir normalize edilmiş anlam çakışması yok; paket içinde de 60/60 başlık ve anlam tekil. Yakın anlamlı mutfak/servis terimleri ayrıca gözden geçirildi.
- Net artış: global benzersiz kelime 2.544 → **2.604**; A1–A2 benzersiz kelime 1.809 → **1.869**. Bu tur net artış **60**; 5.200 hedefinde ilerleme **%50,1**, kalan **2.596**.
- Erişilebilir alt seviye kartları: A1.2 425 → **437**, A2.1 485 → **513**, A2.2 505 → **525**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 1.848 → **1.908**; tüm seviyelerde erişilebilir kart toplamı 2.674 → **2.734**. Ana kelime kaynak kayıtları 2.648 → **2.708**; KAPITEL5 105 kayıt olarak korundu.
- `index.html` yükleme zincirine ve ana `DB` kelime havuzuna `EXTRA27_WORDS` eklendi. Yeni kayıtlar önceki kayıtların sonuna eklenir; mevcut ilerleme kimlikleri ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v49 → v50 yükseltildi.
- Statik doğrulama: 60 kayıt; 60/60 benzersiz normalize başlık ve Türkçe anlam; zorunlu alanlar; artikel; A1–A2 seviye dağılımı; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 30 Kasım — A1–A2 sürücü kursu, trafik güvenliği, araç bakımı ve resmî araç işlemleri için 60 yeni benzersiz kelime (paket 28)

- Yeni `vocabulary-expansion-28.js` paketine 60 isim eklendi. İçerik; sürücü kursu ve sınavlar, trafik kuralları ve yaya güvenliği, araç kumandaları ve parçaları, periyodik bakım ve arıza yardımı, araç tescili ve sigorta, otoyol ve park kurallarını kapsar.
- Seviye dağılımı: A1.2 8, A2.1 28, A2.2 24. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel başlıkta; Türkçe anlam, doğal Almanca örnek, Türkçe çeviri, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur.
- 60 aday; temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA_WORDS`–`EXTRA27_WORDS` kaynaklarının tamamıyla artikelden bağımsız normalize edilmiş Almanca başlık ve normalize edilmiş Türkçe anlam üzerinden karşılaştırıldı. Önceden bulunan `Fahrgemeinschaft`, `Mietwagen`, `Zebrastreifen`, `Verkehrsschild`, `Parkscheibe`, `Parkuhr`, `Parkgarage`, `Panne`, `Ersatzreifen`, `Scheibenwischer`, `Windschutzscheibe`, `Verbandskasten` ve benzeri adaylar dışarıda bırakıldı. Son pakette başlık veya birebir normalize edilmiş anlam çakışması yok; paket içinde 60/60 başlık ve Türkçe karşılık tekil.
- Net artış: global benzersiz kelime 2.604 → **2.664**; A1–A2 benzersiz kelime 1.869 → **1.929**. Bu tur net artış **60**; 5.200 hedefinde ilerleme **%51,2**, kalan **2.536**.
- Erişilebilir alt seviye kartları: A1.2 437 → **445**, A2.1 513 → **541**, A2.2 525 → **549**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 1.908 → **1.968**; tüm seviyelerde erişilebilir kart toplamı 2.734 → **2.794**. Ana kelime kaynak kayıtları 2.708 → **2.768**; KAPITEL5 105 kayıt olarak korundu.
- `index.html` yükleme zincirine ve ana `DB` kelime havuzuna `EXTRA28_WORDS` eklendi. Paket, mevcut kelimelerin sonuna eklendi; eski ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v50 → v51 yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; 60/60 benzersiz normalize başlık ve Türkçe anlam; zorunlu alanlar; artikel; A1–A2 seviye dağılımı; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 30 Kasım — A1–A2 çiftlik yaşamı, tarla tarımı, süt üretimi ve hayvancılık için 60 yeni benzersiz kelime (paket 29)

- Yeni vocabulary-expansion-29.js paketine 60 isim eklendi: çiftlik yaşamı ve hayvanlar (12), tarım ve hasat (28), toprak bakımı, süt üretimi, hayvan besleme ve arıcılık (20).
- Seviye dağılımı: A1.2 12, A2.1 28, A2.2 20. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel/cinsiyet Almanca başlıkta; Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya çoğul kullanılmama notu ve tema alanı bulunur.
- Paket başlıkları ve Türkçe anlamları, temel WORDS, KAPITEL5, B_WORDS ve EXTRA1_WORDS–EXTRA28_WORDS kaynaklarıyla artikelden bağımsız normalize başlık ve normalize Türkçe anlam üzerinden denetlendi. İlk aday taramasında mevcut der Zaun kaydı bulunduğu için çıkarıldı ve das Hoftor ile değiştirildi; der Futtertrog de mevcut hayvan mama kabına yakın anlamı nedeniyle die Tränke ile değiştirildi. Son pakette 60/60 başlık ve Türkçe anlam tekil; paket içi tekrar yok.
- Net artış: global benzersiz kelime 2.664 → **2.724**; A1–A2 benzersiz kelime 1.929 → **1.989**. Bu tur net artış **60**; 5.200 hedefinde ilerleme **%52,4**, kalan **2.476**.
- Erişilebilir alt seviye kartları: A1.2 445 → **457**, A2.1 541 → **569**, A2.2 549 → **569**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 1.968 → **2.028**; tüm seviyelerde erişilebilir kart toplamı 2.794 → **2.854**. Ana kelime kaynak kayıtları 2.768 → **2.828**; KAPITEL5 105 kayıt olarak korundu.
- index.html yükleme zincirine ve ana DB kelime havuzuna EXTRA29_WORDS eklendi. Yeni kayıtlar önceki kayıtların sonuna eklenir; eski ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v51 → v52 yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; 60/60 benzersiz normalize başlık ve Türkçe anlam; zorunlu alanlar; artikel; seviye dağılımı; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi. JavaScript paket sözdizimi ve kayıt alanları kontrol edildi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 30 Kasım — A1–A2 okul yaşamı, öğrenme yöntemleri, kurslar ve sınavlar için 60 yeni benzersiz kelime (paket 30)

- Yeni `vocabulary-expansion-30.js` paketine 60 isim eklendi: okul dersleri ve takvim (12), okul yaşamı ve sınıf etkinlikleri (28), kurs yönetimi, öğrenme materyalleri, değerlendirme ve eğitim danışmanlığı (20).
- Seviye dağılımı: A1.2 12, A2.1 28, A2.2 20. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel Almanca başlıkta; Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur.
- 60 aday temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA_WORDS`–`EXTRA29_WORDS` kaynaklarıyla karşılaştırıldı. Artikelden bağımsız normalize başlık ve Türkçe anlam kontrollerinde seçilen 60 kayıtta çakışma yok; paket içinde de 60/60 başlık ve anlam tekil. `das Zeugnis` ve `die Abschlussprüfung` gibi mevcut başlıklar aday havuzundan çıkarıldı. Yakın anlamlı okul terimleri ayrıca gözden geçirildi.
- Net artış: global benzersiz kelime 2.724 → **2.784**; A1–A2 benzersiz kelime 1.989 → **2.049**. Bu tur net A1–A2 artışı **60**.
- 5.200 hedefi A1–A2 benzersiz kelime sayısı üzerinden hesaplandığında doğru ilerleme **%39,4** (2.049 / 5.200), kalan **3.151** kelimedir. Önceki raporlardaki %52,4 değeri global benzersiz sayının hedefle karşılaştırılmasından geliyordu; A1–A2 hedef ilerlemesi olarak kullanılmamalıdır.
- Ana kelime kaynak kayıtları 2.828 → **2.888**; bu kayıt sayısı benzersiz kelime sayısından ayrı tutulur. KAPITEL5 105 kayıt olarak korundu.
- `index.html` yükleme zincirine ve ana `DB` havuzuna `EXTRA30_WORDS` eklendi; mevcut kayıtların sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v52 → v53 yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 12/28/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 30 Kasım — A1–A2 spor, antrenman, müsabaka ve fitness için 60 yeni benzersiz kelime (paket 31)

- Yeni `vocabulary-expansion-31.js` paketine 60 isim eklendi. İçerik; spor dalları ve kulüp yaşamı (12), antrenman, ekipman ve takım/müsabaka dili (28), yarışma sonuçları, atletizm, fitness ölçümü, spor sakatlıkları ve toparlanma (20).
- Seviye dağılımı: A1.2 12, A2.1 28, A2.2 20. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel Almanca başlıkta; Türkçe anlam, seviyeye uygun Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur.
- 60 aday; temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA_WORDS`–`EXTRA30_WORDS` kaynaklarının tamamıyla karşılaştırıldı. Artikelden bağımsız normalize Almanca başlık ve Türkçe anlam denetiminde seçilen 60 kayıtta mevcut bankalarla çakışma yok; paket içinde de 60/60 başlık ve anlam tekil. `Mitgliedschaft`, `Training`, `Mannschaft`, `Schiedsrichter`, `Turnier`, `Verlängerung`, `Bandage`, `Spind`, `Trinkflasche`, `Schwimmbrille`, `Stoppuhr`, `Kursleiter`, `Startnummer` ve yakın anlamlı `Turnbeutel` gibi mevcut/örtüşen adaylar pakete alınmadı.
- Net artış: global benzersiz kelime 2.784 → **2.844**; A1–A2 benzersiz kelime 2.049 → **2.109**. Bu tur net yeni benzersiz kelime artışı **60**. 5.200 A1–A2 hedefinde ilerleme **%40,6**, kalan **3.091**.
- Ana kelime kaynak kayıtları 2.888 → **2.948**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.2 457 → **469**, A2.1 569 → **597**, A2.2 569 → **589**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 2.028 → **2.088**; tüm seviyelerde erişilebilir kart toplamı 2.854 → **2.914**.
- `index.html` yükleme zincirine ve ana `DB` havuzuna `EXTRA31_WORDS` eklendi. Yeni kayıtlar mevcut 30 paketin sonuna eklenir; eski kelime ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v53 → v54 yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 12/28/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 30 Kasım — A1–A2 bebek bakımı, erken çocukluk, kreş rutini ve oyun için 60 yeni benzersiz kelime (paket 32)

- Yeni `vocabulary-expansion-32.js` paketine 60 isim eklendi. İçerik; bebek ve küçük çocuk temel eşyaları (15), bebek bakımı, beslenme ve güvenlik (25), kreş rutini, iletişim, yaratıcı oyun ve uyku (20).
- Seviye dağılımı: A1.2 15, A2.1 25, A2.2 20. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta Almanca başlıkta doğru artikel, Türkçe anlam, doğal Almanca örnek ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur. `der Kinderarzt` kaydında dişil biçim `die Kinderärztin` ayrıca belirtilir.
- 60 aday; temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA_WORDS`–`EXTRA31_WORDS` kaynaklarının tamamıyla karşılaştırıldı. Artikelden bağımsız normalize başlık ve Türkçe anlam denetiminde seçilen 60 kayıtta mevcut bankalarla çakışma yok; paket içinde de 60/60 başlık ve anlam tekil. Yakın anlamlı bebek arabası/buggy, bebek yatağı/gitterbett, kreş/Kita ve yedek kıyafet eş anlamlıları ayrı kelime gibi sayılmadı.
- Net artış: global benzersiz kelime 2.844 → **2.904**; A1–A2 benzersiz kelime 2.109 → **2.169**. Bu tur net yeni benzersiz kelime artışı **60**. 5.200 A1–A2 hedefinde ilerleme **%41,7**, kalan **3.031**.
- Ana kelime kaynak kayıtları 2.948 → **3.008**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.2 469 → **484**, A2.1 597 → **622**, A2.2 589 → **609**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 2.088 → **2.148**; tüm seviyelerde erişilebilir kart toplamı 2.914 → **2.974**.
- `index.html` yükleme zincirine ve ana `DB` havuzuna `EXTRA32_WORDS` eklendi. Yeni kayıtlar mevcut 31 paketin sonuna eklenir; eski kelime ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v54 → v55 yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 30 Kasım — A1–A2 bahçe bakımı, bitkiler, toprak ve bahçe canlıları için 60 yeni benzersiz kelime (paket 33)

- Yeni `vocabulary-expansion-33.js` paketine 60 isim eklendi: bahçe mobilyaları, çiçekler ve bitki bölümleri (12); bahçe araçları, yatakları, sulama, dikim ve yaygın bitkiler (28); süs bitkileri, toprak türleri, bitki zararlıları ve bahçe canlıları (20).
- Seviye dağılımı: A1.2 12, A2.1 28, A2.2 20. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru artikel/cinsiyet Almanca başlıkta; Türkçe anlam, seviyeye uygun Almanca örnek cümle ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur. `der Setzling` (dikime hazır genç fide) ile `der Keimling` (tohumdan yeni çıkan filiz) ayrı gelişim aşamaları olarak tanımlandı; `die Blüte` ile `die Knospe` de birbirinden ayrıldı.
- 60 aday; temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA_WORDS`–`EXTRA32_WORDS` kaynaklarının tamamıyla karşılaştırıldı. Artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam denetiminde seçilen 60 kayıtta mevcut bankalarla çakışma yok; paket içinde de 60/60 başlık ve anlam tekil. İlk aday taramasında mevcut bahçe/bitki bankalarında bulunan 21 kayıt çıkarıldı; yakın anlamlı araç, bitki ve bahçe eşyaları ayrı kelime gibi sayılmadı.
- Net artış: global benzersiz kelime 2.904 → **2.964**; A1–A2 benzersiz kelime 2.169 → **2.229**. Bu tur net yeni benzersiz kelime artışı **60**. 5.200 A1–A2 hedefinde ilerleme **%42,9**, kalan **2.971**.
- Ana kelime kaynak kayıtları 3.008 → **3.068**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.2 484 → **496**, A2.1 622 → **650**, A2.2 609 → **629**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 2.148 → **2.208**; tüm seviyelerde erişilebilir kart toplamı 2.974 → **3.034**.
- `index.html` yükleme zincirine ve ana `DB` kelime havuzuna `EXTRA33_WORDS` eklendi. Yeni kayıtlar önceki paketlerin sonuna eklenir; mevcut kelime ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v55 → v56 yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 12/28/20; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; paket JavaScript sözdizimi ve yükleme; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 30 Kasım — A1–A2 kıyafet, dikiş, çamaşır ve tekstil bakımı için 60 yeni benzersiz kelime (paket 34)

- Yeni `vocabulary-expansion-34.js` paketine 60 isim eklendi: kıyafet ve kumaş türleri (16); dikiş, terzilik ve giysi parçaları (22); yıkama, tekstil bakımı, örgü ve ayakkabı bakımı (22).
- Seviye dağılımı: A1.2 16, A2.1 27, A2.2 17. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru artikel/cinsiyet Almanca başlıkta; Türkçe anlam, seviyeye uygun Almanca örnek cümle ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur. Malzeme ve bakım ürünü adlarında doğal tekil kullanım notu verildi. `der Schneider` ve `die Schneiderin` erkek/kadın terzi olarak ayrı sözlüksel başlıklardır.
- 60 aday; temel `WORDS`, `KAPITEL5`, `B_WORDS` ve `EXTRA_WORDS`–`EXTRA33_WORDS` kaynaklarının tamamıyla karşılaştırıldı. Artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam denetiminde mevcut bankalarla çakışma yok; paket içinde de 60/60 başlık ve anlam tekil.
- Net artış: global benzersiz kelime 2.964 → **3.024**; A1–A2 benzersiz kelime 2.229 → **2.289**. Bu tur net yeni benzersiz kelime artışı **60**. 5.200 A1–A2 hedefinde ilerleme **%44,0**, kalan **2.911**.
- Ana kelime kaynak kayıtları 3.068 → **3.128**; KAPITEL5 105 kayıt olarak korundu. Erişilebilir alt seviye kartları A1.2 496 → **512**, A2.1 650 → **677**, A2.2 629 → **646**; A1.1 433 olarak korundu. A1–A2 erişilebilir kart toplamı 2.208 → **2.268**; tüm seviyelerde erişilebilir kart toplamı 3.034 → **3.094**.
- `index.html` yükleme zincirine ve ana `DB` kelime havuzuna `EXTRA34_WORDS` eklendi. Yeni kayıtlar önceki paketlerin sonuna eklenir; mevcut kelime ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine paket eklendi; kabuk önbelleği v56 → v57 yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 16/27/17; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; paket JavaScript veri yapısı; HTML script/DB bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 30 Kasım — A1–A2 ev onarımı, su ve elektrik tesisatı, enerji ve atık ayrıştırma için 60 yeni benzersiz kelime (paket 35)

- Yeni `vocabulary-expansion-35.js` paketine 60 isim eklendi: ev yenileme ve onarım araçları (20); su, gaz, elektrik ve enerji sistemleri (26); atık ayrıştırma ve geri dönüşüm (14).
- Seviye dağılımı: A1.2 10, A2.1 27, A2.2 23. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru artikel/cinsiyet Almanca başlıkta; Türkçe anlam, seviyeye uygun Almanca örnek cümle ve Türkçe çevirisi, çoğul biçimi veya tekil kullanım notu ve tema alanı bulunur. Malzeme adlarında doğal tekil kullanım notu verildi; `die Solaranlage`, `die Photovoltaikanlage` ve `die Solarzelle` sırasıyla genel güneş enerjisi sistemi, elektrik üreten fotovoltaik sistem ve sistemin hücresi olarak ayrıştırıldı.
- Adaylar temel `WORDS`, `KAPITEL5`, `B_WORDS`, `EXTRA_WORDS` ve `EXTRA2_WORDS`–`EXTRA34_WORDS` kaynaklarıyla karşılaştırıldı. Artikelden bağımsız normalize başlık ve Türkçe anlam kontrolleri yapıldı; paket içinde 60/60 başlık ve anlam tekil. İlk taramada mevcut bankalarda bulunan 40'tan fazla başlık veya yakın anlamlı aday elendi; örneğin `der Eimer`, `der Lichtschalter`, `der Wasserhahn`, `die Heizkosten`, `die Jalousie`, `der Schwamm`, `das Putzmittel`, `der Sicherungskasten`, `die Glühbirne`, `der Stromausfall`, `die Nebenkostenabrechnung`, `die Biotonne`, `der Abfluss`, `der Komposthaufen`, `die Türklinke`/`der Türgriff` ve `die Regenrinne`/`die Dachrinne` gibi tekrarlar yeni kelime olarak sayılmadı.
- Net yeni artış: global benzersiz kelime 3.024 → **3.084**; A1–A2 benzersiz kelime 2.289 → **2.349**. Bu tur eklenen net yeni A1–A2 kelime **60**. 5.200 hedefinde ilerleme **%45,2**, kalan **2.851**.
- Ana kelime kaynak kayıtları 3.128 → **3.188**; KAPITEL5 105 kayıt olarak korundu. Bu turun yeni paket dağılımı A1.2 +10, A2.1 +27, A2.2 +23'tür. Güncel erişilebilir alt seviye kartları A1.1 433, A1.2 522, A2.1 704, A2.2 669; B1.1 198, B1.2 193, B2.1 212, B2.2 223; toplam **3.154** karttır. A1–A2 erişilebilir kart toplamı **2.328**'dir.
- Kritik entegrasyon hatası düzeltildi: `index.html` içinde 33. ve 34. paketlerin script etiketleri iç içe geçmişti; bu nedenle 34. paket dosyası uygulamanın tarayıcı yükleme zincirinde çalışmıyordu. Etiketler ayrı ayrı kapatıldı; 34. paket yeniden etkinleştirildi ve 35. paket hem script zincirine hem ana `DB` havuzuna eklendi. Önceden kaynakta kayıtlı 34. paketin 60 kelimesi yeniden erişilebilir oldu; bu turdaki yeni 60 kelimeyle uygulama DB'sinde toplam erişilebilir kart artışı önceki gerçek çalışma durumuna göre **+120** oldu (önceden kaydedilmiş 60 + bu tur eklenen 60). Kaynak bankadaki net yeni benzersiz kelime artışı **+60** olarak raporlanır.
- Service Worker çevrimdışı varlık listesine 35. paket eklendi; kabuk önbelleği v57 → **v58** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 10/27/23; 60/60 normalize başlık ve Türkçe anlam tekilliği; zorunlu alanlar; artikel; çoğul/tekil notu; Almanca örnek ve Türkçe çeviri; paket JavaScript sözdizimi ve çalışma zamanı yüklemesi; HTML script etiketlerinin dengesi ve ayrı kapanışı; `DB` bağlantısı; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 1 Aralık 2026 — A1–A2 Kelime Paketi 40

- Tema: müzik aletleri, müzik toplulukları ve dersleri, nota okuma, müzik teorisi ve ses ekipmanları.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **10**, A2.1 **25**, A2.2 **25**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta Almanca başlık ve artikel, çoğul veya tekil kullanım notu, Türkçe anlam, doğal Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, EXTRA_WORDS, EXTRA2–EXTRA39 ve B_WORDS kaynaklarının tamamıyla; artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam üzerinden karşılaştırıldı. `das Becken` adayı mevcut anlamla çakıştığı için çıkarıldı; pakete alınan 60 kelimede başlık ve anlam tekrarı yoktur. Mevcut `die Note` (okul notu), `die Gitarre`, `das Klavier`, `das Schlagzeug`, `die Flöte`, `die Melodie`, `der Rhythmus`, `das Konzert` ve `das Mikrofon` gibi yakın alan sözcükleriyle karıştırılmadı; yeni terimler ayrı müzik aleti, teori veya ekipman kavramlarıdır.
- Net artış: global benzersiz kelime **3.324 → 3.384**; A1–A2 benzersiz kelime **2.589 → 2.649**. Bu tur eklenen net yeni A1–A2 kelime **60**. 5.200 hedefinde ilerleme **%50,9**, kalan **2.551**.
- Ana kelime kaynak kayıtları **3.428 → 3.488**; KAPITEL5 **105** kayıt olarak korundu. Erişilebilir kart toplamı **3.394 → 3.454**; A1–A2 erişilebilir kart toplamı **2.568 → 2.628**.
- Uygulama entegrasyonu: `vocabulary-expansion-40.js` hem HTML script zincirine hem ana `DB` havuzuna eklendi. Service Worker çevrimdışı varlık listesine paket 40 eklendi; kabuk önbelleği v62 → **v63** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 10/25/25; zorunlu alanlar; artikel; çoğul/tekil notu; örnek ve Türkçe çeviri; normalize başlık/anlam tekilliği; HTML script ve DB entegrasyon bağlantıları; Service Worker varlık ve sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 2 Aralık 2026 — A1–A2 Kelime Paketi 53

- Tema: mutfak gereçleri, mutfak düzeni, küçük ev aletleri, yemek hazırlama ve fırıncılık.
- Bu tur eklenen kayıt: **60**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca başlık ve artikel/cinsiyet, çoğul biçim, Türkçe anlam, doğal Almanca örnek, Türkçe çeviri ve tema alanı bulunur.
- Adaylar mevcut WORDS, EXTRA_WORDS, EXTRA2–EXTRA52 ve B_WORDS kaynaklarıyla normalize Almanca başlık ve Türkçe anlam üzerinden karşılaştırıldı. Aynı anlamı veren yakın adaylar (ör. Backofen, Mikrowelle, Schneebesen, Sieb, Backpapier, Schneidebrett, Sparschäler, Schöpfkelle, Pfannenwender, Küchenzange, Spülbecken, Vorspeise ve Beilage) pakete alınmadı; seçilen 60 kayıtta başlık ve anlam tekrarı yoktur.
- Net artış: global benzersiz kelime **4.088 → 4.148**; A1–A2 benzersiz kelime **3.332 → 3.392**. Bu tur eklenen net yeni A1–A2 kelime **60**. 5.200 hedefinde ilerleme **%65,2**, kalan **1.808**.
- Ana kelime kaynak kayıtları **4.192 → 4.252**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **4.158 → 4.218**; A1–A2 erişilebilir kart toplamı **3.332 → 3.392**.
- Uygulama entegrasyonu: `vocabulary-expansion-53.js` HTML script zincirine ve ana DB havuzuna eklendi. Service Worker çevrimdışı varlık listesine Paket 53 eklendi; kabuk önbelleği v75 → **v76** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; normalize başlık/anlam tekilliği; zorunlu alanlar; artikel/cinsiyet; çoğul; Almanca örnek ve Türkçe çeviri; paket JavaScript sözdizimi; HTML script ve DB entegrasyonu; Service Worker varlık/sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 2 Aralık 2026 — A1–A2 Kelime Paketi 54

- Tema: geometri ve temel şekiller; uzunluk, genişlik, yükseklik ve ağırlık; ölçme ve hesaplama; kesirler, yüzdeler, veri diyagramları ve ölçüm araçları.
- Bu tur eklenen kayıt: **60 net yeni benzersiz A1–A2 kelime**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren doğru Almanca başlık, ayrı artikel ve cinsiyet alanı, çoğul biçim, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS ve EXTRA_WORDS–EXTRA53 kaynaklarının tamamıyla artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam üzerinden karşılaştırıldı. **Mevcut başlık çakışması: 0; mevcut anlam çakışması: 0; paket içi başlık ve anlam tekrarı: 0.** Yakın anlamlı adaylar ayrıca elendi; örneğin Mitte/Mittelpunkt, Entfernung/Strecke/Abstand, Maßband/Zollstock türü ölçüm araçları, Grafik/Diagramm ve Skala/Messskala aynı kavramı iki kez sayacak şekilde pakete alınmadı.
- Net artış: global benzersiz başlık **4.148 → 4.208**; A1–A2 benzersiz başlık **3.392 → 3.452**. 5.200 hedefinde ilerleme **%66,4**, kalan **1.748**.
- Ana kelime kaynak kayıtları **4.252 → 4.312**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **4.218 → 4.278**; A1–A2 erişilebilir kart toplamı **3.392 → 3.452**. Alt seviye artışları A1.2 **+15**, A2.1 **+25**, A2.2 **+20**.
- Uygulama entegrasyonu: `vocabulary-expansion-54.js` dosyası HTML script zincirine ve ana DB havuzuna EXTRA53_WORDS sonrasına eklendi. Önceki kayıt sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine Paket 54 eklendi; kabuk önbelleği **v76 → v77** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; normalize başlık ve Türkçe anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul; Almanca örnek ve Türkçe çeviri; paket veri yapısı; HTML script ve DB entegrasyonu; Service Worker varlık/sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 2 Aralık 2026 — A1–A2 Kelime Paketi 55

- Tema: tiyatro ve etkinlikler, müze ziyareti, görsel sanatlar, seramik ve fotoğrafçılık.
- Bu tur eklenen kayıt: **60 net yeni benzersiz A1–A2 kelime**; seviye dağılımı A1.2 **12**, A2.1 **28**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren Almanca başlık, ayrı artikel ve cinsiyet, çoğul biçim veya doğal tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA54 kaynaklarının tamamındaki mevcut kayıtlarla artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam üzerinden karşılaştırıldı. **Mevcut başlık çakışması: 0; mevcut anlam çakışması: 0; paket içi başlık ve anlam tekrarı: 0.** Tekrar kontrolünde mevcut olduğu için die Aufführung, der Applaus, die Generalprobe, die Ermäßigung, das Bühnenbild, die Requisite, die Skizze, die Leinwand, das Mikrofon ve der Bildausschnitt gibi adaylar pakete alınmadı. Çekim biçimleri ayrı kelime olarak sayılmadı; yakın anlamlılar ayrıca gözden geçirildi.
- Net artış: global benzersiz başlık **4.208 → 4.268**; A1–A2 benzersiz başlık **3.452 → 3.512**. 5.200 hedefinde ilerleme **%67,5**, kalan **1.688**.
- Ana kelime kaynak kayıtları **4.312 → 4.372**; KAPITEL5 **105** kayıt olarak ayrı tutuldu. Erişilebilir kart toplamı **4.278 → 4.338**; A1–A2 erişilebilir kart toplamı **3.452 → 3.512**. Alt seviye artışları A1.2 **+12**, A2.1 **+28**, A2.2 **+20**.
- `EXTRA55_WORDS`, index.html script yükleme zincirine ve ana DB havuzuna EXTRA54_WORDS sonrasına eklendi. Önceki kayıt sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine Paket 55 eklendi; kabuk önbelleği **v77 → v78** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 12/28/20; normalize başlık/anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul veya tekil kullanım notu; Almanca örnek ve Türkçe çeviri; paket JSON/veri yapısı; HTML script/DB entegrasyonu; Service Worker varlık/sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.

## 2 Aralık 2026 — A1–A2 Kelime Paketi 56 (ilerleme kaydı düzeltmesi)

- `vocabulary-expansion-56.js` içinde bulunan 60 kelimelik “Werkzeuge und Heimwerken” paketi önceki commit `b99cfb4` ile uygulamaya zaten eklenmişti; bu bölüm, o committe eksik kalan ilerleme kaydını tamamlar.
- Seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Net artış: global benzersiz kelime **4.268 → 4.328**; A1–A2 benzersiz kelime **3.512 → 3.572**. 5.200 hedefinde ilerleme **%68,7**, kalan **1.628**.
- Ana kelime kaynak kayıtları **4.372 → 4.432**; erişilebilir kart toplamı **4.338 → 4.398**; A1–A2 erişilebilir kart toplamı **3.512 → 3.572**. KAPITEL5 **105** kayıt olarak ayrı tutuldu.
- Paket 56'nın 60 kayıt içerdiği ve seviye dağılımı kaynak dosyadan yeniden doğrulandı. Gerçek tarayıcı, mobil cihaz ve Supabase E2E testi yapılmadı.

## 2 Aralık 2026 — A1–A2 Kelime Paketi 57

- Tema: posta ve paket gönderimi; tren yolculuğu ve havaalanı/ uçuş işlemleri.
- Bu tur eklenen kayıt: **60 net yeni benzersiz A1–A2 kelime**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren Almanca başlık, ayrı artikel ve cinsiyet, çoğul biçim veya doğal tekil kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA56 bankalarıyla artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam üzerinden karşılaştırıldı. **Mevcut başlık çakışması: 0; mevcut anlam çakışması: 0; paket içi başlık ve anlam tekrarı: 0.** Aynı kavramı tekrar edeceği için Briefmarke, Zustellung/Lieferbenachrichtigung, Lieferzeit, Abholstation, Bahnsteig, Durchsage, Bordkarte, Rolltreppe, Zwischenstopp ve Check-in-Schalter gibi adaylar pakete alınmadı.
- Net artış: global benzersiz kelime **4.328 → 4.388**; A1–A2 benzersiz kelime **3.572 → 3.632**. 5.200 hedefinde ilerleme **%69,8**, kalan **1.568**.
- Ana kelime kaynak kayıtları **4.432 → 4.492**; erişilebilir kart toplamı **4.398 → 4.458**; A1–A2 erişilebilir kart toplamı **3.572 → 3.632**. KAPITEL5 **105** kayıt olarak ayrı tutuldu.
- Uygulama entegrasyonu: `EXTRA57_WORDS` HTML script zincirine ve ana DB havuzuna EXTRA56_WORDS sonrasına eklendi. Önceki kayıt sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine Paket 57 eklendi; kabuk önbelleği **v79 → v80** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; normalize başlık/anlam tekilliği; mevcut bankalarla 0 çakışma; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul veya tekil kullanım notu; Almanca örnek ve Türkçe çeviri; paket JavaScript/veri yapısı; HTML script ve DB entegrasyonu; Service Worker varlık/sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 2 Aralık 2026 — A1–A2 Kelime Paketi 58

- Tema: konut arama ve kiralama, taşınma, bina türleri ve ortak alanlar, sayaçlar ve kullanım giderleri, ısıtma sistemleri, bina yönetimi ve konut sigortaları.
- Bu tur eklenen kayıt: **60 net yeni benzersiz A1–A2 kelime**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta artikel içeren Almanca başlık, ayrı artikel ve cinsiyet, çoğul biçimi veya doğal tekil/çoğul kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA57 kaynaklarının tamamıyla artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam üzerinden kontrol edildi. **Eklenen 60 kelimede mevcut başlık çakışması: 0; mevcut anlam çakışması: 0; paket içi başlık ve anlam tekrarı: 0.** Etage ile aynı anlamı taşıyan Stockwerk, bankada zaten bulunan Kaltmiete, Warmmiete ve Grundriss gibi adaylar pakete alınmadı; yakın anlamlı tekrarlar da elendi.
- Net artış: global benzersiz kelime **4.388 → 4.448**; A1–A2 benzersiz kelime **3.632 → 3.692**. 5.200 hedefinde ilerleme **%71,0**, kalan **1.508**.
- Ana kelime kaynak kayıtları **4.492 → 4.552**; erişilebilir kart toplamı **4.458 → 4.518**; A1–A2 erişilebilir kart toplamı **3.632 → 3.692**. KAPITEL5 **105** kayıt olarak ayrı tutuldu. Alt seviye artışları A1.2 **+15**, A2.1 **+25**, A2.2 **+20**.
- Uygulama entegrasyonu: `EXTRA58_WORDS` HTML script zincirine ve ana DB havuzuna EXTRA57_WORDS sonrasına eklendi. Önceki kelime sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine Paket 58 eklendi; kabuk önbelleği **v80 → v81** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; normalize başlık/anlam tekilliği 60/60; mevcut bankalarla 0 başlık ve 0 anlam çakışması; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul veya tekil kullanım notu; Almanca örnek ve Türkçe çeviri; HTML script/DB entegrasyonu; Service Worker varlık/sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 2 Aralık 2026 — A1–A2 Kelime Paketi 59

- Tema: otel konaklaması ve misafir hizmetleri; oda türleri ve yatak donanımı, giriş/çıkış işlemleri, resepsiyon ve bagaj hizmetleri, pansiyon seçenekleri, konaklama alanları ve banyo donanımı.
- Bu tur eklenen kayıt: **60 net yeni benzersiz A1–A2 kelime**; seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**. B1–B2 için yeni içerik üretilmedi.
- Her kayıtta doğru Almanca başlık, artikel/cinsiyet, çoğul biçimi veya doğal tekil/çoğul kullanım notu, Türkçe anlam, seviyeye uygun Almanca örnek cümle, Türkçe çeviri ve tema alanı bulunur.
- Adaylar temel WORDS, KAPITEL5, B_WORDS, EXTRA_WORDS ve EXTRA2–EXTRA58 bankalarının tamamıyla artikelden bağımsız normalize Almanca başlık ve normalize Türkçe anlam üzerinden kontrol edildi. **Eklenen 60 kayıtta mevcut başlık çakışması: 0; mevcut anlam çakışması: 0; paket içi başlık tekrarı: 0; paket içi anlam tekrarı: 0.** Aynı kavramı yineleyen yakın anlamlı adaylar da çıkarıldı.
- Net artış: global benzersiz kelime **4.448 → 4.508**; A1–A2 benzersiz kelime **3.692 → 3.752**. 5.200 hedefinde ilerleme **%72,2**, kalan **1.448**.
- Ana kelime kaynak kayıtları **4.552 → 4.612**; erişilebilir kart toplamı **4.518 → 4.578**; A1–A2 erişilebilir kart toplamı **3.692 → 3.752**. KAPITEL5 **105** kayıt olarak ayrı tutuldu. Alt seviye artışları A1.2 **+15**, A2.1 **+25**, A2.2 **+20**.
- `EXTRA59_WORDS`, index.html script yükleme zincirine ve ana DB havuzuna EXTRA58_WORDS sonrasına eklendi. Önceki kelime sırası, ilerleme kimlikleri, yerel kayıt anahtarı ve Supabase şeması değiştirilmedi.
- Service Worker çevrimdışı varlık listesine Paket 59 eklendi; kabuk önbelleği **v81 → v82** yükseltildi.
- Statik/sentetik doğrulama: 60 kayıt; seviye dağılımı 15/25/20; normalize başlık ve Türkçe anlam tekilliği 60/60; mevcut bankalarla 0 başlık ve 0 anlam çakışması; zorunlu alanlar; artikel/cinsiyet uyumu; çoğul/tekil kullanım; Almanca örnek ve Türkçe çeviri; paket JavaScript veri yapısı; HTML script/DB entegrasyonu; Service Worker varlık/sürüm eşleşmesi.
- Gerçek tarayıcı, mobil cihaz ve Supabase oturumuyla uçtan uca test yapılmadı.


## 20 Aralık 2026 — A1–A2 İfade Paketi 20

- Bu tur **30 yeni Almanca iletişim kalıbı** eklendi. A1.2, A2.1 ve A2.2 seviyelerinde günlük iletişim, randevu, açıklama isteme, karar bildirme, özür ve resmî iletişim konuları işlendi.
- Her kayıtta Almanca ifade, Türkçe anlam, bağlamı gösteren Almanca örnek ve sabit ilerleme kimliği bulunur.
- EXTRA20_PHRASES dizisi uygulamaya eklendi; ifade bankası birleştirmesine ve Service Worker çevrimdışı varlık listesine bağlandı.
- İfade hedefi **962 → 992** olarak güncellendi; 1.400 hedefinde ilerleme **%70,9**, kalan **408**.
- Service Worker kabuk önbelleği **v83 → v84** yükseltildi.
- Doğrulama: 30 kayıt, zorunlu alanlar, seviye/li eşleşmesi ve benzersiz kimlikler kontrol edildi. Gerçek tarayıcı ve Supabase uçtan uca testi bu değişiklikte yapılmadı.


## 20 Aralık 2026 — A1–A2 Kelime Paketi 60

- Tema: kurs ve etkinlik kayıtları, alışveriş/ödeme, banka işlemleri, iş hayatı, müşteri hizmetleri ve resmî kurum işlemleri.
- Bu tur **60 net yeni kelime kaydı** eklendi. Seviye dağılımı A1.2 **15**, A2.1 **25**, A2.2 **20**.
- Her kayıtta Almanca isim, artikel, cinsiyet, çoğul biçimi veya tekil kullanım notu, Türkçe anlam, Almanca örnek cümle, Türkçe çeviri ve tema bulunur.
- `EXTRA60_WORDS` HTML script yükleme zincirine ve ana kelime havuzuna EXTRA59_WORDS sonrasına eklendi. Service Worker çevrimdışı varlık listesine bağlandı; kabuk önbelleği **v84 → v85** yükseltildi.
- Takip sayacı: A1–A2 benzersiz kelime **3.752 → 3.812**; 5.200 hedefinde **%73,3**, kalan **1.388**. Global benzersiz başlık sayacı **4.508 → 4.568**; ana kaynak kayıtları **4.612 → 4.672**. Erişilebilir toplam kart sayısı **4.578 → 4.638**.
- Bu paketteki kayıtlar alan/format ve seviye dağılımı bakımından kontrol edildi. Önceki tüm banka dosyalarıyla tam anlamsal tekrar taraması ve gerçek tarayıcı/Supabase E2E testi bu turda yapılmadı.


## 20 Aralık 2026 — Toplu A1–A2 İçerik Paketi 61 / İfade Paketi 21

- Kelime paketi: **120 kayıt**. Temalar: okul ve öğrenme, sağlık hizmetleri, seyahat/ulaşım, teknoloji, ev ve tamirat, çevre ve günlük davranışlar. Seviye dağılımı A1.2 **39**, A2.1 **60**, A2.2 **21**.
- İfade paketi: **60 kayıt**. Temalar: kayıt ve belge işlemleri, randevu, ödeme, teknik destek, ulaşım, tamirat ve çevre. Seviye dağılımı A1.2 **7**, A2.1 **33**, A2.2 **20**.
- Her kelimede artikel, cinsiyet, çoğul/tekil notu, Türkçe anlam, Almanca örnek ve Türkçe çeviri; her ifadede Türkçe karşılık, örnek kullanım ve sabit ilerleme kimliği bulunur.
- İki paket de HTML script zincirine, ana kelime/ifade bankalarına ve Service Worker çevrimdışı varlık listesine bağlandı. Kabuk önbelleği **v85 → v86** yükseltildi.
- Güncel takip: A1–A2 kelime **3.812 → 3.932** (%75,6; 1.268 kaldı); ifade **992 → 1.052** (%75,1; 348 kaldı). Global benzersiz kelime **4.568 → 4.688**; ana kaynak kelime kaydı **4.672 → 4.792**.
- Statik doğrulama: 120 kelime ve 60 ifade, gerekli alanlar, seviye/`li` eşleşmesi ve benzersiz ilerleme kimlikleri kontrol edildi. Tam banka çapında anlamsal tekrar taraması ve gerçek tarayıcı/Supabase E2E testi henüz yapılmadı.
