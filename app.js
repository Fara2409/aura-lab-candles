/* Linascent — языки, каталог, «на заказ», галерея, видео, заказ в WhatsApp */
(() => {
  const WHATSAPP = '994517450079'; // основной номер для заказов

  /* ---------- Тексты ---------- */
  const T = {
    ru: {
      meta_title:'Linascent — свечи ручной работы и подарки', meta_desc:'Свечи ручной работы и подарочные боксы в Баку: букеты тюльпанов, новогодние боксы, свадебные свечи-комплименты. Заказ в WhatsApp.',
      aria_nav:'Главное меню', aria_lang:'Язык', close:'Закрыть', minus:'Меньше', plus:'Больше', occ_label:'Поводы',
      skip:'К каталогу', nav_shop:'Каталог', nav_custom:'На заказ', nav_gallery:'Наши работы', nav_faq:'Вопросы', nav_contact:'Контакты',
      hero_eyebrow:'Свечи ручной работы · Баку',
      hero_title:'Свечи-подарки, которые хочется хранить',
      hero_lead:'Букеты из воска, новогодние боксы и свадебные свечи-комплименты. Каждую свечу делаем вручную и упаковываем так, что её можно дарить сразу.',
      hero_cta:'Смотреть каталог', hero_wa:'Написать в WhatsApp',
      f1_t:'Вручную', f1_d:'каждая свеча', f2_t:'В подарок', f2_d:'коробка и бант', f3_t:'Под вас', f3_d:'цвет и надпись',
      video_label:'Видео Linascent', video_caption:'Так мы собираем ваши подарки', sound_on:'Включить звук', sound_off:'Выключить звук', pause:'Пауза', play:'Смотреть видео',
      occ1:'Новый год', occ2:'Свадьба и помолвка', occ3:'День рождения', occ4:'8 Марта', occ5:'Подарки коллегам',
      shop_eyebrow:'Каталог', shop_title:'Готовые подарки', shop_lead:'Добавьте понравившееся в заказ, и мы пришлём цену, фото вариантов и сроки в WhatsApp.',
      custom_eyebrow:'На заказ', custom_title:'Сделаем свечу по вашей идее', custom_lead:'Выберите, что вам нравится, и напишите нам. Подберём цвет, аромат, упаковку и надпись под ваш повод.', custom_cta:'Обсудить идею в WhatsApp',
      custom_note:'Фото — примеры с Pexels, чтобы показать идею. Сделаем похожее в ваших цветах, а фото наших работ пришлём в WhatsApp.', example:'пример', photo_credit:'Фото', custom_card_t:'Ваша идея', custom_card_d:'Тюльпаны, пионы, розы, свечи-баблы и не только. Сделаем в ваших цветах.', custom_card_btn:'Выбрать идею',
      ask:'Спросить', want:'Хочу',
      gal_eyebrow:'Мастерская', gal_title:'Наши работы', gal_lead:'Кадры из нашей мастерской: так выглядят подарки, которые получают наши клиенты.', photo:'Фото',
      how_eyebrow:'Просто и быстро', how_title:'Как заказать', how_lead:'Без регистрации и онлайн-оплаты. Всё обсуждаем лично в WhatsApp.',
      s1_t:'Выберите подарок', s1_d:'Добавьте товары в заказ или выберите идею в разделе «На заказ».',
      s2_t:'Напишите нам', s2_d:'Кнопка отправит список в WhatsApp. Мы ответим с ценой, вариантами цветов и сроком.',
      s3_t:'Получите в упаковке', s3_d:'Подарок приезжает готовым: в коробке, с бантом и, если нужно, с открыткой.',
      faq_title:'Частые вопросы',
      q1:'Сколько стоит свеча?', a1:'Цена зависит от размера, количества и упаковки. Добавьте товары в заказ или напишите нам, и мы сразу назовём цену.',
      q2:'Можно выбрать свой цвет?', a2:'Да. Тюльпаны, органзу, ленты и коробку подбираем под ваш повод и любимые цвета.',
      q3:'Делаете свечи для свадьбы большим количеством?', a3:'Да, делаем свечи-комплименты партиями, с бирками с именами и датой. Напишите заранее: количество и сроки обсудим.',
      q4:'Как доставляете?', a4:'Доставляем по Баку. Способ, стоимость и время согласуем при заказе в WhatsApp.',
      q5:'Как безопасно жечь свечу?', a5:'Ставьте свечу на ровную негорючую подставку, не оставляйте без присмотра и держите подальше от штор, детей и животных. Декоративные свечи-цветы многие оставляют как украшение.',
      contact_title:'Напишите нам', contact_lead:'Поможем выбрать подарок, соберём набор под ваш повод или ответим на любой вопрос.',
      f_name:'Ваше имя', f_phone:'Телефон или WhatsApp', f_msg:'Сообщение', f_send:'Отправить в WhatsApp',
      foot_note:'Сделано вручную в Баку', social_t:'Мы в соцсетях',
      cart_title:'Ваш заказ', cart_checkout:'Отправить заказ в WhatsApp', cart_note:'Мы ответим с ценой и сроками доставки.', cart_comment:'Пожелания (цвет, надпись, дата)',
      cart_empty:'Пока ничего не выбрано.', cart_browse:'Перейти в каталог', remove:'Убрать',
      add:'В заказ', added:'Добавлено в заказ', more:'Подробнее', price_ask:'Цена по запросу', includes:'Что внутри', wa_ask:'Узнать цену в WhatsApp',
      order_hi:'Здравствуйте! Хочу заказать:', order_note:'Пожелания', ask_hi:'Здравствуйте! Хочу узнать цену:', idea_hi:'Здравствуйте! Хочу заказать на заказ:', hi:'Здравствуйте! У меня вопрос по свечам Linascent.',
      msg_hi:'Здравствуйте! Меня зовут', msg_phone:'Мой номер', pcs:'шт.',
      b_hit:'Хит', b_ny:'Новый год', b_wed:'Свадьба',
    },
    az: {
      meta_title:'Linascent — əl işi şamlar və hədiyyələr', meta_desc:'Bakıda əl işi şamlar və hədiyyə qutuları: lalə buketləri, Yeni il qutuları, toy üçün hədiyyə şamları. WhatsApp ilə sifariş.',
      aria_nav:'Əsas menyu', aria_lang:'Dil', close:'Bağla', minus:'Azalt', plus:'Artır', occ_label:'Münasibətlər',
      skip:'Kataloqa keç', nav_shop:'Kataloq', nav_custom:'Sifarişlə', nav_gallery:'İşlərimiz', nav_faq:'Suallar', nav_contact:'Əlaqə',
      hero_eyebrow:'Əl işi şamlar · Bakı',
      hero_title:'Saxlamaq istəyəcəyiniz hədiyyə şamlar',
      hero_lead:'Mumdan buketlər, Yeni il qutuları və toy üçün hədiyyə şamları. Hər şamı əl ilə hazırlayır və elə qablaşdırırıq ki, dərhal hədiyyə etmək olar.',
      hero_cta:'Kataloqa baxın', hero_wa:'WhatsApp-da yazın',
      f1_t:'Əl işi', f1_d:'hər bir şam', f2_t:'Hədiyyəlik', f2_d:'qutu və bant', f3_t:'Sizə görə', f3_d:'rəng və yazı',
      video_label:'Linascent videosu', video_caption:'Hədiyyələrinizi belə hazırlayırıq', sound_on:'Səsi aç', sound_off:'Səsi bağla', pause:'Pauza', play:'Videoya baxın',
      occ1:'Yeni il', occ2:'Toy və nişan', occ3:'Ad günü', occ4:'8 Mart', occ5:'Həmkarlara hədiyyə',
      shop_eyebrow:'Kataloq', shop_title:'Hazır hədiyyələr', shop_lead:'Bəyəndiklərinizi sifarişə əlavə edin, qiyməti, variantların şəkillərini və müddəti WhatsApp-da göndərək.',
      custom_eyebrow:'Sifarişlə', custom_title:'İdeyanıza görə şam hazırlayaq', custom_lead:'Xoşunuza gələni seçin və bizə yazın. Rəngi, ətri, qablaşdırmanı və yazını münasibətinizə uyğun seçərik.', custom_cta:'İdeyanı WhatsApp-da müzakirə edin',
      custom_note:'Fotolar ideyanı göstərmək üçün Pexels-dən nümunələrdir. Oxşarını sizin rənglərdə hazırlayarıq, işlərimizin fotolarını WhatsApp-da göndərərik.', example:'nümunə', photo_credit:'Foto', custom_card_t:'Sizin ideyanız', custom_card_d:'Lalələr, pionlar, qızılgüllər, bubble şamlar və daha çoxu. Sizin rənglərdə hazırlayarıq.', custom_card_btn:'İdeya seçin',
      ask:'Soruşun', want:'İstəyirəm',
      gal_eyebrow:'Emalatxana', gal_title:'İşlərimiz', gal_lead:'Emalatxanamızdan kadrlar: müştərilərimizin aldığı hədiyyələr belə görünür.', photo:'Şəkil',
      how_eyebrow:'Sadə və tez', how_title:'Necə sifariş etməli', how_lead:'Qeydiyyat və onlayn ödəniş yoxdur. Hər şeyi WhatsApp-da şəxsən danışırıq.',
      s1_t:'Hədiyyə seçin', s1_d:'Məhsulları sifarişə əlavə edin və ya «Sifarişlə» bölməsində ideya seçin.',
      s2_t:'Bizə yazın', s2_d:'Düymə siyahını WhatsApp-a göndərəcək. Qiymət, rəng variantları və müddətlə cavab verəcəyik.',
      s3_t:'Qablaşdırılmış alın', s3_d:'Hədiyyə hazır gəlir: qutuda, bantla və lazım olsa, açıqca ilə.',
      faq_title:'Tez-tez verilən suallar',
      q1:'Şam neçəyədir?', a1:'Qiymət ölçüdən, saydan və qablaşdırmadan asılıdır. Məhsulları sifarişə əlavə edin və ya bizə yazın, qiyməti dərhal deyək.',
      q2:'Öz rəngimi seçə bilərəm?', a2:'Bəli. Lalələri, orqanzanı, lentləri və qutunu münasibətinizə və sevdiyiniz rənglərə uyğun seçirik.',
      q3:'Toy üçün çoxlu şam hazırlayırsınız?', a3:'Bəli, adlar və tarix yazılmış etiketlərlə hədiyyə şamlarını partiya ilə hazırlayırıq. Əvvəlcədən yazın: say və müddəti razılaşdıraq.',
      q4:'Necə çatdırırsınız?', a4:'Bakı üzrə çatdırırıq. Üsulu, qiyməti və vaxtı WhatsApp-da sifariş zamanı razılaşdırırıq.',
      q5:'Şamı necə təhlükəsiz yandırmaq olar?', a5:'Şamı düz, yanmayan altlığa qoyun, nəzarətsiz qoymayın, pərdələrdən, uşaqlardan və heyvanlardan uzaq saxlayın. Çoxları dekorativ çiçək şamları bəzək kimi saxlayır.',
      contact_title:'Bizə yazın', contact_lead:'Hədiyyə seçməyə kömək edər, münasibətinizə uyğun dəst yığar və ya istənilən suala cavab verərik.',
      f_name:'Adınız', f_phone:'Telefon və ya WhatsApp', f_msg:'Mesaj', f_send:'WhatsApp-a göndərin',
      foot_note:'Bakıda əl ilə hazırlanıb', social_t:'Sosial şəbəkələrdə biz',
      cart_title:'Sifarişiniz', cart_checkout:'Sifarişi WhatsApp-a göndərin', cart_note:'Qiymət və çatdırılma müddəti ilə cavab verəcəyik.', cart_comment:'İstəklər (rəng, yazı, tarix)',
      cart_empty:'Hələ heç nə seçilməyib.', cart_browse:'Kataloqa keçin', remove:'Sil',
      add:'Sifarişə', added:'Sifarişə əlavə olundu', more:'Ətraflı', price_ask:'Qiymət sorğu ilə', includes:'İçində nə var', wa_ask:'Qiyməti WhatsApp-da öyrənin',
      order_hi:'Salam! Sifariş etmək istəyirəm:', order_note:'İstəklər', ask_hi:'Salam! Qiyməti öyrənmək istəyirəm:', idea_hi:'Salam! Sifarişlə istəyirəm:', hi:'Salam! Linascent şamları ilə bağlı sualım var.',
      msg_hi:'Salam! Mənim adım', msg_phone:'Nömrəm', pcs:'əd.',
      b_hit:'Hit', b_ny:'Yeni il', b_wed:'Toy',
    },
    en: {
      meta_title:'Linascent — handmade candles and gifts', meta_desc:'Handmade candles and gift boxes in Baku: tulip bouquets, New Year boxes, wedding favour candles. Order on WhatsApp.',
      aria_nav:'Main menu', aria_lang:'Language', close:'Close', minus:'Fewer', plus:'More', occ_label:'Occasions',
      skip:'Skip to shop', nav_shop:'Shop', nav_custom:'Custom', nav_gallery:'Our work', nav_faq:'FAQ', nav_contact:'Contact',
      hero_eyebrow:'Handmade candles · Baku',
      hero_title:'Candle gifts worth keeping',
      hero_lead:'Wax bouquets, New Year gift boxes and wedding favour candles. Every candle is made by hand and wrapped so it’s ready to give.',
      hero_cta:'Browse the shop', hero_wa:'Message us on WhatsApp',
      f1_t:'By hand', f1_d:'every candle', f2_t:'Gift-ready', f2_d:'box and bow', f3_t:'For you', f3_d:'colour and text',
      video_label:'Linascent video', video_caption:'How we put your gifts together', sound_on:'Turn sound on', sound_off:'Turn sound off', pause:'Pause', play:'Play video',
      occ1:'New Year', occ2:'Weddings & engagements', occ3:'Birthdays', occ4:'Women’s Day', occ5:'Gifts for colleagues',
      shop_eyebrow:'Shop', shop_title:'Ready-made gifts', shop_lead:'Add what you like to your order and we’ll send the price, photos of options and timing on WhatsApp.',
      custom_eyebrow:'Custom', custom_title:'A candle made to your idea', custom_lead:'Pick what you like and message us. We’ll match the colour, scent, wrapping and text to your occasion.', custom_cta:'Discuss your idea on WhatsApp',
      custom_note:'Photos are examples from Pexels to show the idea. We’ll make something similar in your colours and send photos of our own work on WhatsApp.', example:'example', photo_credit:'Photos', custom_card_t:'Your idea', custom_card_d:'Tulips, peonies, roses, bubble candles and more. Made in your colours.', custom_card_btn:'Pick an idea',
      ask:'Ask', want:'I want',
      gal_eyebrow:'Workshop', gal_title:'Our work', gal_lead:'Shots from our workshop: this is what our customers’ gifts look like.', photo:'Photo',
      how_eyebrow:'Quick and easy', how_title:'How to order', how_lead:'No sign-up, no online payment. We sort everything out with you on WhatsApp.',
      s1_t:'Pick a gift', s1_d:'Add items to your order or choose an idea in the Custom section.',
      s2_t:'Message us', s2_d:'The button sends your list to WhatsApp. We reply with the price, colour options and timing.',
      s3_t:'Receive it wrapped', s3_d:'Your gift arrives ready: boxed, with a bow and a card if you like.',
      faq_title:'Questions',
      q1:'How much does a candle cost?', a1:'It depends on the size, quantity and wrapping. Add items to your order or message us and we’ll tell you the price right away.',
      q2:'Can I choose my own colours?', a2:'Yes. We match the tulips, organza, ribbons and box to your occasion and favourite colours.',
      q3:'Do you make wedding candles in large quantities?', a3:'Yes, we make favour candles in batches, with name and date tags. Message us early so we can agree the quantity and timing.',
      q4:'How do you deliver?', a4:'We deliver across Baku. We agree the method, cost and time with you on WhatsApp.',
      q5:'How do I burn a candle safely?', a5:'Place it on a flat, heat-proof surface, never leave it unattended and keep it away from curtains, children and pets. Many people keep the flower candles as decor.',
      contact_title:'Write to us', contact_lead:'We’ll help you choose a gift, put together a set for your occasion or answer any question.',
      f_name:'Your name', f_phone:'Phone or WhatsApp', f_msg:'Message', f_send:'Send via WhatsApp',
      foot_note:'Handmade in Baku', social_t:'Follow us',
      cart_title:'Your order', cart_checkout:'Send order via WhatsApp', cart_note:'We’ll reply with the price and delivery time.', cart_comment:'Wishes (colour, text, date)',
      cart_empty:'Nothing chosen yet.', cart_browse:'Browse the shop', remove:'Remove',
      add:'Add to order', added:'Added to order', more:'Details', price_ask:'Price on request', includes:'What’s inside', wa_ask:'Ask the price on WhatsApp',
      order_hi:'Hello! I’d like to order:', order_note:'Wishes', ask_hi:'Hello! I’d like to know the price of:', idea_hi:'Hello! I’d like a custom order:', hi:'Hello! I have a question about Linascent candles.',
      msg_hi:'Hello! My name is', msg_phone:'My number', pcs:'pcs',
      b_hit:'Bestseller', b_ny:'New Year', b_wed:'Wedding',
    },
    tr: {
      meta_title:'Linascent — el yapımı mumlar ve hediyeler', meta_desc:'Bakü’de el yapımı mumlar ve hediye kutuları: lale buketleri, yılbaşı kutuları, düğün hediyelik mumları. WhatsApp’tan sipariş.',
      aria_nav:'Ana menü', aria_lang:'Dil', close:'Kapat', minus:'Azalt', plus:'Artır', occ_label:'Özel günler',
      skip:'Kataloğa geç', nav_shop:'Katalog', nav_custom:'Özel sipariş', nav_gallery:'Çalışmalarımız', nav_faq:'Sorular', nav_contact:'İletişim',
      hero_eyebrow:'El yapımı mumlar · Bakü',
      hero_title:'Saklamak isteyeceğiniz hediye mumlar',
      hero_lead:'Mumdan buketler, yılbaşı kutuları ve düğün hediyelik mumları. Her mumu elle yapıyor ve hemen hediye edilebilecek şekilde paketliyoruz.',
      hero_cta:'Kataloğa göz atın', hero_wa:'WhatsApp’tan yazın',
      f1_t:'El yapımı', f1_d:'her bir mum', f2_t:'Hediyelik', f2_d:'kutu ve fiyonk', f3_t:'Size özel', f3_d:'renk ve yazı',
      video_label:'Linascent videosu', video_caption:'Hediyelerinizi böyle hazırlıyoruz', sound_on:'Sesi aç', sound_off:'Sesi kapat', pause:'Duraklat', play:'Videoyu izleyin',
      occ1:'Yılbaşı', occ2:'Düğün ve nişan', occ3:'Doğum günü', occ4:'8 Mart', occ5:'İş arkadaşlarına hediye',
      shop_eyebrow:'Katalog', shop_title:'Hazır hediyeler', shop_lead:'Beğendiklerinizi siparişe ekleyin; fiyatı, seçeneklerin fotoğraflarını ve süreyi WhatsApp’tan gönderelim.',
      custom_eyebrow:'Özel sipariş', custom_title:'Fikrinize göre mum yapalım', custom_lead:'Beğendiğinizi seçin ve bize yazın. Rengi, kokuyu, paketi ve yazıyı özel gününüze göre seçeriz.', custom_cta:'Fikrinizi WhatsApp’ta konuşalım',
      custom_note:'Fotoğraflar fikri göstermek için Pexels’ten örneklerdir. Benzerini sizin renklerinizde yaparız, kendi çalışmalarımızın fotoğraflarını WhatsApp’tan göndeririz.', example:'örnek', photo_credit:'Fotoğraflar', custom_card_t:'Sizin fikriniz', custom_card_d:'Laleler, şakayıklar, güller, bubble mumlar ve daha fazlası. Sizin renklerinizde yaparız.', custom_card_btn:'Fikir seçin',
      ask:'Sorun', want:'İstiyorum',
      gal_eyebrow:'Atölye', gal_title:'Çalışmalarımız', gal_lead:'Atölyemizden kareler: müşterilerimizin aldığı hediyeler böyle görünüyor.', photo:'Fotoğraf',
      how_eyebrow:'Kolay ve hızlı', how_title:'Nasıl sipariş verilir', how_lead:'Üyelik ve online ödeme yok. Her şeyi WhatsApp’ta birlikte konuşuyoruz.',
      s1_t:'Hediyenizi seçin', s1_d:'Ürünleri siparişe ekleyin veya «Özel sipariş» bölümünden bir fikir seçin.',
      s2_t:'Bize yazın', s2_d:'Buton listeyi WhatsApp’a gönderir. Fiyat, renk seçenekleri ve süreyle yanıt veririz.',
      s3_t:'Paketli teslim alın', s3_d:'Hediyeniz hazır gelir: kutuda, fiyonklu ve isterseniz kartlı.',
      faq_title:'Sık sorulan sorular',
      q1:'Bir mum ne kadar?', a1:'Fiyat boyuta, adede ve pakete göre değişir. Ürünleri siparişe ekleyin veya bize yazın, fiyatı hemen söyleyelim.',
      q2:'Kendi rengimi seçebilir miyim?', a2:'Evet. Laleleri, organzayı, kurdeleleri ve kutuyu özel gününüze ve sevdiğiniz renklere göre seçiyoruz.',
      q3:'Düğün için çok sayıda mum yapıyor musunuz?', a3:'Evet, isim ve tarih etiketli hediyelik mumları toplu hazırlıyoruz. Erken yazın, adet ve süreyi birlikte belirleyelim.',
      q4:'Nasıl teslim ediyorsunuz?', a4:'Bakü içinde teslim ediyoruz. Yöntemi, ücreti ve saati WhatsApp’ta sipariş sırasında belirliyoruz.',
      q5:'Mum güvenle nasıl yakılır?', a5:'Mumu düz ve yanmaz bir zemine koyun, gözetimsiz bırakmayın, perdelerden, çocuklardan ve evcil hayvanlardan uzak tutun. Çiçek mumları birçok kişi süs olarak saklıyor.',
      contact_title:'Bize yazın', contact_lead:'Hediye seçmenize yardım eder, özel gününüze göre set hazırlar veya her sorunuzu yanıtlarız.',
      f_name:'Adınız', f_phone:'Telefon veya WhatsApp', f_msg:'Mesaj', f_send:'WhatsApp’a gönderin',
      foot_note:'Bakü’de el yapımı', social_t:'Sosyal medyada biz',
      cart_title:'Siparişiniz', cart_checkout:'Siparişi WhatsApp’a gönderin', cart_note:'Fiyat ve teslimat süresiyle yanıt vereceğiz.', cart_comment:'İstekler (renk, yazı, tarih)',
      cart_empty:'Henüz bir şey seçilmedi.', cart_browse:'Kataloğa geçin', remove:'Kaldır',
      add:'Siparişe ekle', added:'Siparişe eklendi', more:'Detaylar', price_ask:'Fiyat için sorun', includes:'İçinde neler var', wa_ask:'Fiyatı WhatsApp’tan sorun',
      order_hi:'Merhaba! Sipariş vermek istiyorum:', order_note:'İstekler', ask_hi:'Merhaba! Fiyatını öğrenmek istiyorum:', idea_hi:'Merhaba! Özel sipariş istiyorum:', hi:'Merhaba! Linascent mumları hakkında bir sorum var.',
      msg_hi:'Merhaba! Benim adım', msg_phone:'Numaram', pcs:'adet',
      b_hit:'Çok satan', b_ny:'Yılbaşı', b_wed:'Düğün',
    }
  };

  /* ---------- Товары (фото — кадры из видео мастерской) ---------- */
  const P = [
    { id:'tulips', badge:'b_hit', imgs:['tulip-box','tulip-close','tulip-box2','swirl'],
      name:{ru:'Тюльпаны в органзе',az:'Orqanzada lalələr',en:'Tulips in organza',tr:'Organzada laleler'},
      desc:{ru:'Букет белых тюльпанов из воска в синей органзе, в подарочной коробке с бантом. Цвет органзы и тюльпанов подберём под ваш повод.',
            az:'Göy orqanzada ağ mum lalə buketi, bantlı hədiyyə qutusunda. Orqanza və lalələrin rəngini münasibətinizə uyğun seçərik.',
            en:'A bouquet of white wax tulips wrapped in blue organza, in a gift box with a bow. We’ll match the organza and tulip colours to your occasion.',
            tr:'Mavi organzaya sarılı beyaz mum lale buketi, fiyonklu hediye kutusunda. Organza ve lale rengini özel gününüze göre seçeriz.'},
      inc:{ru:['свеча-букет тюльпанов','органза','подарочная коробка с бантом'],az:['lalə buketi şam','orqanza','bantlı hədiyyə qutusu'],en:['tulip bouquet candle','organza wrap','gift box with a bow'],tr:['lale buketi mum','organza','fiyonklu hediye kutusu']} },
    { id:'newyear', badge:'b_ny', imgs:['xmas-open','xmas-closed','xmas-pack','xmas-table'],
      name:{ru:'Новогодний бокс',az:'Yeni il qutusu',en:'New Year gift box',tr:'Yılbaşı kutusu'},
      desc:{ru:'Красная коробка с окошком и атласным бантом: свечи-баблы с красной лентой и декоративный фонарик. Готовый подарок, который не нужно упаковывать.',
            az:'Pəncərəli və atlaz bantlı qırmızı qutu: qırmızı lentli bubble şamlar və dekorativ fənər. Qablaşdırmağa ehtiyac olmayan hazır hədiyyə.',
            en:'A red window box with a satin bow: bubble candles tied with red ribbon and a decorative lantern. A ready-made gift, no wrapping needed.',
            tr:'Pencereli, saten fiyonklu kırmızı kutu: kırmızı kurdeleli bubble mumlar ve dekoratif fener. Paketlemeye gerek olmayan hazır bir hediye.'},
      inc:{ru:['свечи-баблы с лентой','декоративный фонарик','коробка с окошком и бантом'],az:['lentli bubble şamlar','dekorativ fənər','pəncərəli bantlı qutu'],en:['bubble candles with ribbon','decorative lantern','window box with a bow'],tr:['kurdeleli bubble mumlar','dekoratif fener','pencereli fiyonklu kutu']} },
    { id:'wedding', badge:'b_wed', imgs:['favor-hand','favor-rows'],
      name:{ru:'Свечи-комплименты для свадьбы',az:'Toy üçün hədiyyə şamları',en:'Wedding favour candles',tr:'Düğün hediyelik mumları'},
      desc:{ru:'Маленькие белые свечи-цветы в фатине с атласным бантом и именной биркой. Делаем партиями для свадеб, помолвок и праздников. Количество и надпись обсудим.',
            az:'Fatin və atlaz bantlı, adlı etiketli kiçik ağ çiçək şamlar. Toy, nişan və bayramlar üçün partiya ilə hazırlayırıq. Sayı və yazını razılaşdırarıq.',
            en:'Small white flower candles in tulle with a satin bow and a name tag. Made in batches for weddings, engagements and parties. We’ll agree the quantity and wording with you.',
            tr:'Tül ve saten fiyonklu, isimli etiketli küçük beyaz çiçek mumlar. Düğün, nişan ve kutlamalar için toplu hazırlıyoruz. Adet ve yazıyı birlikte belirleriz.'},
      inc:{ru:['свеча-цветок','фатин и атласный бант','бирка с именами и датой'],az:['çiçək şam','fatin və atlaz bant','adlar və tarix yazılmış etiket'],en:['flower candle','tulle and satin bow','tag with names and date'],tr:['çiçek mum','tül ve saten fiyonk','isim ve tarihli etiket']} },
  ];

  /* ---------- Идеи «на заказ» (иконки рисуем сами) ---------- */
  const ICON = {
    tulip:'<path d="M12 21v-8M12 17c-2-2-4-2.5-6-2 1 2 3 3 6 2zm0-1c2-1.6 4-2 5.5-1.5-1 1.8-3 2.6-5.5 1.5z"/><path d="M8 4l2 2.5L12 3l2 3.5L16 4v4.5a4 4 0 0 1-8 0z"/>',
    peony:'<circle cx="12" cy="11" r="2.2"/><path d="M12 5.5c2.3 0 3.2 1.5 3.2 2.8 1.8-.3 3.3.9 3.3 2.7 0 2.4-2.4 3.4-3.6 3.1.2 1.7-1.2 3.2-2.9 3.2s-3.1-1.5-2.9-3.2C7.9 14.4 5.5 13.4 5.5 11c0-1.8 1.5-3 3.3-2.7 0-1.3.9-2.8 3.2-2.8z"/><path d="M12 17.3V21"/>',
    rose:'<path d="M12 6c3.5 0 6 2.3 6 5.4S15.5 17 12 17s-6-2.5-6-5.6S8.5 6 12 6z"/><path d="M12 9.2c1.6 0 2.6.9 2.6 2.1 0 1.4-1.2 2.3-2.6 2.3-1.1 0-2-.7-2-1.7 0-.9.7-1.4 1.5-1.4"/><path d="M12 17v4M12 19c1.5-1 3-1.2 4-.8"/>',
    bubble:'<circle cx="8.5" cy="8.5" r="3"/><circle cx="15.5" cy="8.5" r="3"/><circle cx="8.5" cy="15.5" r="3"/><circle cx="15.5" cy="15.5" r="3"/>',
    pearl:'<path d="M6 9h12v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z"/><circle cx="9" cy="13" r="1"/><circle cx="12" cy="12.5" r="1"/><circle cx="15" cy="13" r="1"/><circle cx="10.5" cy="15.5" r="1"/><circle cx="13.5" cy="15.5" r="1"/><path d="M12 9V6.5M12 3c1 1.3 1.5 2 1.5 2.7a1.5 1.5 0 0 1-3 0c0-.7.5-1.4 1.5-2.7z"/>',
    glass:'<path d="M7 8h10l-1 12H8z"/><path d="M7.4 12h9.2"/><path d="M12 8V5.6M12 2.5c1 1.3 1.5 2 1.5 2.6a1.5 1.5 0 0 1-3 0c0-.6.5-1.3 1.5-2.6z"/>',
    box:'<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13"/><path d="M12 7c-1.5-3-5-3.5-5-1.5S10 7 12 7zm0 0c1.5-3 5-3.5 5-1.5S14 7 12 7z"/>',
    rings:'<circle cx="9.5" cy="14" r="5"/><circle cx="14.5" cy="14" r="5"/><path d="M12.6 5.5L14 4l1.4 1.5L14 7z"/>',
  };
  const K = [
    { id:'bubbles', px:35923277, by:'Diana', ru:'Свечи-баблы', az:'Bubble şamlar', en:'Bubble candles', tr:'Bubble mumlar' },
    { id:'roses', px:37935210, by:'Katerina Makhtadui', ru:'Свечи-розы', az:'Qızılgül şamlar', en:'Rose candles', tr:'Gül mumlar' },
    { id:'bowl', px:34678549, by:'Fahad Puthawala', ru:'Цветы из воска в чаше', az:'Qabda mum çiçəklər', en:'Wax flowers in a bowl', tr:'Kasede mum çiçekler' },
    { id:'peonies', px:20667239, by:'Ali Yilmaz', ru:'Пионы и свечи-десерты', az:'Pionlar və desert şamlar', en:'Peonies & dessert candles', tr:'Şakayıklar ve tatlı mumlar' },
    { id:'decor', px:11637590, by:'Tetiana Dubik', ru:'Свеча с цветочным декором', az:'Çiçək dekorlu şam', en:'Candle with floral decor', tr:'Çiçek süslemeli mum' },
    { id:'garden', px:34416863, by:'Rumeysa Sürücüoğlu', ru:'Сад из свечей в кашпо', az:'Dibçəkdə şam bağı', en:'Candle garden in a pot', tr:'Saksıda mum bahçesi' },
  ];
  const GAL = ['swirl','xmas-pack','tulip-box2','favor-rows','xmas-table','tulip-close'];

  /* ---------- Состояние ---------- */
  let lang = localStorage.getItem('ac_lang') || localStorage.getItem('aura_lang') || 'ru';
  if (!T[lang]) lang = 'ru';
  const $ = s => document.querySelector(s);
  const t = k => T[lang][k] ?? T.ru[k] ?? k;
  const byId = id => P.find(p => p.id === id);
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('ac_cart') || '{}'); } catch { cart = {}; }
  Object.keys(cart).forEach(id => { if (!byId(id)) delete cart[id]; });
  const img = (name, alt, cls='', eager=false) =>
    `<img class="${cls}" src="img/${name}.webp" alt="${alt}" width="720" height="900" ${eager?'':'loading="lazy"'} decoding="async">`;
  const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  /* ---------- Язык ---------- */
  function applyLang(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.title = t('meta_title');
    $('#metaDesc').setAttribute('content', t('meta_desc'));
    document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    document.querySelectorAll('[data-wa]').forEach(a => a.href = wa(t('hi')));
    renderGrid(); renderKinds(); renderGallery(); renderCart(); updateVideoLabels();
  }
  document.querySelectorAll('.langs button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; localStorage.setItem('ac_lang', lang); applyLang();
  }));

  /* ---------- Видео ---------- */
  const video = $('#promo'), soundBtn = $('#soundBtn'), playBtn = $('#playBtn');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function updateVideoLabels(){
    soundBtn.setAttribute('aria-label', video.muted ? t('sound_on') : t('sound_off'));
    soundBtn.setAttribute('aria-pressed', String(!video.muted));
    playBtn.setAttribute('aria-label', video.paused ? t('play') : t('pause'));
    playBtn.setAttribute('aria-pressed', String(!video.paused));
  }
  soundBtn.addEventListener('click', () => {
    video.muted = !video.muted;
    if (!video.muted) { video.volume = .8; if (video.paused) video.play(); }
    updateVideoLabels();
  });
  playBtn.addEventListener('click', () => { video.paused ? video.play() : video.pause(); });
  video.addEventListener('click', () => { video.paused ? video.play() : video.pause(); });
  ['play','pause','volumechange'].forEach(ev => video.addEventListener(ev, updateVideoLabels));
  // Автозапуск без звука, только когда видео на экране
  if (!reduce && 'IntersectionObserver' in window) {
    let userPaused = false;
    playBtn.addEventListener('click', () => { userPaused = video.paused; });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) video.play().catch(()=>{});
      else if (!e.isIntersecting && !video.paused) video.pause();
    }, { threshold:.35 }).observe(video);
  }

  /* ---------- Каталог ---------- */
  function renderGrid(){
    $('#grid').innerHTML = P.map(p => `
      <article class="card">
        <button class="card__media" data-open="${p.id}" aria-label="${t('more')}: ${p.name[lang]}">
          ${img(p.imgs[0], p.name[lang], 'card__img')}
          ${p.imgs[1] ? img(p.imgs[1], '', 'card__img card__img--alt') : ''}
          <span class="badge">${t(p.badge)}</span>
        </button>
        <div class="card__body">
          <h3 class="card__name">${p.name[lang]}</h3>
          <p class="card__desc">${p.desc[lang]}</p>
          <p class="card__price">${t('price_ask')}</p>
          <div class="card__foot">
            <button class="btn btn--gold" data-add="${p.id}">${t('add')}</button>
            <button class="btn btn--ghost" data-open="${p.id}">${t('more')}</button>
          </div>
        </div>
      </article>`).join('') + `
      <article class="card card--idea">
        <a class="card__media card__media--idea" href="#custom">
          <span class="idea__icons" aria-hidden="true">${['tulip','peony','bubble','rose'].map(k=>`<svg viewBox="0 0 24 24">${ICON[k]}</svg>`).join('')}</span>
          <span class="idea__plus" aria-hidden="true">+</span>
        </a>
        <div class="card__body">
          <h3 class="card__name">${t('custom_card_t')}</h3>
          <p class="card__desc">${t('custom_card_d')}</p>
          <div class="card__foot"><a class="btn btn--ghost" href="#custom">${t('custom_card_btn')}</a></div>
        </div>
      </article>`;
  }
  $('#grid').addEventListener('click', e => {
    const add = e.target.closest('[data-add]'); if (add) return addToCart(add.dataset.add, 1);
    const open = e.target.closest('[data-open]'); if (open) openModal(open.dataset.open);
  });

  /* ---------- На заказ ---------- */
  const ownPhotos = {};
  function renderKinds(){
    $('#kinds').innerHTML = K.map((k, i) => `
      <li><a class="kind" href="${wa(`${t('idea_hi')} ${k[lang]}`)}" target="_blank" rel="noopener">
        <img class="kind__img" data-own="img/custom/custom-${i+1}.jpg" data-px="https://images.pexels.com/photos/${k.px}/pexels-photo-${k.px}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=720&h=900" alt="${k[lang]}" width="720" height="900" decoding="async">
        <span class="kind__tag">${t('example')}</span>
        <span class="kind__name">${k[lang]}</span>
        <span class="kind__go">${t('ask')} →</span>
      </a></li>`).join('');
    // Свои фото: img/custom/custom-1.jpg … custom-6.jpg. Пока файла нет — показываем пример с Pexels.
    $('#kinds').querySelectorAll('.kind__img').forEach(im => {
      const useExample = () => { im.closest('.kind').classList.add('is-example'); im.src = im.dataset.px; };
      if (ownPhotos[im.dataset.own] === true) { im.src = im.dataset.own; return; }
      if (ownPhotos[im.dataset.own] === false) { useExample(); return; }
      fetch(im.dataset.own, { method: 'HEAD', cache: 'no-cache' })
        .then(r => { ownPhotos[im.dataset.own] = r.ok; r.ok ? (im.src = im.dataset.own) : useExample(); })
        .catch(useExample);
    });
  }

  /* ---------- Галерея ---------- */
  function renderGallery(){
    $('#gal').innerHTML = GAL.map((g,i) => `
      <button class="gal__item" data-photo="${g}" aria-label="${t('photo')} ${i+1}">${img(g, `${t('gal_title')} ${i+1}`)}</button>`).join('');
  }
  $('#gal').addEventListener('click', e => {
    const b = e.target.closest('[data-photo]'); if (!b) return;
    $('#modalBody').innerHTML = `<div class="photo-view">${img(b.dataset.photo, t('gal_title'), '', true)}</div>`;
    modal.classList.add('modal--photo'); modal.removeAttribute('aria-labelledby'); modal.showModal();
  });

  /* ---------- Карточка товара ---------- */
  const modal = $('#modal');
  let modalQty = 1;
  function openModal(id){
    const p = byId(id); modalQty = 1;
    modal.classList.remove('modal--photo');
    $('#modalBody').innerHTML = `
      <div class="modal__gallery">
        <div class="modal__main">${img(p.imgs[0], p.name[lang], '', true)}</div>
        <div class="thumbs">${p.imgs.map((s,i)=>`<button data-img="${s}" aria-pressed="${i===0}" aria-label="${t('photo')} ${i+1}">${img(s,'')}</button>`).join('')}</div>
      </div>
      <div class="modal__info">
        <span class="badge badge--static">${t(p.badge)}</span>
        <h2 id="modalTitle">${p.name[lang]}</h2>
        <p>${p.desc[lang]}</p>
        <div class="inc"><h3>${t('includes')}</h3><ul>${p.inc[lang].map(x=>`<li>${x}</li>`).join('')}</ul></div>
        <p class="modal__price">${t('price_ask')}</p>
        <div class="modal__buy">
          <div class="qty"><button data-q="-1" aria-label="${t('minus')}">−</button><span id="mq">1</span><button data-q="1" aria-label="${t('plus')}">+</button></div>
          <button class="btn btn--gold" id="modalAdd">${t('add')}</button>
        </div>
        <a class="modal__ask" href="${wa(`${t('ask_hi')} ${p.name[lang]}`)}" target="_blank" rel="noopener">${t('wa_ask')} →</a>
      </div>`;
    modal.setAttribute('aria-labelledby','modalTitle');
    modal.querySelectorAll('[data-q]').forEach(b => b.addEventListener('click', () => {
      modalQty = Math.max(1, modalQty + +b.dataset.q); $('#mq').textContent = modalQty;
    }));
    modal.querySelectorAll('[data-img]').forEach(b => b.addEventListener('click', () => {
      modal.querySelector('.modal__main img').src = `img/${b.dataset.img}.webp`;
      modal.querySelectorAll('[data-img]').forEach(x => x.setAttribute('aria-pressed', x === b));
    }));
    $('#modalAdd').addEventListener('click', () => { addToCart(id, modalQty); modal.close(); });
    modal.showModal();
  }
  $('#modalClose').addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

  /* ---------- Заказ ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim');
  let lastFocus = null;
  function save(){ localStorage.setItem('ac_cart', JSON.stringify(cart)); }
  function count(){ return Object.values(cart).reduce((a,b)=>a+b,0); }
  function addToCart(id, q){
    cart[id] = (cart[id]||0) + q; save(); renderCart();
    toast(`${t('added')}: ${byId(id).name[lang]}`);
    const b = $('#cartOpen'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
  }
  function setQty(id, q){ if (q <= 0) delete cart[id]; else cart[id] = q; save(); renderCart(); }
  function renderCart(){
    const n = count();
    const c = $('#cartCount'); c.textContent = n; c.dataset.empty = n === 0;
    $('#cartItems').innerHTML = n === 0
      ? `<div class="empty"><p>${t('cart_empty')}</p><a href="#shop" class="btn btn--ghost" data-close>${t('cart_browse')}</a></div>`
      : Object.entries(cart).map(([id,q]) => { const p = byId(id); return `
        <div class="line">
          ${img(p.imgs[0], '', 'line__img')}
          <div>
            <div class="line__name">${p.name[lang]}</div>
            <div class="line__meta">
              <div class="qty"><button data-dec="${id}" aria-label="${t('minus')}">−</button><span>${q}</span><button data-inc="${id}" aria-label="${t('plus')}">+</button></div>
              <button class="line__remove" data-rm="${id}">${t('remove')}</button>
            </div>
          </div>
        </div>`; }).join('');
    $('#checkout').disabled = n === 0;
    $('.drawer__comment').hidden = n === 0;
  }
  $('#cartItems').addEventListener('click', e => {
    const d = e.target.closest('[data-dec]'), i = e.target.closest('[data-inc]'), r = e.target.closest('[data-rm]');
    if (d) setQty(d.dataset.dec, cart[d.dataset.dec]-1);
    if (i) setQty(i.dataset.inc, cart[i.dataset.inc]+1);
    if (r) setQty(r.dataset.rm, 0);
    if (e.target.closest('[data-close]')) closeCart();
  });
  function openCart(){ lastFocus = document.activeElement; scrim.hidden = false; drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false'); document.body.classList.add('drawer-open'); $('#cartClose').focus(); }
  function closeCart(){ scrim.hidden = true; drawer.classList.remove('open'); drawer.setAttribute('aria-hidden','true'); document.body.classList.remove('drawer-open'); lastFocus?.focus(); }
  $('#cartOpen').addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  scrim.addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) closeCart(); });

  $('#checkout').addEventListener('click', () => {
    if (!count()) return;
    const lines = Object.entries(cart).map(([id,q]) => `• ${byId(id).name[lang]} × ${q} ${t('pcs')}`);
    const note = $('#cartComment').value.trim();
    const text = [t('order_hi'), ...lines, ...(note ? ['', `${t('order_note')}: ${note}`] : [])].join('\n');
    window.open(wa(text), '_blank', 'noopener');
  });

  /* ---------- Форма связи ---------- */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const text = `${t('msg_hi')} ${f.get('name')}. ${t('msg_phone')}: ${f.get('phone')}.\n${f.get('msg')||''}`;
    window.open(wa(text), '_blank', 'noopener');
  });

  /* ---------- Уведомление ---------- */
  let tt;
  function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>el.classList.remove('show'), 2200); }

  applyLang();
})();
