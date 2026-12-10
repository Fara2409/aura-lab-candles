/* Aura Lab — логика магазина: языки, каталог, карточка товара, корзина, заказ в WhatsApp */
(() => {
  const WHATSAPP = '994517450079'; // основной номер для заказов
  const FREE_SHIP = 100;
  const SHIP_COST = 5;

  /* ---------- Тексты ---------- */
  const T = {
    ru: {
      neon:'Неон', throw:'Сила аромата',
      fact_burn_v:'45 ч', fact_cure_v:'14 дн.', meta_title:'Aura Lab — свечи ручной работы', meta_desc:'Соевые свечи ручной работы с ароматами настроения. Доставка по Баку.', aria_nav:'Главное меню', aria_lang:'Язык', aria_filter:'Фильтр по настроению', close:'Закрыть', pick_label:'Выберите свечу', hero_hint:'Нажмите на свечу, чтобы зажечь', minus:'Меньше', plus:'Больше',
      skip:'К каталогу', nav_shop:'Каталог', nav_craft:'Как мы делаем', nav_faq:'Вопросы', nav_contact:'Контакты',
      hero_title:'Свет, который пахнет настроением',
      hero_lead:'Соевые свечи, которые мы отливаем вручную в Баку небольшими партиями. Каждая горит около 45 часов и наполняет комнату одним ясным ароматом.',
      hero_cta:'Выбрать свечу', hero_light:'Зажечь свечу', hero_out:'Задуть свечу', hero_label:'Гранатовый сад',
      fact_soy:'соевый воск', fact_burn:'горения', fact_cure:'выдержки',
      shop_title:'Выберите настроение', shop_lead:'Мы собрали ароматы не по нотам, а по тому, что вы хотите почувствовать вечером.',
      craft_title:'Как рождается свеча', craft_lead:'От воска до вашей полки проходит три недели. Мы не торопим этот путь, поэтому аромат раскрывается ровно и долго.',
      s1_t:'Плавим воск', s1_d:'Натуральный соевый воск без парафина нагреваем до 80 °C и вручную вмешиваем парфюмерное масло.',
      s2_t:'Отливаем в стекло', s2_d:'Разливаем по одной свече, ставим хлопковый фитиль и даём воску медленно остыть.',
      s3_t:'Выдерживаем 14 дней', s3_d:'За две недели аромат связывается с воском. Только после этого свеча едет к вам.',
      i1_t:'Доставка по Баку', i1_d:'1–2 дня курьером. Бесплатно от 100 ₼.',
      i2_t:'Оплата', i2_d:'Картой, переводом или наличными при получении.',
      i3_t:'В подарок', i3_d:'Упакуем в коробку с открыткой и вашим текстом.',
      faq_title:'Частые вопросы',
      q1:'Сколько горит одна свеча?', a1:'Около 45 часов. Чтобы воск плавился ровно, в первый раз держите свечу зажжённой 2–3 часа, пока расплавится вся поверхность.',
      q2:'Свечи безопасны для дома с детьми и животными?', a2:'Соевый воск и хлопковый фитиль не дают копоти. Не оставляйте свечу без присмотра и держите её подальше от штор и питомцев.',
      q3:'Можно ли заказать свечу с моим текстом?', a3:'Да. Напишите нам в WhatsApp, и мы сделаем этикетку с именем или пожеланием. Это занимает 3–4 дня.',
      q4:'Что делать со стеклом, когда свеча догорит?', a4:'Принесите стакан нам, и мы наполним его заново со скидкой 15%. Или используйте его под кисти, ручки или суккулент.',
      contact_title:'Напишите нам', contact_lead:'Поможем подобрать аромат, соберём подарочный набор или ответим на любой вопрос.',
      f_name:'Ваше имя', f_phone:'Телефон или WhatsApp', f_msg:'Сообщение', f_send:'Отправить в WhatsApp',
      foot_note:'Сделано вручную в Баку',
      cart_title:'Ваша корзина', cart_total:'Итого', cart_checkout:'Оформить заказ в WhatsApp', cart_note:'Мы подтвердим заказ и время доставки в течение часа.',
      cart_empty:'В корзине пока пусто.', cart_browse:'Перейти в каталог', remove:'Убрать',
      ship_left:'До бесплатной доставки осталось {x}', ship_free:'Доставка будет бесплатной', ship_cost:'Доставка',
      add:'В корзину', added:'Добавлено в корзину', more:'Подробнее',
      all:'Все', calm:'Спокойствие', energy:'Бодрость', evening:'Вечер', cozy:'Уют',
      top:'Верх', heart:'Сердце', base:'База', burn:'Горение', size:'Объём', hours:'ч', grams:'г',
      order_hi:'Здравствуйте! Хочу заказать:', order_total:'Итого', order_ship:'доставка',
      msg_hi:'Здравствуйте! Меня зовут', msg_phone:'Мой номер',
    },
    az: {
      neon:'Neon', throw:'Ətir gücü',
      fact_burn_v:'45 saat', fact_cure_v:'14 gün', meta_title:'Aura Lab — əl işi şamlar', meta_desc:'Əhval ətirli əl işi soya şamları. Bakı üzrə çatdırılma.', aria_nav:'Əsas menyu', aria_lang:'Dil', aria_filter:'Əhvala görə filtr', close:'Bağla', pick_label:'Şam seçin', hero_hint:'Yandırmaq üçün şama toxunun', minus:'Azalt', plus:'Artır',
      skip:'Kataloqa keç', nav_shop:'Kataloq', nav_craft:'Necə hazırlayırıq', nav_faq:'Suallar', nav_contact:'Əlaqə',
      hero_title:'Əhvalınızın ətri olan işıq',
      hero_lead:'Bakıda kiçik partiyalarla əl ilə tökdüyümüz soya şamları. Hər biri təxminən 45 saat yanır və otağı bir aydın ətirlə doldurur.',
      hero_cta:'Şam seçin', hero_light:'Şamı yandırın', hero_out:'Şamı söndürün', hero_label:'Nar bağı',
      fact_soy:'soya mumu', fact_burn:'yanma', fact_cure:'yetişmə',
      shop_title:'Əhvalınızı seçin', shop_lead:'Ətirləri notlara görə yox, axşam nə hiss etmək istədiyinizə görə qruplaşdırdıq.',
      craft_title:'Şam necə yaranır', craft_lead:'Mumdan rəfinizə qədər üç həftə keçir. Bu yolu tələsdirmirik, ona görə də ətir bərabər və uzun açılır.',
      s1_t:'Mumu əridirik', s1_d:'Parafinsiz təbii soya mumunu 80 °C-yə qədər qızdırır və ətir yağını əl ilə qarışdırırıq.',
      s2_t:'Şüşəyə tökürük', s2_d:'Hər şamı ayrıca tökür, pambıq fitil qoyur və mumun yavaş soyumasına imkan veririk.',
      s3_t:'14 gün saxlayırıq', s3_d:'İki həftə ərzində ətir mumla birləşir. Yalnız bundan sonra şam sizə yola düşür.',
      i1_t:'Bakı üzrə çatdırılma', i1_d:'Kuryerlə 1–2 gün. 100 ₼-dan pulsuz.',
      i2_t:'Ödəniş', i2_d:'Kartla, köçürmə ilə və ya təhvil zamanı nağd.',
      i3_t:'Hədiyyə üçün', i3_d:'Qutuya qablaşdırıb, sizin mətninizlə açıqca əlavə edərik.',
      faq_title:'Tez-tez verilən suallar',
      q1:'Bir şam nə qədər yanır?', a1:'Təxminən 45 saat. Mumun bərabər əriməsi üçün ilk dəfə şamı bütün səth əriyənə qədər 2–3 saat yandırın.',
      q2:'Şamlar uşaqlı və heyvanlı ev üçün təhlükəsizdirmi?', a2:'Soya mumu və pambıq fitil his vermir. Şamı nəzarətsiz qoymayın, pərdələrdən və ev heyvanlarından uzaq saxlayın.',
      q3:'Öz mətnimlə şam sifariş edə bilərəmmi?', a3:'Bəli. WhatsApp-da yazın, ad və ya arzu ilə etiket hazırlayaq. Bu 3–4 gün çəkir.',
      q4:'Şam bitəndə şüşə ilə nə etməli?', a4:'Stəkanı bizə gətirin, onu 15% endirimlə yenidən dolduraq. Və ya fırça, qələm və ya sukkulent üçün istifadə edin.',
      contact_title:'Bizə yazın', contact_lead:'Ətir seçməyə kömək edər, hədiyyə dəsti yığar və ya istənilən suala cavab verərik.',
      f_name:'Adınız', f_phone:'Telefon və ya WhatsApp', f_msg:'Mesaj', f_send:'WhatsApp-a göndərin',
      foot_note:'Bakıda əl ilə hazırlanıb',
      cart_title:'Səbətiniz', cart_total:'Cəmi', cart_checkout:'WhatsApp-da sifariş verin', cart_note:'Sifarişi və çatdırılma vaxtını bir saat ərzində təsdiqləyəcəyik.',
      cart_empty:'Səbət hələ boşdur.', cart_browse:'Kataloqa keçin', remove:'Sil',
      ship_left:'Pulsuz çatdırılmaya {x} qalıb', ship_free:'Çatdırılma pulsuz olacaq', ship_cost:'Çatdırılma',
      add:'Səbətə at', added:'Səbətə əlavə olundu', more:'Ətraflı',
      all:'Hamısı', calm:'Sakitlik', energy:'Gümrahlıq', evening:'Axşam', cozy:'Rahatlıq',
      top:'Üst', heart:'Ürək', base:'Baza', burn:'Yanma', size:'Həcm', hours:'saat', grams:'q',
      order_hi:'Salam! Sifariş etmək istəyirəm:', order_total:'Cəmi', order_ship:'çatdırılma',
      msg_hi:'Salam! Mənim adım', msg_phone:'Nömrəm',
    },
    en: {
      neon:'Neon', throw:'Scent throw',
      fact_burn_v:'45 h', fact_cure_v:'14 days', meta_title:'Aura Lab — handmade candles', meta_desc:'Hand-poured soy candles with mood scents. Delivery across Baku.', aria_nav:'Main menu', aria_lang:'Language', aria_filter:'Filter by mood', close:'Close', pick_label:'Choose a candle', hero_hint:'Tap the candle to light it', minus:'Fewer', plus:'More',
      skip:'Skip to shop', nav_shop:'Shop', nav_craft:'How we make them', nav_faq:'FAQ', nav_contact:'Contact',
      hero_title:'Light that smells like a mood',
      hero_lead:'Soy candles hand-poured in small batches in Baku. Each one burns for about 45 hours and fills the room with one clear scent.',
      hero_cta:'Choose a candle', hero_light:'Light the candle', hero_out:'Blow it out', hero_label:'Pomegranate garden',
      fact_soy:'soy wax', fact_burn:'burn time', fact_cure:'curing',
      shop_title:'Pick a mood', shop_lead:'We grouped our scents not by notes, but by how you want your evening to feel.',
      craft_title:'How a candle is made', craft_lead:'It takes three weeks from wax to your shelf. We don’t rush it, so the scent throws evenly and lasts.',
      s1_t:'We melt the wax', s1_d:'Paraffin-free soy wax is heated to 80 °C and the fragrance oil is stirred in by hand.',
      s2_t:'We pour into glass', s2_d:'Each candle is poured one at a time, set with a cotton wick and left to cool slowly.',
      s3_t:'We cure for 14 days', s3_d:'Over two weeks the scent binds with the wax. Only then does the candle ship to you.',
      i1_t:'Delivery in Baku', i1_d:'1–2 days by courier. Free over 100 ₼.',
      i2_t:'Payment', i2_d:'Card, bank transfer or cash on delivery.',
      i3_t:'As a gift', i3_d:'We’ll box it with a card carrying your message.',
      faq_title:'Questions',
      q1:'How long does one candle burn?', a1:'About 45 hours. On the first burn, keep it lit for 2–3 hours until the whole surface melts so it burns evenly.',
      q2:'Are they safe around kids and pets?', a2:'Soy wax and cotton wicks burn without soot. Never leave a candle unattended and keep it away from curtains and pets.',
      q3:'Can I order a candle with my own text?', a3:'Yes. Message us on WhatsApp and we’ll make a label with a name or a wish. It takes 3–4 days.',
      q4:'What do I do with the glass afterwards?', a4:'Bring it back and we’ll refill it for 15% less. Or use it for brushes, pens or a succulent.',
      contact_title:'Write to us', contact_lead:'We’ll help you choose a scent, put together a gift set or answer any question.',
      f_name:'Your name', f_phone:'Phone or WhatsApp', f_msg:'Message', f_send:'Send via WhatsApp',
      foot_note:'Handmade in Baku',
      cart_title:'Your cart', cart_total:'Total', cart_checkout:'Order via WhatsApp', cart_note:'We’ll confirm your order and delivery time within an hour.',
      cart_empty:'Your cart is empty.', cart_browse:'Browse candles', remove:'Remove',
      ship_left:'{x} more for free delivery', ship_free:'Delivery is free', ship_cost:'Delivery',
      add:'Add to cart', added:'Added to cart', more:'Details',
      all:'All', calm:'Calm', energy:'Energy', evening:'Evening', cozy:'Cozy',
      top:'Top', heart:'Heart', base:'Base', burn:'Burn time', size:'Size', hours:'h', grams:'g',
      order_hi:'Hello! I’d like to order:', order_total:'Total', order_ship:'delivery',
      msg_hi:'Hello! My name is', msg_phone:'My number',
    },
    tr: {
      neon:'Neon', throw:'Koku gücü',
      fact_burn_v:'45 saat', fact_cure_v:'14 gün', meta_title:'Aura Lab — el yapımı mumlar', meta_desc:'Ruh haline göre kokulu, el yapımı soya mumları. Bakü içi teslimat.', aria_nav:'Ana menü', aria_lang:'Dil', aria_filter:'Ruh haline göre filtre', close:'Kapat', pick_label:'Mum seçin', hero_hint:'Yakmak için muma dokunun', minus:'Azalt', plus:'Artır',
      skip:'Kataloğa geç', nav_shop:'Katalog', nav_craft:'Nasıl yapıyoruz', nav_faq:'Sorular', nav_contact:'İletişim',
      hero_title:'Ruh halinizin kokusunu taşıyan ışık',
      hero_lead:'Bakü’de küçük partiler halinde elle döktüğümüz soya mumları. Her biri yaklaşık 45 saat yanar ve odayı tek, net bir kokuyla doldurur.',
      hero_cta:'Mum seçin', hero_light:'Mumu yakın', hero_out:'Mumu söndürün', hero_label:'Nar bahçesi',
      fact_soy:'soya mumu', fact_burn:'yanma', fact_cure:'dinlendirme',
      shop_title:'Ruh halinizi seçin', shop_lead:'Kokuları notalara göre değil, akşam ne hissetmek istediğinize göre grupladık.',
      craft_title:'Bir mum nasıl doğar', craft_lead:'Mumdan rafınıza kadar üç hafta geçer. Bu yolu acele ettirmiyoruz, bu yüzden koku dengeli ve uzun süre yayılır.',
      s1_t:'Mumu eritiyoruz', s1_d:'Parafinsiz doğal soya mumunu 80 °C’ye kadar ısıtıp parfüm yağını elle karıştırıyoruz.',
      s2_t:'Cama döküyoruz', s2_d:'Her mumu tek tek döküyor, pamuk fitilini yerleştiriyor ve mumun yavaşça soğumasını bekliyoruz.',
      s3_t:'14 gün dinlendiriyoruz', s3_d:'İki hafta boyunca koku mumla bütünleşir. Mum ancak bundan sonra size yola çıkar.',
      i1_t:'Bakü içi teslimat', i1_d:'Kuryeyle 1–2 gün. 100 ₼ üzeri ücretsiz.',
      i2_t:'Ödeme', i2_d:'Kart, havale veya kapıda nakit.',
      i3_t:'Hediye olarak', i3_d:'Kutuya koyup sizin mesajınızla bir kart ekleriz.',
      faq_title:'Sık sorulan sorular',
      q1:'Bir mum ne kadar yanar?', a1:'Yaklaşık 45 saat. İlk yakışta tüm yüzey eriyene kadar 2–3 saat yanık tutun, böylece mum eşit yanar.',
      q2:'Çocuklu ve evcil hayvanlı evler için güvenli mi?', a2:'Soya mumu ve pamuk fitil is yapmaz. Mumu gözetimsiz bırakmayın, perdelerden ve evcil hayvanlardan uzak tutun.',
      q3:'Kendi yazımla mum sipariş edebilir miyim?', a3:'Evet. WhatsApp’tan yazın, isim veya dilek içeren bir etiket hazırlayalım. Bu 3–4 gün sürer.',
      q4:'Mum bitince camı ne yapmalıyım?', a4:'Bardağı bize getirin, %15 indirimle yeniden dolduralım. Ya da fırça, kalem veya sukulent için kullanın.',
      contact_title:'Bize yazın', contact_lead:'Koku seçmenize yardım eder, hediye seti hazırlar veya her sorunuzu yanıtlarız.',
      f_name:'Adınız', f_phone:'Telefon veya WhatsApp', f_msg:'Mesaj', f_send:'WhatsApp’a gönderin',
      foot_note:'Bakü’de el yapımı',
      cart_title:'Sepetiniz', cart_total:'Toplam', cart_checkout:'WhatsApp’tan sipariş verin', cart_note:'Siparişinizi ve teslimat saatini bir saat içinde onaylayacağız.',
      cart_empty:'Sepetiniz henüz boş.', cart_browse:'Kataloğa geçin', remove:'Kaldır',
      ship_left:'Ücretsiz teslimata {x} kaldı', ship_free:'Teslimat ücretsiz olacak', ship_cost:'Teslimat',
      add:'Sepete ekle', added:'Sepete eklendi', more:'Detaylar',
      all:'Tümü', calm:'Sakinlik', energy:'Enerji', evening:'Akşam', cozy:'Huzur',
      top:'Üst', heart:'Kalp', base:'Dip', burn:'Yanma süresi', size:'Hacim', hours:'sa', grams:'g',
      order_hi:'Merhaba! Sipariş vermek istiyorum:', order_total:'Toplam', order_ship:'teslimat',
      msg_hi:'Merhaba! Benim adım', msg_phone:'Numaram',
    }
  };

  /* ---------- Товары ---------- */
  const P = [
    { id:'miami', mood:'neon', throw:5, price:56, v:'#b03a6c', label:'#fbeef3', tint:'#ef6fa3', neon:true,
      name:{ru:'Miami Neon',az:'Miami Neon',en:'Miami Neon',tr:'Miami Neon'},
      notes:{ru:['розовый грейпфрут','маракуйя','розовый перец'],az:['çəhrayı qreypfrut','marakuya','çəhrayı istiot'],en:['pink grapefruit','passion fruit','pink pepper'],tr:['pembe greyfurt','çarkıfelek','pembe biber']},
      desc:{ru:'Тёплая ночь у океана, неоновые вывески и синтвейв в колонках. Сочный, яркий и громкий аромат для вечеринки дома.',az:'Okean sahilində isti gecə, neon lövhələr və dinamiklərdə synthwave. Ev məclisi üçün şirəli, parlaq və güclü ətir.',en:'A warm night by the ocean, neon signs and synthwave on the speakers. A juicy, bright, loud scent for a party at home.',tr:'Okyanus kıyısında sıcak bir gece, neon tabelalar ve hoparlörde synthwave. Evde parti için sulu, parlak ve güçlü bir koku.'} },
    { id:'matcha', mood:'energy', throw:3, price:49, v:'#2e5e4b', label:'#eef7f2', tint:'#6fcfa8', neon:true,
      name:{ru:'Matcha Flow',az:'Matcha Flow',en:'Matcha Flow',tr:'Matcha Flow'},
      notes:{ru:['чай матча','лист лайма','кедр'],az:['matça çayı','laym yarpağı','sidr'],en:['matcha','lime leaf','cedar'],tr:['matcha çayı','misket yaprağı','sedir']},
      desc:{ru:'Зелёный, свежий и собранный. Помогает войти в рабочий поток и не отвлекаться.',az:'Yaşıl, təzə və toplu. İş axınına girməyə və diqqəti dağıtmamağa kömək edir.',en:'Green, fresh and focused. Helps you get into a work flow and stay there.',tr:'Yeşil, taze ve odaklı. İş akışına girmenize ve orada kalmanıza yardım eder.'} },
    { id:'sunset', mood:'neon', throw:4, price:55, v:'#f1d4de', label:'#2a1f33', labelText:'#fff0f6', tint:'#e3a3bb', neon:true,
      name:{ru:'Sunset Drive',az:'Sunset Drive',en:'Sunset Drive',tr:'Sunset Drive'},
      notes:{ru:['ежевика','морская соль','белый мускус'],az:['böyürtkən','dəniz duzu','ağ müşk'],en:['blackberry','sea salt','white musk'],tr:['böğürtlen','deniz tuzu','beyaz misk']},
      desc:{ru:'Поездка вдоль моря на закате с открытыми окнами. Ягоды, соль и мягкий мускус.',az:'Gün batımında pəncərələri açıq dəniz kənarı ilə gəzinti. Giləmeyvə, duz və yumşaq müşk.',en:'A drive along the sea at sunset with the windows down. Berries, salt and soft musk.',tr:'Gün batımında camlar açık sahil yolunda bir sürüş. Böğürtlen, tuz ve yumuşak misk.'} },
    { id:'pomegranate', throw:4, mood:'evening', price:56, v:'#5a2633', label:'#efd9c4', tint:'#b5404f',
      name:{ru:'Гранатовый сад',az:'Nar bağı',en:'Pomegranate garden',tr:'Nar bahçesi'},
      notes:{ru:['гранат','роза','уд'],az:['nar','qızılgül','ud'],en:['pomegranate','rose','oud'],tr:['nar','gül','ud']},
      desc:{ru:'Спелый гранат, бархатная роза и тёплое дерево уда. Для долгих разговоров после ужина.',az:'Yetişmiş nar, məxməri qızılgül və isti ud ağacı. Şam yeməyindən sonrakı uzun söhbətlər üçün.',en:'Ripe pomegranate, velvet rose and warm oud. For long talks after dinner.',tr:'Olgun nar, kadifemsi gül ve sıcak ud ağacı. Akşam yemeğinden sonraki uzun sohbetler için.'} },
    { id:'morning', throw:3, mood:'calm', price:48, v:'#c9cdc4', label:'#2f3a35', labelText:'#efe6d6', tint:'#9aa79f',
      name:{ru:'Тихое утро',az:'Sakit səhər',en:'Quiet morning',tr:'Sessiz sabah'},
      notes:{ru:['бергамот','белый чай','кедр'],az:['berqamot','ağ çay','sidr'],en:['bergamot','white tea','cedar'],tr:['bergamot','beyaz çay','sedir']},
      desc:{ru:'Чистый и светлый аромат, который не отвлекает. Хорош для работы из дома и чтения.',az:'İşdən yayındırmayan təmiz və yüngül ətir. Evdən iş və mütaliə üçün yaxşıdır.',en:'A clean, light scent that stays in the background. Good for working from home and reading.',tr:'Dikkat dağıtmayan temiz ve hafif bir koku. Evden çalışmak ve kitap okumak için ideal.'} },
    { id:'caspian', throw:4, mood:'energy', price:49, v:'#2f5966', label:'#e7efe9', tint:'#4f8a95',
      name:{ru:'Каспийский бриз',az:'Xəzər mehi',en:'Caspian breeze',tr:'Hazar esintisi'},
      notes:{ru:['морская соль','лайм','мята'],az:['dəniz duzu','laym','nanə'],en:['sea salt','lime','mint'],tr:['deniz tuzu','misket limonu','nane']},
      desc:{ru:'Свежий ветер с набережной: соль, цитрус и прохладная мята. Бодрит лучше кофе.',az:'Bulvardan təzə külək: duz, sitrus və sərin nanə. Qəhvədən yaxşı gümrahlaşdırır.',en:'A fresh wind off the boulevard: salt, citrus and cool mint. Wakes you up better than coffee.',tr:'Sahilden esen taze rüzgâr: tuz, narenciye ve serin nane. Kahveden iyi uyandırır.'} },
    { id:'saffron', throw:5, mood:'cozy', price:55, v:'#b9772a', label:'#fbf1dc', tint:'#e6a23c',
      name:{ru:'Шафран и мёд',az:'Zəfəran və bal',en:'Saffron & honey',tr:'Safran ve bal'},
      notes:{ru:['шафран','мёд','амбра'],az:['zəfəran','bal','ənbər'],en:['saffron','honey','amber'],tr:['safran','bal','amber']},
      desc:{ru:'Тёплый, как бабушкина кухня в праздник. Пряный шафран, густой мёд и мягкая амбра.',az:'Bayramda nənənin mətbəxi kimi isti. Ədviyyatlı zəfəran, qatı bal və yumşaq ənbər.',en:'Warm as a holiday kitchen. Spicy saffron, thick honey and soft amber.',tr:'Bayram mutfağı kadar sıcak. Baharatlı safran, koyu bal ve yumuşak amber.'} },
    { id:'library', throw:4, mood:'evening', price:54, v:'#2a2438', label:'#d8c6a5', tint:'#7a6a9a',
      name:{ru:'Полночная библиотека',az:'Gecə kitabxanası',en:'Midnight library',tr:'Gece kütüphanesi'},
      notes:{ru:['кожа','табак','ваниль'],az:['dəri','tütün','vanil'],en:['leather','tobacco','vanilla'],tr:['deri','tütün','vanilya']},
      desc:{ru:'Старые переплёты, табачный лист и капля ванили. Для вечера с книгой и пледом.',az:'Köhnə cildlər, tütün yarpağı və bir damla vanil. Kitab və pledlə axşam üçün.',en:'Old bindings, tobacco leaf and a drop of vanilla. For an evening with a book and a blanket.',tr:'Eski kitap ciltleri, tütün yaprağı ve bir damla vanilya. Kitap ve battaniyeyle geçen bir akşam için.'} },
    { id:'teahouse', throw:3, mood:'calm', price:52, v:'#6b4a36', label:'#f2e6d2', tint:'#a8775a',
      name:{ru:'Чайхана',az:'Çayxana',en:'Teahouse',tr:'Çayhane'},
      notes:{ru:['чёрный чай','инжир','ветивер'],az:['qara çay','əncir','vetiver'],en:['black tea','fig','vetiver'],tr:['siyah çay','incir','vetiver']},
      desc:{ru:'Армуду, свежий инжир и травы. Замедляет день и помогает выдохнуть.',az:'Armudu stəkan, təzə əncir və otlar. Günü yavaşladır və nəfəs almağa kömək edir.',en:'A tulip glass of tea, fresh figs and herbs. Slows the day down and helps you exhale.',tr:'İnce belli bardakta çay, taze incir ve otlar. Günü yavaşlatır, nefes almanızı sağlar.'} },
  ];
  const SPEC = { burn:45, grams:220 };
  const MOODS = ['all','neon','calm','energy','evening','cozy'];
  const MOOD_COLOR = { neon:'#ef6fa3', calm:'#6fcfa8', energy:'#74c1d4', evening:'#a99bd6', cozy:'#e3b46a' };
  const throwHTML = p => `<span class="throw" style="--mc:${MOOD_COLOR[p.mood]}" aria-label="${t('throw')}: ${p.throw}/5">${[1,2,3,4,5].map(i=>`<i class="${i<=p.throw?'on':''}"></i>`).join('')}</span>`;

  /* ---------- Состояние ---------- */
  let lang = localStorage.getItem('aura_lang') || 'ru';
  let mood = 'all';
  let cart = JSON.parse(localStorage.getItem('aura_cart') || '{}');
  const $ = s => document.querySelector(s);
  const t = k => T[lang][k] ?? T.ru[k] ?? k;
  const money = n => `${n} ₼`;
  const byId = id => P.find(p => p.id === id);

  /* ---------- Язык ---------- */
  function applyLang(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.title = t('meta_title');
    $('#metaDesc').setAttribute('content', t('meta_desc'));
    document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    updateLightLabel();
    renderHero(); renderFilters(); renderGrid(); renderCart();
  }
  document.querySelectorAll('.langs button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; localStorage.setItem('aura_lang', lang); applyLang();
  }));

  /* ---------- Hero: выбор свечи и пламя ---------- */
  const lightBtn = $('#lightBtn'), heroCandle = $('#heroCandle');
  let heroId = P[0].id;
  function toggleLight(){ document.body.classList.toggle('lit'); updateLightLabel(); }
  function updateLightLabel(){
    const lit = document.body.classList.contains('lit');
    lightBtn.textContent = lit ? t('hero_out') : t('hero_light');
    heroCandle.setAttribute('aria-label', lit ? t('hero_out') : t('hero_light'));
    heroCandle.setAttribute('aria-pressed', lit);
  }
  lightBtn.addEventListener('click', toggleLight);
  heroCandle.addEventListener('click', toggleLight);

  function renderHero(){
    const p = byId(heroId);
    heroCandle.style.cssText = `--v:${p.v};--label:${p.label};--tint:${p.tint}`;
    heroCandle.classList.toggle('candle--neon', !!p.neon);
    heroCandle.innerHTML = candleInner(p);
    document.documentElement.style.setProperty('--hero-tint', p.tint);
    $('#picker').innerHTML = P.map(x => `
      <button class="picker__item" role="radio" aria-checked="${x.id===heroId}" tabindex="${x.id===heroId?0:-1}" data-pick="${x.id}" style="--v:${x.v};--label:${x.label}" title="${x.name[lang]}">
        <span class="picker__jar"></span><span class="sr">${x.name[lang]}</span>
      </button>`).join('');
    $('#pick').innerHTML = `
      <div class="pick__text">
        <span class="pick__mood" style="--mc:${MOOD_COLOR[p.mood]}">${t(p.mood)}</span>
        <h2 class="pick__name">${p.name[lang]}</h2>
        <p class="pick__notes">${p.notes[lang].join(', ')}</p>
      </div>
      <div class="pick__buy">
        <span class="pick__price">${money(p.price)}</span>
        <button class="btn btn--honey" data-add="${p.id}">${t('add')}</button>
      </div>`;
    updateLightLabel();
  }
  function pick(id){ heroId = id; renderHero(); $(`[data-pick="${id}"]`).focus(); }
  $('#picker').addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) pick(b.dataset.pick); });
  $('#picker').addEventListener('keydown', e => {
    if (!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const i = P.findIndex(x => x.id === heroId), d = (e.key==='ArrowRight'||e.key==='ArrowDown') ? 1 : -1;
    pick(P[(i + d + P.length) % P.length].id);
  });
  $('#pick').addEventListener('click', e => { const a = e.target.closest('[data-add]'); if (a) addToCart(a.dataset.add, 1); });

  /* ---------- Рисунок свечи ---------- */
  const candleInner = p => `
      <span class="candle__halo"></span>
      <span class="candle__flame"><span></span></span>
      <span class="candle__wick"></span>
      <span class="candle__jar"><span class="candle__wax"></span>
        <span class="candle__label" ${p.labelText ? `style="color:${p.labelText}"` : ''}><em>Aura</em><small>${p.name[lang]}</small></span>
      </span>
      <span class="candle__shadow"></span>`;
  const candleHTML = (p, extra='') => `
    <span class="candle ${extra} ${p.neon?'candle--neon':''}" style="--v:${p.v};--label:${p.label};--tint:${p.tint}" aria-hidden="true">${candleInner(p)}</span>`;

  /* ---------- Каталог ---------- */
  function renderFilters(){
    $('#filters').innerHTML = MOODS.map(m =>
      `<button data-mood="${m}" aria-pressed="${m===mood}" style="--mc:${MOOD_COLOR[m]||'#efe6d6'}">${t(m)}</button>`).join('');
    $('#filters').querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      mood = b.dataset.mood; renderFilters(); renderGrid();
    }));
  }
  function renderGrid(){
    const list = P.filter(p => mood === 'all' || p.mood === mood);
    $('#grid').innerHTML = list.map(p => `
      <article class="card">
        <button class="card__stage" style="--tint:${p.tint}" data-open="${p.id}" aria-label="${t('more')}: ${p.name[lang]}">
          <span class="card__mood" style="--mc:${MOOD_COLOR[p.mood]}">${t(p.mood)}</span>
          ${candleHTML(p)}
        </button>
        <div class="card__body">
          <div class="card__top">
            <h3 class="card__name">${p.name[lang]}</h3>
            <span class="card__price">${money(p.price)}</span>
          </div>
          <p class="card__notes">${p.notes[lang].join(', ')}</p>
          <div class="card__throw"><span>${t('throw')}</span>${throwHTML(p)}</div>
          <div class="card__foot">
            <button class="btn btn--honey" data-add="${p.id}">${t('add')}</button>
            <button class="btn btn--ghost" data-open="${p.id}">${t('more')}</button>
          </div>
        </div>
      </article>`).join('');
  }
  $('#grid').addEventListener('click', e => {
    const add = e.target.closest('[data-add]'); if (add) return addToCart(add.dataset.add, 1);
    const open = e.target.closest('[data-open]'); if (open) openModal(open.dataset.open);
  });

  /* ---------- Карточка товара ---------- */
  const modal = $('#modal');
  let modalQty = 1;
  function openModal(id){
    const p = byId(id); modalQty = 1;
    const [top, heart, base] = p.notes[lang];
    $('#modalBody').innerHTML = `
      <div class="modal__stage" style="--tint:${p.tint}">${candleHTML(p, 'candle--hero is-lit')}</div>
      <div class="modal__info">
        <h2 id="modalTitle">${p.name[lang]}</h2>
        <div class="modal__price">${money(p.price)}</div>
        <p>${p.desc[lang]}</p>
        <dl class="notes">
          <div><dt>${t('top')}</dt><dd>${top}</dd></div>
          <div><dt>${t('heart')}</dt><dd>${heart}</dd></div>
          <div><dt>${t('base')}</dt><dd>${base}</dd></div>
        </dl>
        <div class="specs">
          <div>${t('burn')}<strong>~${SPEC.burn} ${t('hours')}</strong></div>
          <div>${t('size')}<strong>${SPEC.grams} ${t('grams')}</strong></div>
          <div>${t('throw')}<strong>${throwHTML(p)}</strong></div>
        </div>
        <div class="modal__buy">
          <div class="qty"><button data-q="-1" aria-label="${t('minus')}">−</button><span id="mq">1</span><button data-q="1" aria-label="${t('plus')}">+</button></div>
          <button class="btn btn--honey" id="modalAdd">${t('add')}</button>
        </div>
      </div>`;
    modal.setAttribute('aria-labelledby','modalTitle');
    modal.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
      modalQty = Math.max(1, modalQty + +b.dataset.q); $('#mq').textContent = modalQty;
    }));
    $('#modalAdd').addEventListener('click', () => { addToCart(id, modalQty); modal.close(); });
    modal.showModal();
  }
  $('#modalClose').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  /* ---------- Корзина ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  let lastFocus = null;
  function save(){ localStorage.setItem('aura_cart', JSON.stringify(cart)); }
  function count(){ return Object.values(cart).reduce((a,b)=>a+b,0); }
  function subtotal(){ return Object.entries(cart).reduce((s,[id,q]) => s + byId(id).price*q, 0); }
  function addToCart(id, q){
    cart[id] = (cart[id]||0) + q; save(); renderCart();
    toast(`${t('added')}: ${byId(id).name[lang]}`);
    const b = $('#cartOpen'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  }
  function setQty(id, q){ if (q <= 0) delete cart[id]; else cart[id] = q; save(); renderCart(); }

  function renderCart(){
    const n = count(), sub = subtotal();
    const c = $('#cartCount'); c.textContent = n; c.dataset.empty = n === 0;
    const left = Math.max(0, FREE_SHIP - sub);
    $('#ship').innerHTML = n === 0 ? '' :
      `${left > 0 ? t('ship_left').replace('{x}', money(left)) : t('ship_free')}
       <div class="ship__bar"><i style="width:${Math.min(100, sub/FREE_SHIP*100)}%"></i></div>`;
    $('#ship').hidden = n === 0;
    $('#cartItems').innerHTML = n === 0
      ? `<div class="empty"><p>${t('cart_empty')}</p><a href="#shop" class="btn btn--ghost" data-close>${t('cart_browse')}</a></div>`
      : Object.entries(cart).map(([id,q]) => { const p = byId(id); return `
        <div class="line">
          <span class="line__swatch" style="--v:${p.v};--label:${p.label}"></span>
          <div>
            <div class="line__name">${p.name[lang]}</div>
            <div class="line__meta">
              <div class="qty"><button data-dec="${id}" aria-label="${t('minus')}">−</button><span>${q}</span><button data-inc="${id}" aria-label="${t('plus')}">+</button></div>
              <button class="line__remove" data-rm="${id}">${t('remove')}</button>
            </div>
          </div>
          <strong>${money(p.price*q)}</strong>
        </div>`; }).join('');
    const ship = n && left > 0 ? SHIP_COST : 0;
    $('#cartTotal').textContent = money(sub + ship);
    $('#checkout').disabled = n === 0;
    $('#checkout').style.opacity = n === 0 ? .5 : 1;
  }
  $('#cartItems').addEventListener('click', e => {
    const d = e.target.closest('[data-dec]'), i = e.target.closest('[data-inc]'), r = e.target.closest('[data-rm]');
    if (d) setQty(d.dataset.dec, cart[d.dataset.dec]-1);
    if (i) setQty(i.dataset.inc, cart[i.dataset.inc]+1);
    if (r) setQty(r.dataset.rm, 0);
    if (e.target.closest('[data-close]')) closeCart();
  });
  function openCart(){ lastFocus = document.activeElement; scrim.hidden = false; drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false'); $('#cartClose').focus(); }
  function closeCart(){ scrim.hidden = true; drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); lastFocus?.focus(); }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) closeCart(); });

  $('#checkout').addEventListener('click', () => {
    if (!count()) return;
    const sub = subtotal(), ship = sub >= FREE_SHIP ? 0 : SHIP_COST;
    const lines = Object.entries(cart).map(([id,q]) => `• ${byId(id).name[lang]} × ${q} = ${money(byId(id).price*q)}`);
    const text = [t('order_hi'), ...lines, `${t('order_ship')}: ${money(ship)}`, `${t('order_total')}: ${money(sub+ship)}`].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  /* ---------- Форма связи ---------- */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const text = `${t('msg_hi')} ${f.get('name')}. ${t('msg_phone')}: ${f.get('phone')}.\n${f.get('msg')||''}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  /* ---------- Уведомление ---------- */
  let tt;
  function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>el.classList.remove('show'), 2200); }

  applyLang();
})();
