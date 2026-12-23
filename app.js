/* Aroma Candle — языки, каталог, «на заказ», галерея, видео, заказ в Instagram */
(() => {
  const DM = 'https://ig.me/m/aroma_candle.az'; // заказы пока через Direct в Instagram (Instagram убран по просьбе)

  /* ---------- Тексты ---------- */
  const T = {
    ru: {
      meta_title:'Aroma Candle — свечи ручной работы и подарки', meta_desc:'Свечи ручной работы и подарочные боксы в Баку: фигурные свечи, новогодние боксы, свадебные свечи-комплименты. Заказ в Instagram.',
      aria_nav:'Главное меню', aria_lang:'Язык', close:'Закрыть', minus:'Меньше', plus:'Больше', occ_label:'Поводы',
      skip:'К каталогу', nav_shop:'Каталог', nav_custom:'На заказ', nav_gallery:'Наши работы', nav_faq:'Вопросы', nav_contact:'Контакты',
      hero_eyebrow:'Натуральный воск · особые ароматы · Баку',
      hero_title:'Свечи-подарки, которые хочется хранить',
      hero_lead:'Ароматные подарки, которые сделают ваши особые дни ещё красивее. Фигурные свечи, новогодние боксы и свадебные свечи-комплименты. Каждую свечу делаем вручную и упаковываем так, что её можно дарить сразу.',
      hero_cta:'Смотреть каталог', hero_wa:'Написать в Instagram',
      f1_t:'Вручную', f1_d:'каждая свеча', f2_t:'В подарок', f2_d:'коробка и бант', f3_t:'Под вас', f3_d:'цвет и надпись',
      video_label:'Видео Aroma Candle', video_caption:'Так мы собираем ваши подарки', sound_on:'Включить звук', sound_off:'Выключить звук', pause:'Пауза', play:'Смотреть видео',
      occ1:'Новый год', occ2:'Свадьба и помолвка', occ3:'День рождения', occ4:'8 Марта', occ5:'Подарки коллегам',
      shop_eyebrow:'Каталог', shop_title:'Готовые подарки', shop_lead:'Добавьте понравившееся в заказ, и мы пришлём цену, фото вариантов и сроки в Instagram.',
      custom_eyebrow:'На заказ', custom_title:'Сделаем свечу по вашей идее', custom_lead:'Выберите, что вам нравится, и напишите нам. Подберём цвет, аромат, упаковку и надпись под ваш повод.', custom_cta:'Обсудить идею в Instagram',
      custom_note:'Фото — примеры с Pexels, чтобы показать идею. Сделаем похожее в ваших цветах, а фото наших работ пришлём в Instagram.', example:'пример', photo_credit:'Фото', custom_card_t:'Ваша идея', custom_card_d:'Тюльпаны, пионы, розы, свечи-баблы и не только. Сделаем в ваших цветах.', custom_card_btn:'Выбрать идею',
      ask:'Спросить', want:'Хочу',
      gal_eyebrow:'Из нашего Instagram', gal_title:'Наши работы', gal_lead:'Свечи ручной работы Aroma Candle: бабочки, бордовая коллекция, новогодние домики и подарочные наборы. Больше фото в @aroma_candle.az.', photo:'Фото',
      how_eyebrow:'Просто и быстро', how_title:'Как заказать', how_lead:'Без регистрации и онлайн-оплаты. Всё обсуждаем лично в Instagram.',
      s1_t:'Выберите подарок', s1_d:'Добавьте товары в заказ или выберите идею в разделе «На заказ».',
      s2_t:'Напишите нам', s2_d:'Кнопка скопирует список и откроет Direct в Instagram: просто вставьте текст и отправьте. Мы ответим с ценой, вариантами цветов и сроком.', copied:'Текст скопирован. Вставьте его в Direct',
      s3_t:'Получите в упаковке', s3_d:'Подарок приезжает готовым: в коробке, с бантом и, если нужно, с открыткой.',
      faq_title:'Частые вопросы', ig_eyebrow:'Instagram', ig_title:'Заказ в Direct', ig_lead:'Новинки, готовые работы и идеи к праздникам выкладываем в Instagram. Чтобы заказать, просто напишите нам в Direct.', ig_dm:'Написать в Direct', ig_follow:'Подписаться', ig_latest:'Последние публикации', ig_open:'Открыть пост в Instagram', ig_more:'Все публикации', quiz_eyebrow:'Вопросы', quiz_title:'Чем вам помочь?', quiz_lead:'Ответьте на 4 коротких вопроса, просто нажимая на варианты. Мы соберём ваш запрос, а вы отправите его нам в Instagram.', quiz_step:'Вопрос', quiz_of:'из', quiz_back:'Назад', quiz_done:'Готово! Ваш запрос', quiz_edit:'изменить', quiz_extra:'Добавить пожелание (цвет, надпись, аромат)…', quiz_send:'Отправить в Instagram', quiz_restart:'Начать заново', quiz_date:'Или выберите точную дату', quiz_hi:'Здравствуйте! Мой запрос:', quiz_wish:'Пожелания',
      q1:'Сколько стоит свеча?', a1:'Цена зависит от размера, количества и упаковки. Добавьте товары в заказ или напишите нам, и мы сразу назовём цену.',
      q2:'Можно выбрать свой цвет?', a2:'Да. Цвет свечей, ленты и коробку подбираем под ваш повод и любимые цвета.',
      q3:'Делаете свечи для свадьбы большим количеством?', a3:'Да, делаем свечи-комплименты партиями, с бирками с именами и датой. Напишите заранее: количество и сроки обсудим.',
      q4:'Как доставляете?', a4:'Доставляем по Баку. Способ, стоимость и время согласуем при заказе в Instagram.',
      q5:'Как безопасно жечь свечу?', a5:'Ставьте свечу на ровную негорючую подставку, не оставляйте без присмотра и держите подальше от штор, детей и животных. Декоративные свечи-цветы многие оставляют как украшение.',
      contact_title:'Напишите нам', contact_lead:'Поможем выбрать подарок, соберём набор под ваш повод или ответим на любой вопрос.',
      f_name:'Ваше имя', f_phone:'Телефон или Instagram', f_msg:'Сообщение', f_send:'Отправить в Instagram',
      foot_note:'Сделано вручную в Баку', social_t:'Мы в соцсетях',
      cart_title:'Ваш заказ', cart_checkout:'Отправить заказ в Instagram', cart_note:'Мы ответим с ценой и сроками доставки.', cart_comment:'Пожелания (цвет, надпись, дата)',
      cart_empty:'Пока ничего не выбрано.', cart_browse:'Перейти в каталог', remove:'Убрать',
      add:'В заказ', added:'Добавлено в заказ', more:'Подробнее', price_ask:'Цена по запросу', includes:'Что внутри', wa_ask:'Узнать цену в Instagram',
      order_hi:'Здравствуйте! Хочу заказать:', order_note:'Пожелания', ask_hi:'Здравствуйте! Хочу узнать цену:', idea_hi:'Здравствуйте! Хочу заказать на заказ:', hi:'Здравствуйте! У меня вопрос по свечам Aroma Candle.',
      msg_hi:'Здравствуйте! Меня зовут', msg_phone:'Для связи', pcs:'шт.',
      b_hit:'Хит', b_ny:'Новый год', b_wed:'Свадьба',
    },
    az: {
      meta_title:'Aroma Candle — əl işi şamlar və hədiyyələr', meta_desc:'Bakıda əl işi şamlar və hədiyyə qutuları: fiqurlu şamlar, Yeni il qutuları, toy üçün hədiyyə şamları. Instagram ilə sifariş.',
      aria_nav:'Əsas menyu', aria_lang:'Dil', close:'Bağla', minus:'Azalt', plus:'Artır', occ_label:'Münasibətlər',
      skip:'Kataloqa keç', nav_shop:'Kataloq', nav_custom:'Sifarişlə', nav_gallery:'İşlərimiz', nav_faq:'Suallar', nav_contact:'Əlaqə',
      hero_eyebrow:'Təbii mum · Xüsusi ətirlər · Bakı',
      hero_title:'Saxlamaq istəyəcəyiniz hədiyyə şamlar',
      hero_lead:'Özəl günlərinizi daha da gözəlləşdirəcək ətirli hədiyyələr. Fiqurlu şamlar, Yeni il qutuları və toy üçün hədiyyə şamları. Hər şamı əl ilə hazırlayır və elə qablaşdırırıq ki, dərhal hədiyyə etmək olar.',
      hero_cta:'Kataloqa baxın', hero_wa:'Instagram-da yazın',
      f1_t:'Əl işi', f1_d:'hər bir şam', f2_t:'Hədiyyəlik', f2_d:'qutu və bant', f3_t:'Sizə görə', f3_d:'rəng və yazı',
      video_label:'Aroma Candle videosu', video_caption:'Hədiyyələrinizi belə hazırlayırıq', sound_on:'Səsi aç', sound_off:'Səsi bağla', pause:'Pauza', play:'Videoya baxın',
      occ1:'Yeni il', occ2:'Toy və nişan', occ3:'Ad günü', occ4:'8 Mart', occ5:'Həmkarlara hədiyyə',
      shop_eyebrow:'Kataloq', shop_title:'Hazır hədiyyələr', shop_lead:'Bəyəndiklərinizi sifarişə əlavə edin, qiyməti, variantların şəkillərini və müddəti Instagram-da göndərək.',
      custom_eyebrow:'Sifarişlə', custom_title:'İdeyanıza görə şam hazırlayaq', custom_lead:'Xoşunuza gələni seçin və bizə yazın. Rəngi, ətri, qablaşdırmanı və yazını münasibətinizə uyğun seçərik.', custom_cta:'İdeyanı Instagram-da müzakirə edin',
      custom_note:'Fotolar ideyanı göstərmək üçün Pexels-dən nümunələrdir. Oxşarını sizin rənglərdə hazırlayarıq, işlərimizin fotolarını Instagram-da göndərərik.', example:'nümunə', photo_credit:'Foto', custom_card_t:'Sizin ideyanız', custom_card_d:'Lalələr, pionlar, qızılgüllər, bubble şamlar və daha çoxu. Sizin rənglərdə hazırlayarıq.', custom_card_btn:'İdeya seçin',
      ask:'Soruşun', want:'İstəyirəm',
      gal_eyebrow:'Instagram-ımızdan', gal_title:'İşlərimiz', gal_lead:'Aroma Candle əl işi şamları: kəpənəklər, bordo kolleksiya, Yeni il evcikləri və hədiyyə dəstləri. Daha çoxu: @aroma_candle.az', photo:'Şəkil',
      how_eyebrow:'Sadə və tez', how_title:'Necə sifariş etməli', how_lead:'Qeydiyyat və onlayn ödəniş yoxdur. Hər şeyi Instagram-da şəxsən danışırıq.',
      s1_t:'Hədiyyə seçin', s1_d:'Məhsulları sifarişə əlavə edin və ya «Sifarişlə» bölməsində ideya seçin.',
      s2_t:'Bizə yazın', s2_d:'Düymə siyahını kopyalayıb Instagram Direct-i açacaq: mətni yapışdırıb göndərin. Qiymət, rəng variantları və müddətlə cavab verəcəyik.', copied:'Mətn kopyalandı. Direct-ə yapışdırın',
      s3_t:'Qablaşdırılmış alın', s3_d:'Hədiyyə hazır gəlir: qutuda, bantla və lazım olsa, açıqca ilə.',
      faq_title:'Tez-tez verilən suallar', ig_eyebrow:'Instagram', ig_title:'Sifariş üçün DM', ig_lead:'Yeniliklər, hazır işlər və bayram ideyaları Instagram-dadır. Sifariş üçün sadəcə Direct-ə yazın.', ig_dm:'Direct-ə yazın', ig_follow:'İzləyin', ig_latest:'Son paylaşımlar', ig_open:'Postu Instagram-da açın', ig_more:'Bütün paylaşımlar', quiz_eyebrow:'Suallar', quiz_title:'Sizə necə kömək edək?', quiz_lead:'4 qısa suala variantları seçməklə cavab verin. Sorğunuzu hazırlayaq, siz isə onu bizə Instagram-da göndərin.', quiz_step:'Sual', quiz_of:'/', quiz_back:'Geri', quiz_done:'Hazırdır! Sorğunuz', quiz_edit:'dəyiş', quiz_extra:'İstək əlavə edin (rəng, yazı, ətir)…', quiz_send:'Instagram-a göndərin', quiz_restart:'Yenidən başla', quiz_date:'Və ya dəqiq tarixi seçin', quiz_hi:'Salam! Sorğum:', quiz_wish:'İstəklər',
      q1:'Şam neçəyədir?', a1:'Qiymət ölçüdən, saydan və qablaşdırmadan asılıdır. Məhsulları sifarişə əlavə edin və ya bizə yazın, qiyməti dərhal deyək.',
      q2:'Öz rəngimi seçə bilərəm?', a2:'Bəli. Şamların rəngini, lentləri və qutunu münasibətinizə və sevdiyiniz rənglərə uyğun seçirik.',
      q3:'Toy üçün çoxlu şam hazırlayırsınız?', a3:'Bəli, adlar və tarix yazılmış etiketlərlə hədiyyə şamlarını partiya ilə hazırlayırıq. Əvvəlcədən yazın: say və müddəti razılaşdıraq.',
      q4:'Necə çatdırırsınız?', a4:'Bakı üzrə çatdırırıq. Üsulu, qiyməti və vaxtı Instagram-da sifariş zamanı razılaşdırırıq.',
      q5:'Şamı necə təhlükəsiz yandırmaq olar?', a5:'Şamı düz, yanmayan altlığa qoyun, nəzarətsiz qoymayın, pərdələrdən, uşaqlardan və heyvanlardan uzaq saxlayın. Çoxları dekorativ çiçək şamları bəzək kimi saxlayır.',
      contact_title:'Bizə yazın', contact_lead:'Hədiyyə seçməyə kömək edər, münasibətinizə uyğun dəst yığar və ya istənilən suala cavab verərik.',
      f_name:'Adınız', f_phone:'Telefon və ya Instagram', f_msg:'Mesaj', f_send:'Instagram-a göndərin',
      foot_note:'Bakıda əl ilə hazırlanıb', social_t:'Sosial şəbəkələrdə biz',
      cart_title:'Sifarişiniz', cart_checkout:'Sifarişi Instagram-a göndərin', cart_note:'Qiymət və çatdırılma müddəti ilə cavab verəcəyik.', cart_comment:'İstəklər (rəng, yazı, tarix)',
      cart_empty:'Hələ heç nə seçilməyib.', cart_browse:'Kataloqa keçin', remove:'Sil',
      add:'Sifarişə', added:'Sifarişə əlavə olundu', more:'Ətraflı', price_ask:'Qiymət sorğu ilə', includes:'İçində nə var', wa_ask:'Qiyməti Instagram-da öyrənin',
      order_hi:'Salam! Sifariş etmək istəyirəm:', order_note:'İstəklər', ask_hi:'Salam! Qiyməti öyrənmək istəyirəm:', idea_hi:'Salam! Sifarişlə istəyirəm:', hi:'Salam! Aroma Candle şamları ilə bağlı sualım var.',
      msg_hi:'Salam! Mənim adım', msg_phone:'Əlaqə üçün', pcs:'əd.',
      b_hit:'Hit', b_ny:'Yeni il', b_wed:'Toy',
    },
    en: {
      meta_title:'Aroma Candle — handmade candles and gifts', meta_desc:'Handmade candles and gift boxes in Baku: sculpted candles, New Year boxes, wedding favour candles. Order on Instagram.',
      aria_nav:'Main menu', aria_lang:'Language', close:'Close', minus:'Fewer', plus:'More', occ_label:'Occasions',
      skip:'Skip to shop', nav_shop:'Shop', nav_custom:'Custom', nav_gallery:'Our work', nav_faq:'FAQ', nav_contact:'Contact',
      hero_eyebrow:'Natural wax · signature scents · Baku',
      hero_title:'Candle gifts worth keeping',
      hero_lead:'Scented gifts that make your special days even more beautiful. Sculpted candles, New Year gift boxes and wedding favour candles. Every candle is made by hand and wrapped so it’s ready to give.',
      hero_cta:'Browse the shop', hero_wa:'Message us on Instagram',
      f1_t:'By hand', f1_d:'every candle', f2_t:'Gift-ready', f2_d:'box and bow', f3_t:'For you', f3_d:'colour and text',
      video_label:'Aroma Candle video', video_caption:'How we put your gifts together', sound_on:'Turn sound on', sound_off:'Turn sound off', pause:'Pause', play:'Play video',
      occ1:'New Year', occ2:'Weddings & engagements', occ3:'Birthdays', occ4:'Women’s Day', occ5:'Gifts for colleagues',
      shop_eyebrow:'Shop', shop_title:'Ready-made gifts', shop_lead:'Add what you like to your order and we’ll send the price, photos of options and timing on Instagram.',
      custom_eyebrow:'Custom', custom_title:'A candle made to your idea', custom_lead:'Pick what you like and message us. We’ll match the colour, scent, wrapping and text to your occasion.', custom_cta:'Discuss your idea on Instagram',
      custom_note:'Photos are examples from Pexels to show the idea. We’ll make something similar in your colours and send photos of our own work on Instagram.', example:'example', photo_credit:'Photos', custom_card_t:'Your idea', custom_card_d:'Tulips, peonies, roses, bubble candles and more. Made in your colours.', custom_card_btn:'Pick an idea',
      ask:'Ask', want:'I want',
      gal_eyebrow:'From our Instagram', gal_title:'Our work', gal_lead:'Handmade Aroma Candle pieces: butterflies, the burgundy collection, New Year houses and gift sets. More at @aroma_candle.az.', photo:'Photo',
      how_eyebrow:'Quick and easy', how_title:'How to order', how_lead:'No sign-up, no online payment. We sort everything out with you on Instagram.',
      s1_t:'Pick a gift', s1_d:'Add items to your order or choose an idea in the Custom section.',
      s2_t:'Message us', s2_d:'The button copies your list and opens Instagram Direct: just paste and send. We reply with the price, colour options and timing.', copied:'Text copied. Paste it into Direct',
      s3_t:'Receive it wrapped', s3_d:'Your gift arrives ready: boxed, with a bow and a card if you like.',
      faq_title:'Questions', ig_eyebrow:'Instagram', ig_title:'Order via DM', ig_lead:'We post new pieces, finished work and holiday ideas on Instagram. To order, just send us a DM.', ig_dm:'Send a DM', ig_follow:'Follow', ig_latest:'Latest posts', ig_open:'Open post on Instagram', ig_more:'All posts', quiz_eyebrow:'Questions', quiz_title:'How can we help?', quiz_lead:'Answer 4 quick questions by tapping the options. We’ll put your request together and you send it to us on Instagram.', quiz_step:'Question', quiz_of:'of', quiz_back:'Back', quiz_done:'Done! Your request', quiz_edit:'change', quiz_extra:'Add a wish (colour, text, scent)…', quiz_send:'Send on Instagram', quiz_restart:'Start over', quiz_date:'Or pick an exact date', quiz_hi:'Hello! My request:', quiz_wish:'Wishes',
      q1:'How much does a candle cost?', a1:'It depends on the size, quantity and wrapping. Add items to your order or message us and we’ll tell you the price right away.',
      q2:'Can I choose my own colours?', a2:'Yes. We match the candle colours, ribbons and box to your occasion and favourite colours.',
      q3:'Do you make wedding candles in large quantities?', a3:'Yes, we make favour candles in batches, with name and date tags. Message us early so we can agree the quantity and timing.',
      q4:'How do you deliver?', a4:'We deliver across Baku. We agree the method, cost and time with you on Instagram.',
      q5:'How do I burn a candle safely?', a5:'Place it on a flat, heat-proof surface, never leave it unattended and keep it away from curtains, children and pets. Many people keep the flower candles as decor.',
      contact_title:'Write to us', contact_lead:'We’ll help you choose a gift, put together a set for your occasion or answer any question.',
      f_name:'Your name', f_phone:'Phone or Instagram', f_msg:'Message', f_send:'Send via Instagram',
      foot_note:'Handmade in Baku', social_t:'Follow us',
      cart_title:'Your order', cart_checkout:'Send order via Instagram', cart_note:'We’ll reply with the price and delivery time.', cart_comment:'Wishes (colour, text, date)',
      cart_empty:'Nothing chosen yet.', cart_browse:'Browse the shop', remove:'Remove',
      add:'Add to order', added:'Added to order', more:'Details', price_ask:'Price on request', includes:'What’s inside', wa_ask:'Ask the price on Instagram',
      order_hi:'Hello! I’d like to order:', order_note:'Wishes', ask_hi:'Hello! I’d like to know the price of:', idea_hi:'Hello! I’d like a custom order:', hi:'Hello! I have a question about Aroma Candle candles.',
      msg_hi:'Hello! My name is', msg_phone:'Contact', pcs:'pcs',
      b_hit:'Bestseller', b_ny:'New Year', b_wed:'Wedding',
    },
    tr: {
      meta_title:'Aroma Candle — el yapımı mumlar ve hediyeler', meta_desc:'Bakü’de el yapımı mumlar ve hediye kutuları: figürlü mumlar, yılbaşı kutuları, düğün hediyelik mumları. Instagram’dan sipariş.',
      aria_nav:'Ana menü', aria_lang:'Dil', close:'Kapat', minus:'Azalt', plus:'Artır', occ_label:'Özel günler',
      skip:'Kataloğa geç', nav_shop:'Katalog', nav_custom:'Özel sipariş', nav_gallery:'Çalışmalarımız', nav_faq:'Sorular', nav_contact:'İletişim',
      hero_eyebrow:'Doğal mum · özel kokular · Bakü',
      hero_title:'Saklamak isteyeceğiniz hediye mumlar',
      hero_lead:'Özel günlerinizi daha da güzelleştirecek kokulu hediyeler. Figürlü mumlar, yılbaşı kutuları ve düğün hediyelik mumları. Her mumu elle yapıyor ve hemen hediye edilebilecek şekilde paketliyoruz.',
      hero_cta:'Kataloğa göz atın', hero_wa:'Instagram’dan yazın',
      f1_t:'El yapımı', f1_d:'her bir mum', f2_t:'Hediyelik', f2_d:'kutu ve fiyonk', f3_t:'Size özel', f3_d:'renk ve yazı',
      video_label:'Aroma Candle videosu', video_caption:'Hediyelerinizi böyle hazırlıyoruz', sound_on:'Sesi aç', sound_off:'Sesi kapat', pause:'Duraklat', play:'Videoyu izleyin',
      occ1:'Yılbaşı', occ2:'Düğün ve nişan', occ3:'Doğum günü', occ4:'8 Mart', occ5:'İş arkadaşlarına hediye',
      shop_eyebrow:'Katalog', shop_title:'Hazır hediyeler', shop_lead:'Beğendiklerinizi siparişe ekleyin; fiyatı, seçeneklerin fotoğraflarını ve süreyi Instagram’dan gönderelim.',
      custom_eyebrow:'Özel sipariş', custom_title:'Fikrinize göre mum yapalım', custom_lead:'Beğendiğinizi seçin ve bize yazın. Rengi, kokuyu, paketi ve yazıyı özel gününüze göre seçeriz.', custom_cta:'Fikrinizi Instagram’da konuşalım',
      custom_note:'Fotoğraflar fikri göstermek için Pexels’ten örneklerdir. Benzerini sizin renklerinizde yaparız, kendi çalışmalarımızın fotoğraflarını Instagram’dan göndeririz.', example:'örnek', photo_credit:'Fotoğraflar', custom_card_t:'Sizin fikriniz', custom_card_d:'Laleler, şakayıklar, güller, bubble mumlar ve daha fazlası. Sizin renklerinizde yaparız.', custom_card_btn:'Fikir seçin',
      ask:'Sorun', want:'İstiyorum',
      gal_eyebrow:'Instagram’ımızdan', gal_title:'Çalışmalarımız', gal_lead:'El yapımı Aroma Candle mumları: kelebekler, bordo koleksiyon, yılbaşı evleri ve hediye setleri. Daha fazlası @aroma_candle.az’da.', photo:'Fotoğraf',
      how_eyebrow:'Kolay ve hızlı', how_title:'Nasıl sipariş verilir', how_lead:'Üyelik ve online ödeme yok. Her şeyi Instagram’da birlikte konuşuyoruz.',
      s1_t:'Hediyenizi seçin', s1_d:'Ürünleri siparişe ekleyin veya «Özel sipariş» bölümünden bir fikir seçin.',
      s2_t:'Bize yazın', s2_d:'Buton listeyi kopyalar ve Instagram Direct’i açar: metni yapıştırıp gönderin. Fiyat, renk seçenekleri ve süreyle yanıt veririz.', copied:'Metin kopyalandı. Direct’e yapıştırın',
      s3_t:'Paketli teslim alın', s3_d:'Hediyeniz hazır gelir: kutuda, fiyonklu ve isterseniz kartlı.',
      faq_title:'Sık sorulan sorular', ig_eyebrow:'Instagram', ig_title:'Sipariş için DM', ig_lead:'Yenilikleri, hazır işleri ve bayram fikirlerini Instagram’da paylaşıyoruz. Sipariş için bize Direct’ten yazmanız yeterli.', ig_dm:'Direct’ten yazın', ig_follow:'Takip edin', ig_latest:'Son paylaşımlar', ig_open:'Gönderiyi Instagram’da açın', ig_more:'Tüm paylaşımlar', quiz_eyebrow:'Sorular', quiz_title:'Size nasıl yardımcı olalım?', quiz_lead:'Seçeneklere dokunarak 4 kısa soruyu yanıtlayın. Talebinizi hazırlayalım, siz de bize Instagram’dan gönderin.', quiz_step:'Soru', quiz_of:'/', quiz_back:'Geri', quiz_done:'Hazır! Talebiniz', quiz_edit:'değiştir', quiz_extra:'Bir istek ekleyin (renk, yazı, koku)…', quiz_send:'Instagram’dan gönderin', quiz_restart:'Baştan başla', quiz_date:'Ya da tam tarihi seçin', quiz_hi:'Merhaba! Talebim:', quiz_wish:'İstekler',
      q1:'Bir mum ne kadar?', a1:'Fiyat boyuta, adede ve pakete göre değişir. Ürünleri siparişe ekleyin veya bize yazın, fiyatı hemen söyleyelim.',
      q2:'Kendi rengimi seçebilir miyim?', a2:'Evet. Mum renklerini, kurdeleleri ve kutuyu özel gününüze ve sevdiğiniz renklere göre seçiyoruz.',
      q3:'Düğün için çok sayıda mum yapıyor musunuz?', a3:'Evet, isim ve tarih etiketli hediyelik mumları toplu hazırlıyoruz. Erken yazın, adet ve süreyi birlikte belirleyelim.',
      q4:'Nasıl teslim ediyorsunuz?', a4:'Bakü içinde teslim ediyoruz. Yöntemi, ücreti ve saati Instagram’da sipariş sırasında belirliyoruz.',
      q5:'Mum güvenle nasıl yakılır?', a5:'Mumu düz ve yanmaz bir zemine koyun, gözetimsiz bırakmayın, perdelerden, çocuklardan ve evcil hayvanlardan uzak tutun. Çiçek mumları birçok kişi süs olarak saklıyor.',
      contact_title:'Bize yazın', contact_lead:'Hediye seçmenize yardım eder, özel gününüze göre set hazırlar veya her sorunuzu yanıtlarız.',
      f_name:'Adınız', f_phone:'Telefon veya Instagram', f_msg:'Mesaj', f_send:'Instagram’a gönderin',
      foot_note:'Bakü’de el yapımı', social_t:'Sosyal medyada biz',
      cart_title:'Siparişiniz', cart_checkout:'Siparişi Instagram’a gönderin', cart_note:'Fiyat ve teslimat süresiyle yanıt vereceğiz.', cart_comment:'İstekler (renk, yazı, tarih)',
      cart_empty:'Henüz bir şey seçilmedi.', cart_browse:'Kataloğa geçin', remove:'Kaldır',
      add:'Siparişe ekle', added:'Siparişe eklendi', more:'Detaylar', price_ask:'Fiyat için sorun', includes:'İçinde neler var', wa_ask:'Fiyatı Instagram’dan sorun',
      order_hi:'Merhaba! Sipariş vermek istiyorum:', order_note:'İstekler', ask_hi:'Merhaba! Fiyatını öğrenmek istiyorum:', idea_hi:'Merhaba! Özel sipariş istiyorum:', hi:'Merhaba! Aroma Candle mumları hakkında bir sorum var.',
      msg_hi:'Merhaba! Benim adım', msg_phone:'İletişim', pcs:'adet',
      b_hit:'Çok satan', b_ny:'Yılbaşı', b_wed:'Düğün',
    }
  };

  /* ---------- Товары (фото — кадры из видео мастерской) ---------- */
  const P = [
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
    { id:'minis', px:37935210, by:'Katerina Makhtadui', ru:'Мини-баблы набором', az:'Mini bubble dəsti', en:'Mini bubble set', tr:'Mini bubble seti' },
    { id:'bowl', px:34678549, by:'Fahad Puthawala', ru:'Цветы из воска в чаше', az:'Qabda mum çiçəklər', en:'Wax flowers in a bowl', tr:'Kasede mum çiçekler' },
    { id:'posies', px:20667239, by:'Ali Yilmaz', ru:'Свечи-букетики', az:'Mini buket şamlar', en:'Mini bouquet candles', tr:'Mini buket mumlar' },
    { id:'tulips', px:11637590, by:'Tetiana Dubik', ru:'Тюльпаны с бантом', az:'Bantlı lalələr', en:'Tulips with a bow', tr:'Fiyonklu laleler' },
    { id:'hatbox', px:34416863, by:'Rumeysa Sürücüoğlu', ru:'Букет в шляпной коробке', az:'Qutuda şam buketi', en:'Candle bouquet in a hat box', tr:'Kutuda mum buketi' },
  ];
  // Наши работы: фото из Instagram aroma_candle.az (присланы Фархадом) + кадры из видео
  // o — к каким поводам подходит работа (ny Новый год, wed свадьба, bd день рождения, mom маме, love любимым, corp корпоратив)
  const GAL = [
    { n:'work-xmas-tree-bell', c:'big', o:'ny corp' }, { n:'work-rose', o:'mom love wed bd' }, { n:'work-flower-bouquet', o:'bd wed mom' }, { n:'work-bubbles', o:'ny bd corp' }, { n:'work-bear-bunny', o:'ny bd love' },
    { n:'work-mother', c:'big gal__item--right', o:'mom' }, { n:'work-butterflies', o:'bd mom' }, { n:'work-burgundy', o:'love bd' }, { n:'work-bouquet', o:'wed mom love' }, { n:'work-xmas-houses', o:'ny corp' },
    { n:'work-jar', c:'wide', o:'corp bd' }, { n:'work-tulip-pillars', o:'mom bd corp' }, { n:'work-trees', o:'ny corp' },
    { n:'favor-rows', o:'wed' }, { n:'xmas-table', o:'ny corp' }, { n:'xmas-open', o:'ny corp' }, { n:'favor-hand', o:'wed' },
  ];

  /* ---------- Подбор по поводу + конструктор: тексты ---------- */
  const TX = {
    ru: { gal_more:'Показать все работы', custom_hint:'Фото показывают идею. Готовая свеча может отличаться.', nav_builder:'Конструктор',
      cb_eyebrow:'Конструктор свечи', cb_title:'Соберите свою свечу', cb_lead:'Выберите форму, цвет воска, аромат и надпись. Свеча на картинке меняется сразу, а готовый заказ можно одним нажатием отправить нам в Instagram.',
      cb_shape:'Форма', cb_color:'Цвет воска', cb_scent:'Аромат', cb_text:'Надпись', cb_text_ph:'Например: Любимой маме', cb_text_hint:'До 24 символов. Напишем на бирке или этикетке.', cb_pack:'Упаковка', cb_qty:'Количество',
      cb_send:'Отправить заказ в Instagram', cb_reset:'Начать заново', cb_hi:'Здравствуйте! Хочу заказать свечу из конструктора:', cb_preview:'Так будет выглядеть ваша свеча', cb_note:'Картинка показывает идею. Готовая свеча ручной работы может немного отличаться оттенком.', cb_notes:'Ноты', cb_none:'нет', cb_for:'Повод',
      oc_label:'Подберите по поводу', oc_all:'Все работы', oc_build:'Собрать свечу к этому поводу', oc_ask:'Спросить в Instagram', oc_hi:'Здравствуйте! Подберите, пожалуйста, подарок. Повод:' },
    az: { gal_more:'Bütün işləri göstər', custom_hint:'Şəkillər ideyanı göstərir. Hazır şam fərqlənə bilər.', nav_builder:'Konstruktor',
      cb_eyebrow:'Şam konstruktoru', cb_title:'Öz şamınızı yaradın', cb_lead:'Formanı, mumun rəngini, ətri və yazını seçin. Şəkildəki şam dərhal dəyişir, hazır sifarişi isə bir toxunuşla Instagram-da bizə göndərə bilərsiniz.',
      cb_shape:'Forma', cb_color:'Mumun rəngi', cb_scent:'Ətir', cb_text:'Yazı', cb_text_ph:'Məsələn: Əziz anama', cb_text_hint:'24 simvola qədər. Etiketdə yazacağıq.', cb_pack:'Qablaşdırma', cb_qty:'Say',
      cb_send:'Sifarişi Instagram-a göndərin', cb_reset:'Yenidən başla', cb_hi:'Salam! Konstruktordan şam sifariş etmək istəyirəm:', cb_preview:'Şamınız belə görünəcək', cb_note:'Şəkil ideyanı göstərir. Əl işi olan hazır şamın çaları bir az fərqlənə bilər.', cb_notes:'Notlar', cb_none:'yoxdur', cb_for:'Münasibət',
      oc_label:'Münasibətə görə seçin', oc_all:'Bütün işlər', oc_build:'Bu münasibət üçün şam yaradın', oc_ask:'Instagram-da soruşun', oc_hi:'Salam! Zəhmət olmasa, hədiyyə seçməyə kömək edin. Münasibət:' },
    en: { gal_more:'Show all work', custom_hint:'Photos show the idea. Your finished candle may differ.', nav_builder:'Designer',
      cb_eyebrow:'Candle designer', cb_title:'Design your own candle', cb_lead:'Choose the shape, wax colour, scent and message. The candle in the picture changes as you go, and you can send the finished order to us on Instagram in one tap.',
      cb_shape:'Shape', cb_color:'Wax colour', cb_scent:'Scent', cb_text:'Message', cb_text_ph:'For example: For my dear mum', cb_text_hint:'Up to 24 characters. We’ll write it on the tag or label.', cb_pack:'Wrapping', cb_qty:'Quantity',
      cb_send:'Send order on Instagram', cb_reset:'Start over', cb_hi:'Hello! I’d like to order a candle from the designer:', cb_preview:'This is how your candle will look', cb_note:'The picture shows the idea. The finished handmade candle may differ slightly in shade.', cb_notes:'Notes', cb_none:'none', cb_for:'Occasion',
      oc_label:'Choose by occasion', oc_all:'All works', oc_build:'Design a candle for this occasion', oc_ask:'Ask on Instagram', oc_hi:'Hello! Could you help me choose a gift? Occasion:' },
    tr: { gal_more:'Tüm çalışmaları göster', custom_hint:'Fotoğraflar fikri gösterir. Hazır mum farklı olabilir.', nav_builder:'Tasarla',
      cb_eyebrow:'Mum tasarımcısı', cb_title:'Kendi mumunuzu tasarlayın', cb_lead:'Şekli, mum rengini, kokuyu ve yazıyı seçin. Resimdeki mum anında değişir, hazır siparişi tek dokunuşla Instagram’dan bize gönderebilirsiniz.',
      cb_shape:'Şekil', cb_color:'Mum rengi', cb_scent:'Koku', cb_text:'Yazı', cb_text_ph:'Örneğin: Canım anneme', cb_text_hint:'En fazla 24 karakter. Etikete yazacağız.', cb_pack:'Paketleme', cb_qty:'Adet',
      cb_send:'Siparişi Instagram’dan gönder', cb_reset:'Baştan başla', cb_hi:'Merhaba! Tasarımcıdan mum sipariş etmek istiyorum:', cb_preview:'Mumunuz böyle görünecek', cb_note:'Resim fikri gösterir. El yapımı mumun tonu biraz farklı olabilir.', cb_notes:'Notalar', cb_none:'yok', cb_for:'Özel gün',
      oc_label:'Özel güne göre seçin', oc_all:'Tüm işler', oc_build:'Bu gün için mum tasarla', oc_ask:'Instagram’dan sor', oc_hi:'Merhaba! Hediye seçmeme yardım eder misiniz? Özel gün:' },
  };
  Object.keys(TX).forEach(l => Object.assign(T[l], TX[l]));

  /* Поводы: какие работы показывать и с чего начать в конструкторе */
  const OCC = [
    { id:'ny', i:'tree', ru:'Новый год', az:'Yeni il', en:'New Year', tr:'Yılbaşı',
      tip:{ ru:'Ёлочки, домики, баблы с красной лентой и боксы с окошком. Сразу готовы под ёлку.', az:'Şam yolkalar, evciklər, qırmızı lentli bubble şamlar və pəncərəli qutular. Yolka altına hazırdır.', en:'Candle trees, little houses, bubbles with red ribbon and window boxes. Ready to go under the tree.', tr:'Çam ağaçları, küçük evler, kırmızı kurdeleli bubble mumlar ve pencereli kutular. Ağacın altına hazır.' },
      preset:{ shape:'tree', color:'emerald', scent:'tangerine', pack:'box', text:{ ru:'С Новым годом!', az:'Yeni iliniz mübarək!', en:'Happy New Year!', tr:'Mutlu yıllar!' } } },
    { id:'wed', i:'rings', ru:'Свадьба', az:'Toy', en:'Wedding', tr:'Düğün',
      tip:{ ru:'Белые свечи-цветы в фатине с бирками для гостей и букеты-свечи для стола молодожёнов.', az:'Qonaqlar üçün etiketli, fatinli ağ çiçək şamlar və bəy-gəlin masası üçün buket şamlar.', en:'White flower candles in tulle with tags for guests, and bouquet candles for the couple’s table.', tr:'Misafirler için etiketli, tüllü beyaz çiçek mumlar ve gelin-damat masası için buket mumlar.' },
      preset:{ shape:'rose', color:'milk', scent:'rose', pack:'ribbon', text:{ ru:'Спасибо, что вы с нами', az:'Bizimlə olduğunuz üçün sağ olun', en:'Thank you for coming', tr:'Bizimle olduğunuz için teşekkürler' } } },
    { id:'bd', i:'cake', ru:'День рождения', az:'Ad günü', en:'Birthday', tr:'Doğum günü',
      tip:{ ru:'Яркие баблы, бабочки, мишки и букеты из свечей. Добавим имя на бирку.', az:'Parlaq bubble şamlar, kəpənəklər, ayıcıqlar və şam buketlər. Adı etiketə yazarıq.', en:'Bright bubbles, butterflies, teddy bears and candle bouquets. We’ll add a name on the tag.', tr:'Renkli bubble mumlar, kelebekler, ayıcıklar ve mum buketleri. İsmi etikete yazarız.' },
      preset:{ shape:'bubble', color:'pink', scent:'vanilla', pack:'box', text:{ ru:'С днём рождения!', az:'Ad günün mübarək!', en:'Happy birthday!', tr:'İyi ki doğdun!' } } },
    { id:'mom', i:'heart', ru:'Для мамы', az:'Anaya', en:'For mum', tr:'Anneye',
      tip:{ ru:'Нежные розы, тюльпаны и свеча «Мама с малышом». Подойдёт и на 8 Марта.', az:'Zərif qızılgüllər, lalələr və «Ana və körpə» şamı. 8 Mart üçün də uyğundur.', en:'Delicate roses, tulips and the “Mother and baby” candle. Lovely for Women’s Day too.', tr:'Narin güller, laleler ve «Anne ve bebek» mumu. 8 Mart için de uygun.' },
      preset:{ shape:'rose', color:'powder', scent:'rose', pack:'box', text:{ ru:'Любимой маме', az:'Əziz anama', en:'For my dear mum', tr:'Canım anneme' } } },
    { id:'love', i:'love', ru:'Любимым', az:'Sevgiliyə', en:'For a loved one', tr:'Sevgiliye',
      tip:{ ru:'Бордовые сердца, банты, розы и мишки. Для годовщины, 14 февраля или просто так.', az:'Bordo ürəklər, bantlar, qızılgüllər və ayıcıqlar. İldönümü, 14 fevral və ya səbəbsiz.', en:'Burgundy hearts, bows, roses and teddy bears. For an anniversary, Valentine’s Day or just because.', tr:'Bordo kalpler, fiyonklar, güller ve ayıcıklar. Yıldönümü, Sevgililer Günü ya da sebepsiz.' },
      preset:{ shape:'heart', color:'burgundy', scent:'vanilla', pack:'ribbon', text:{ ru:'Люблю тебя', az:'Səni sevirəm', en:'I love you', tr:'Seni seviyorum' } } },
    { id:'corp', i:'case', ru:'Корпоратив', az:'Korporativ', en:'Corporate', tr:'Kurumsal',
      tip:{ ru:'Свечи в банках, наборы и новогодние боксы для коллег и клиентов. Сделаем партию с вашей надписью.', az:'Bankada şamlar, dəstlər və həmkarlar, müştərilər üçün Yeni il qutuları. Yazınızla partiya hazırlayarıq.', en:'Jar candles, sets and New Year boxes for colleagues and clients. We’ll make a batch with your message.', tr:'Kavanoz mumlar, setler ve çalışanlar, müşteriler için yılbaşı kutuları. Yazınızla toplu üretim yaparız.' },
      preset:{ shape:'jar', color:'milk', scent:'cotton', pack:'box', text:{ ru:'Спасибо за отличный год', az:'Əla il üçün təşəkkürlər', en:'Thank you for a great year', tr:'Harika bir yıl için teşekkürler' } } },
  ];
  const OC_ICON = {
    tree:'<path d="M12 3l4 5h-2.2l3.4 4.5h-2.4L19 17H5l4.2-4.5H6.8L10.2 8H8z"/><path d="M12 17v4"/>',
    rings:'<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10 5l2-2 2 2-2 2z"/>',
    cake:'<path d="M4 20h16M5 20v-7h14v7M5 16c2 1.2 3.5 1.2 5 0s3-1.2 5 0 3 1.2 4 0"/><path d="M12 13V9.5M12 5c.9 1.2 1.3 1.9 1.3 2.5a1.3 1.3 0 0 1-2.6 0c0-.6.4-1.3 1.3-2.5z"/>',
    heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M9 10.5c.6-1 1.6-1.4 2.4-1"/>',
    love:'<path d="M9.5 17.5s-5-3.2-5-7.2a2.9 2.9 0 0 1 5-1.9 2.9 2.9 0 0 1 5 1.9"/><path d="M16 21s-4-2.6-4-5.7a2.3 2.3 0 0 1 4-1.5 2.3 2.3 0 0 1 4 1.5c0 3.1-4 5.7-4 5.7z"/>',
    case:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
  };

  /* Конструктор: варианты (ароматы и цвета — примеры, можно поменять под ваш ассортимент) */
  const CB_SHAPES = [
    { id:'pillar', ru:'Колонна', az:'Sütun', en:'Pillar', tr:'Sütun' },
    { id:'bubble', ru:'Бабл', az:'Bubble', en:'Bubble', tr:'Bubble' },
    { id:'rose', ru:'Роза', az:'Qızılgül', en:'Rose', tr:'Gül' },
    { id:'heart', ru:'Сердце', az:'Ürək', en:'Heart', tr:'Kalp' },
    { id:'tree', ru:'Ёлочка', az:'Yolka', en:'Tree', tr:'Çam ağacı' },
    { id:'jar', ru:'В банке', az:'Bankada', en:'In a jar', tr:'Kavanozda' },
  ];
  const CB_COLORS = [
    { id:'milk', hex:'#f4ecdd', ru:'Молочный', az:'Süd rəngi', en:'Milky white', tr:'Süt beyazı' },
    { id:'vanilla', hex:'#efd9a7', ru:'Ванильный', az:'Vanil', en:'Vanilla', tr:'Vanilya' },
    { id:'powder', hex:'#e8c2bb', ru:'Пудровый', az:'Pudra', en:'Powder pink', tr:'Pudra' },
    { id:'pink', hex:'#e996a6', ru:'Розовый', az:'Çəhrayı', en:'Pink', tr:'Pembe' },
    { id:'lavender', hex:'#bba8d6', ru:'Лавандовый', az:'Lavanda', en:'Lavender', tr:'Lavanta' },
    { id:'sky', hex:'#a8c6dc', ru:'Голубой', az:'Mavi', en:'Sky blue', tr:'Açık mavi' },
    { id:'sage', hex:'#b3bf98', ru:'Шалфей', az:'Adaçayı', en:'Sage', tr:'Adaçayı' },
    { id:'olive', hex:'#7f8550', ru:'Оливковый', az:'Zeytun', en:'Olive', tr:'Zeytin' },
    { id:'emerald', hex:'#2f6a48', ru:'Изумрудный', az:'Zümrüd', en:'Emerald', tr:'Zümrüt' },
    { id:'terracotta', hex:'#c77a50', ru:'Терракота', az:'Terrakota', en:'Terracotta', tr:'Terakota' },
    { id:'red', hex:'#c3302f', ru:'Красный', az:'Qırmızı', en:'Red', tr:'Kırmızı' },
    { id:'burgundy', hex:'#82202f', ru:'Бордовый', az:'Bordo', en:'Burgundy', tr:'Bordo' },
  ];
  const CB_SCENTS = [
    { id:'vanilla', c:'#e9c98a', ru:'Ваниль и карамель', az:'Vanil və karamel', en:'Vanilla & caramel', tr:'Vanilya ve karamel',
      n:{ ru:'ваниль · карамель · сливки', az:'vanil · karamel · qaymaq', en:'vanilla · caramel · cream', tr:'vanilya · karamel · krema' } },
    { id:'lavender', c:'#b7a3d8', ru:'Лаванда', az:'Lavanda', en:'Lavender', tr:'Lavanta',
      n:{ ru:'лаванда · шалфей · мускус', az:'lavanda · adaçayı · müşk', en:'lavender · sage · musk', tr:'lavanta · adaçayı · misk' } },
    { id:'coffee', c:'#9a6b4a', ru:'Кофе и корица', az:'Qəhvə və darçın', en:'Coffee & cinnamon', tr:'Kahve ve tarçın',
      n:{ ru:'кофе · корица · какао', az:'qəhvə · darçın · kakao', en:'coffee · cinnamon · cocoa', tr:'kahve · tarçın · kakao' } },
    { id:'rose', c:'#e4a1ac', ru:'Роза и пион', az:'Qızılgül və pion', en:'Rose & peony', tr:'Gül ve şakayık',
      n:{ ru:'роза · пион · белый чай', az:'qızılgül · pion · ağ çay', en:'rose · peony · white tea', tr:'gül · şakayık · beyaz çay' } },
    { id:'tangerine', c:'#e8a04c', ru:'Мандарин и ель', az:'Mandarin və küknar', en:'Tangerine & fir', tr:'Mandalina ve köknar',
      n:{ ru:'мандарин · хвоя · гвоздика', az:'mandarin · iynəyarpaq · mixək', en:'tangerine · pine · clove', tr:'mandalina · çam · karanfil' } },
    { id:'cotton', c:'#b9cfd9', ru:'Чистый хлопок', az:'Təmiz pambıq', en:'Fresh cotton', tr:'Temiz pamuk',
      n:{ ru:'хлопок · свежесть · белый мускус', az:'pambıq · təravət · ağ müşk', en:'cotton · fresh air · white musk', tr:'pamuk · ferahlık · beyaz misk' } },
    { id:'none', c:'#d8cdb9', ru:'Без аромата', az:'Ətirsiz', en:'Unscented', tr:'Kokusuz', n:null },
  ];
  const CB_PACKS = [
    { id:'none', ru:'Без упаковки', az:'Qablaşdırmasız', en:'No wrapping', tr:'Paketsiz' },
    { id:'ribbon', ru:'Атласный бант', az:'Atlaz bant', en:'Satin bow', tr:'Saten fiyonk' },
    { id:'box', ru:'Подарочная коробка', az:'Hədiyyə qutusu', en:'Gift box', tr:'Hediye kutusu' },
  ];

  /* ---------- Состояние ---------- */
  let lang = localStorage.getItem('ac_lang') || localStorage.getItem('aura_lang')
    || (navigator.languages || [navigator.language || '']).map(l => l.slice(0,2).toLowerCase()).find(l => T[l]) || 'az';
  if (!T[lang]) lang = 'ru';
  const $ = s => document.querySelector(s);
  const t = k => T[lang][k] ?? T.ru[k] ?? k;
  const byId = id => P.find(p => p.id === id);
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('ac_cart') || '{}'); } catch { cart = {}; }
  Object.keys(cart).forEach(id => { if (!byId(id)) delete cart[id]; });
  const img = (name, alt, cls='', eager=false) =>
    `<img class="${cls}" src="img/${name}.webp" alt="${alt}" width="720" height="900" ${eager?'':'loading="lazy"'} decoding="async">`;
  // Instagram не умеет подставлять текст в Direct: копируем сообщение и открываем чат
  function copyText(text){
    const done = () => toast(t('copied'));
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(done, () => legacyCopy(text, done));
    legacyCopy(text, done);
  }
  function legacyCopy(text, done){
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly',''); ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch {} ta.remove();
  }
  const send = text => { copyText(text); window.open(DM, '_blank', 'noopener'); };
  document.addEventListener('click', e => { const a = e.target.closest('[data-copy]'); if (a) copyText(a.dataset.copy); });
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');

  /* ---------- Язык ---------- */
  function applyLang(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    document.title = t('meta_title');
    $('#metaDesc').setAttribute('content', t('meta_desc'));
    document.querySelectorAll('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    renderGrid(); renderKinds(); renderBuilder(); renderQuiz(); renderOcc(); renderGallery(); renderIg(); renderCart(); updateVideoLabels();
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
          ${img('work-tulip-pillars', '', 'card__img')}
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
      <li><a class="kind" href="${DM}" data-copy="${esc(`${t('idea_hi')} ${k[lang]}`)}" target="_blank" rel="noopener">
        <img class="kind__img" data-own="img/custom/custom-${i+1}.webp" data-px="https://images.pexels.com/photos/${k.px}/pexels-photo-${k.px}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=720&h=900" alt="${k[lang]}" width="720" height="900" loading="lazy" decoding="async">
        <span class="kind__tag">${t('example')}</span>
        <span class="kind__name">${k[lang]}</span>
        <span class="kind__go">${t('ask')} →</span>
      </a></li>`).join('');
    // Свои фото: img/custom/custom-1.jpg … custom-6.jpg. Пока файла нет — показываем пример с Pexels.
    $('#kinds').querySelectorAll('.kind__img').forEach(im => {
      const useExample = () => { im.closest('.kind').classList.add('is-example'); im.src = im.dataset.px; };
      if (ownPhotos[im.dataset.own]) { im.src = ownPhotos[im.dataset.own]; return; }
      if (ownPhotos[im.dataset.own] === false) { useExample(); return; }
      const jpg = im.dataset.own.replace('.webp', '.jpg');
      const has = u => fetch(u, { method: 'HEAD', cache: 'no-cache' }).then(r => r.ok);
      has(im.dataset.own).then(ok => ok ? im.dataset.own : has(jpg).then(ok => ok && jpg))
        .then(u => { ownPhotos[im.dataset.own] = u; u ? (im.src = u) : useExample(); })
        .catch(useExample);
    });
  }


  /* ---------- Вопросы: интерактивный опрос ---------- */
  const QZ_GREET = { az:'Salam, hörmətli müştəri! Bizə müraciət etdiyiniz üçün təşəkkür edirik.', ru:'Здравствуйте, уважаемый клиент! Спасибо, что обратились к нам.', en:'Hello, dear customer! Thank you for reaching out to us.', tr:'Merhaba, değerli müşterimiz! Bize ulaştığınız için teşekkür ederiz.' };
  const QZ = [
    { id:'topic', q:{ az:'Sualınız nə ilə bağlıdır?', ru:'С чем связан ваш вопрос?', en:'What is your question about?', tr:'Sorunuz ne ile ilgili?' }, opts:[
      { i:'gift',  az:'Hazır hədiyyə', ru:'Готовый подарок', en:'Ready-made gift', tr:'Hazır hediye' },
      { i:'spark', az:'Sifarişlə şam', ru:'Свеча на заказ', en:'Custom candle', tr:'Özel sipariş mum' },
      { i:'rings', az:'Toy və nişan', ru:'Свадьба и помолвка', en:'Wedding & engagement', tr:'Düğün ve nişan' },
      { i:'case',  az:'Korporativ hədiyyə', ru:'Корпоративный подарок', en:'Corporate gift', tr:'Kurumsal hediye' },
      { i:'tag',   az:'Qiymət və çatdırılma', ru:'Цена и доставка', en:'Price & delivery', tr:'Fiyat ve teslimat' } ] },
    { id:'size', q:{ az:'Hansı ölçüdə istəyirsiniz?', ru:'Какой размер вы хотите?', en:'What size would you like?', tr:'Hangi boyutu istersiniz?' }, opts:[
      { s:1, az:'Kiçik', ru:'Маленькая', en:'Small', tr:'Küçük' },
      { s:2, az:'Orta', ru:'Средняя', en:'Medium', tr:'Orta' },
      { s:3, az:'Böyük', ru:'Большая', en:'Large', tr:'Büyük' },
      { i:'ask', az:'Bilmirəm, məsləhət verin', ru:'Не знаю, подскажите', en:'Not sure, advise me', tr:'Bilmiyorum, önerin' } ] },
    { id:'qty', q:{ az:'Neçə ədəd?', ru:'Сколько штук?', en:'How many?', tr:'Kaç adet?' }, opts:[
      { n:'1', az:'1', ru:'1', en:'1', tr:'1' }, { n:'2–5', az:'2–5', ru:'2–5', en:'2–5', tr:'2–5' }, { n:'6–20', az:'6–20', ru:'6–20', en:'6–20', tr:'6–20' },
      { n:'21–50', az:'21–50', ru:'21–50', en:'21–50', tr:'21–50' }, { n:'50+', az:'50-dən çox', ru:'Больше 50', en:'More than 50', tr:'50’den fazla' } ] },
    { id:'date', q:{ az:'Hansı tarixə istəyirsiniz?', ru:'К какой дате вам нужно?', en:'By what date do you need it?', tr:'Hangi tarihe istiyorsunuz?' }, date:true, opts:[
      { i:'clock', az:'Bu həftə', ru:'На этой неделе', en:'This week', tr:'Bu hafta' },
      { i:'cal',   az:'1–2 həftəyə', ru:'Через 1–2 недели', en:'In 1–2 weeks', tr:'1–2 hafta içinde' },
      { i:'cal',   az:'Bir aydan sonra', ru:'Через месяц или позже', en:'In a month or later', tr:'Bir ay veya sonra' } ] },
  ];
  const QI = {
    gift:'<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-1.5-3.5-5-3.5-5-1s3 1 5 1c2 0 5 1.5 5-1s-3.5-2.5-5 1"/>',
    spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M18.5 16l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>',
    rings:'<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10 5l2-2 2 2-2 2z"/>',
    case:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
    tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>',
    ask:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5v.7M12 17h.01"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'
  };
  const qIcon = o => o.s
    ? (() => { const w = 4 + o.s*2.4, h = 4 + o.s*4.4, x = 12 - w/2, y = 21.5 - h;
        return `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.4"/><path d="M12 ${y-.6}v-1.6"/><path d="M12 ${y-5.6}c1 1.4 1.5 2.2 1.5 3a1.5 1.5 0 0 1-3 0c0-.8.5-1.6 1.5-3z" class="qz__fl"/></svg>`; })()
    : o.n ? `<span class="qz__num">${o.n}</span>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true">${QI[o.i]}</svg>`;
  let qStep = 0; const qAns = {}; let qDir = 1;
  const MONTHS = { az:'yanvar fevral mart aprel may iyun iyul avqust sentyabr oktyabr noyabr dekabr', ru:'января февраля марта апреля мая июня июля августа сентября октября ноября декабря', en:'January February March April May June July August September October November December', tr:'Ocak Şubat Mart Nisan Mayıs Haziran Temmuz Ağustos Eylül Ekim Kasım Aralık' };
  const fmtDate = iso => { const [y,m,d] = iso.split('-').map(Number); const mn = MONTHS[lang].split(' ')[m-1]; return `${d} ${mn} ${y}`; };
  const qLabel = (s, v) => v === undefined ? '—' : typeof v === 'number' ? s.opts[v][lang] : fmtDate(v.slice(2));
  function renderQuiz(){
    const box = $('#quiz'); if (!box) return;
    const total = QZ.length;
    const bar = `<div class="qz__bar" aria-hidden="true">${QZ.map((s,i)=>`<i class="${i<qStep||qAns[s.id]?'on':''} ${i===qStep?'cur':''}"></i>`).join('')}</div>`;
    let body;
    if (qStep < total){
      const s = QZ[qStep];
      body = `${bar}
        <p class="qz__count">${t('quiz_step')} ${qStep+1} ${t('quiz_of')} ${total}</p>
        <h3 class="qz__q">${s.q[lang]}</h3>
        <div class="qz__opts qz__opts--${s.opts.length}">${s.opts.map((o,i)=>`<button type="button" class="qz__opt ${qAns[s.id]===i?'sel':''}" data-qi="${i}">${qIcon(o)}<span>${o[lang]}</span></button>`).join('')}</div>
        ${s.date ? `<label class="qz__date"><span>${t('quiz_date')}</span><input type="date" id="qzDate" min="${new Date().toISOString().slice(0,10)}"></label>` : ''}
        ${qStep ? `<button type="button" class="qz__back" id="qzBack">← ${t('quiz_back')}</button>` : ''}`;
    } else {
      body = `${bar}
        <h3 class="qz__q">${t('quiz_done')}</h3>
        <ul class="qz__sum">${QZ.map((s,i)=>`<li><span>${s.q[lang]}</span><strong>${esc(qLabel(s, qAns[s.id]))}</strong><button type="button" data-qedit="${i}">${t('quiz_edit')}</button></li>`).join('')}</ul>
        <textarea id="qzWish" rows="2" placeholder="${t('quiz_extra')}"></textarea>
        <div class="qz__end"><button type="button" class="btn btn--gold" id="qzSend">${t('quiz_send')}</button><button type="button" class="btn btn--ghost" id="qzRestart">${t('quiz_restart')}</button></div>`;
    }
    box.innerHTML = `<div class="qz__greet"><svg viewBox="0 0 56 60" aria-hidden="true"><use href="#logo-mark"/></svg><p>${QZ_GREET[lang]}</p></div><div class="qz__card ${qDir>0?'in-r':'in-l'}">${body}</div>`;
  }
  function qNext(val){ qAns[QZ[qStep].id] = val; qDir = 1; setTimeout(()=>{ qStep++; renderQuiz(); }, 220); }
  $('#quiz')?.addEventListener('click', e => {
    const opt = e.target.closest('[data-qi]');
    if (opt){ e.currentTarget.querySelectorAll('.qz__opt').forEach(b=>b.classList.remove('sel')); opt.classList.add('sel'); return qNext(+opt.dataset.qi); }
    if (e.target.closest('#qzBack')){ qDir = -1; qStep--; return renderQuiz(); }
    const ed = e.target.closest('[data-qedit]'); if (ed){ qDir = -1; qStep = +ed.dataset.qedit; return renderQuiz(); }
    if (e.target.closest('#qzRestart')){ Object.keys(qAns).forEach(k=>delete qAns[k]); qDir = -1; qStep = 0; return renderQuiz(); }
    if (e.target.closest('#qzSend')){
      const wish = $('#qzWish').value.trim();
      send([t('quiz_hi'), ...QZ.map(s=>`• ${s.q[lang]} ${qLabel(s, qAns[s.id])}`), ...(wish?['', `${t('quiz_wish')}: ${wish}`]:[])].join('\n'));
    }
  });
  $('#quiz')?.addEventListener('change', e => {
    if (e.target.id === 'qzDate' && e.target.value){
      qNext('d:' + e.target.value);
    }
  });

  /* ---------- Конструктор свечи ---------- */
  const cbS = { shape:'pillar', color:'milk', scent:'vanilla', text:'', pack:'ribbon', qty:1, occ:null };
  const hexRgb = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
  const mix = (h, to, a) => { const A = hexRgb(h), B = hexRgb(to); return '#' + A.map((v,i)=>Math.round(v+(B[i]-v)*a).toString(16).padStart(2,'0')).join(''); };
  const lum = h => { const [r,g,b] = hexRgb(h); return (r*.299+g*.587+b*.114)/255; };
  const svgEsc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const petal = (x, y, w, h, r, fill, stroke) => `<path d="M0 0C${-w} ${-h*.18} ${-w*.92} ${-h} 0 ${-h}C${w*.92} ${-h} ${w} ${-h*.18} 0 0Z" transform="translate(${x} ${y}) rotate(${r})" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
  // Каждая форма: тело свечи, где фитиль, где крепить бант, правый край
  function cbShape(id, c){
    const l = mix(c,'#ffffff',.38), d = mix(c,'#000000',.3), s = mix(c,'#000000',.16);
    if (id === 'pillar') return { top:150, bow:292, band:[106,214], edge:214, body:`
      <path d="M106 150a54 11 0 0 1 108 0V320a54 11 0 0 1-108 0Z" fill="${c}"/>
      <path d="M106 150a54 11 0 0 1 108 0V320a54 11 0 0 1-108 0Z" fill="url(#cb-shade)"/>
      <ellipse cx="160" cy="150" rx="54" ry="11" fill="${l}"/><ellipse cx="160" cy="151.5" rx="40" ry="7" fill="${d}" opacity=".18"/>` };
    if (id === 'bubble') {
      const ball = (x,y,r,dim) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#cb-ball)"/>${dim?`<circle cx="${x}" cy="${y}" r="${r}" fill="#000" opacity="${dim}"/>`:''}`;
      let b = [110,160,210].map(x => ball(x,184,23,.16)).join('');
      [204,252,300].forEach(y => { b += [110,160,210].map(x => ball(x,y,26.5,0)).join(''); });
      return { top:172, bow:300, edge:236, body:b };
    }
    if (id === 'rose') {
      let b = '';
      const p1 = mix(c,'#000000',.13), p2 = mix(c,'#000000',.06), ps = mix(c,'#000000',.24);
      [-62,-34,34,62].forEach(r => b += petal(160,324,36,104,r,p1,ps));
      [-46,-16,16,46].forEach(r => b += petal(160,324,38,96,r,p2,ps));
      b += petal(160,324,34,112,0,c,s);
      [-28,28].forEach(r => b += petal(160,326,44,80,r,c,s));
      b += `<path d="M160 326C104 312 108 258 126 250c14 22 34 30 34 30s20-8 34-30c18 8 22 62-34 76z" fill="${l}" stroke="${s}" stroke-width="1"/>
        <ellipse cx="160" cy="236" rx="24" ry="10" fill="${c}" stroke="${s}" stroke-width="1"/>
        <path d="M146 237c2-6 22-7 26-1M152 239c2-3 10-3 12 0" fill="none" stroke="${d}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
        <path d="M160 326C104 312 108 258 126 250c14 22 34 30 34 30s20-8 34-30c18 8 22 62-34 76z" fill="url(#cb-shade)" opacity=".7"/>`;
      return { top:234, bow:310, edge:236, body:b };
    }
    if (id === 'heart') {
      const p = 'M160 324C92 282 64 238 74 202c9-32 58-40 86-6 28-34 77-26 86 6 10 36-18 80-86 122Z';
      return { top:194, bow:300, edge:246, body:`<path d="${p}" fill="${c}"/><path d="${p}" fill="url(#cb-shade)"/>
        <path d="M160 196c-6 40-4 90 0 128" stroke="${d}" stroke-width="1.4" fill="none" opacity=".35"/>
        <ellipse cx="114" cy="214" rx="20" ry="9" transform="rotate(-32 114 214)" fill="#fff" opacity=".28"/>` };
    }
    if (id === 'tree') {
      let b = `<ellipse cx="160" cy="324" rx="44" ry="8" fill="${d}"/>`;
      for (let i = 0; i < 4; i++){
        const yb = 320 - i*46, yt = yb - (i === 3 ? 74 : 64), hw = 70 - i*14, n = 4, seg = 2*hw/n;
        let p = `M160 ${yt}L${160+hw} ${yb}`;
        for (let k = 0; k < n; k++) p += `a${seg/2} ${seg/2.6} 0 0 1 ${-seg} 0`;
        p += 'Z';
        b += `<path d="${p}" fill="${c}"/><path d="${p}" fill="url(#cb-shade)"/><path d="M160 ${yt+8}L${160+hw*.55} ${yb-10}" stroke="${l}" stroke-width="1.6" opacity=".45" fill="none"/>`;
      }
      return { top:112, bow:298, edge:230, body:b };
    }
    // jar
    return { top:206, bow:186, band:[104,216], edge:216, jar:true, body:`
      <path d="M108 206V314q0 12 12 12h80q12 0 12-12V206Z" fill="${c}"/>
      <path d="M108 206V314q0 12 12 12h80q12 0 12-12V206Z" fill="url(#cb-shade)" opacity=".8"/>
      <ellipse cx="160" cy="206" rx="52" ry="7" fill="${l}"/>
      <path d="M104 176V316q0 14 14 14h84q14 0 14-14V176" fill="rgba(255,255,255,.28)" stroke="rgba(110,90,50,.45)" stroke-width="2"/>
      <ellipse cx="160" cy="176" rx="56" ry="8" fill="rgba(255,255,255,.35)" stroke="rgba(110,90,50,.45)" stroke-width="2"/>
      <rect x="112" y="186" width="7" height="128" rx="3.5" fill="#fff" opacity=".55"/>` };
  }
  const CB_RIB = '#b39a57', CB_RIB_D = '#8a7334';
  const bow = (x, y, k=1) => `<g transform="translate(${x} ${y}) scale(${k})">
      <path d="M-3 4l-14 30 8-3 5 7 6-30zM3 4l14 30-8-3-5 7-6-30z" fill="${CB_RIB_D}"/>
      <path d="M0 0C-10-14-34-18-34-4S-12 8 0 0zM0 0C10-14 34-18 34-4S12 8 0 0z" fill="${CB_RIB}" stroke="${CB_RIB_D}" stroke-width="1.2"/>
      <path d="M-6-3c-8-4-16-5-20-2M6-3c8-4 16-5 20-2" stroke="#fff" stroke-width="1.4" opacity=".4" fill="none"/>
      <rect x="-6" y="-6" width="12" height="12" rx="4" fill="${CB_RIB_D}"/></g>`;
  // Текст: одна или две строки, размер подбираем под ширину
  function fitText(txt, w, maxSize){
    let lines = [txt];
    if (txt.length > 13 && txt.includes(' ')){
      const mid = txt.length/2; let best = -1;
      [...txt].forEach((ch,i) => { if (ch === ' ' && (best < 0 || Math.abs(i-mid) < Math.abs(best-mid))) best = i; });
      lines = [txt.slice(0,best), txt.slice(best+1)];
    }
    const longest = Math.max(...lines.map(s => s.length));
    return { lines, size: Math.min(maxSize, w / (longest * .5)) };
  }
  const textBlock = (txt, x, y, w, maxSize, color) => {
    const { lines, size } = fitText(txt, w, maxSize), lh = size * 1.05, y0 = y - (lines.length-1)*lh/2;
    return `<text x="${x}" y="${y0}" text-anchor="middle" dominant-baseline="central" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-weight="600" font-size="${size.toFixed(1)}" fill="${color}">${lines.map((s,i)=>`<tspan x="${x}" dy="${i?lh:0}">${svgEsc(s)}</tspan>`).join('')}</text>`;
  };
  function cbSvg(st, mini){
    const col = CB_COLORS.find(c => c.id === st.color).hex, sc = CB_SCENTS.find(s => s.id === st.scent);
    const sh = cbShape(st.shape, mini ? '#e6d8bf' : col);
    const defs = `<defs>
      <linearGradient id="cb-shade${mini?'-'+st.shape:''}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".26"/><stop offset=".3" stop-color="#fff" stop-opacity=".22"/><stop offset=".46" stop-color="#fff" stop-opacity=".04"/><stop offset=".78" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient>
      <radialGradient id="cb-ball${mini?'-'+st.shape:''}" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="${mix(mini?'#e6d8bf':col,'#ffffff',.45)}"/><stop offset=".55" stop-color="${mini?'#e6d8bf':col}"/><stop offset="1" stop-color="${mix(mini?'#e6d8bf':col,'#000000',.32)}"/></radialGradient>
      ${mini ? '' : `<radialGradient id="cb-glow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset=".45" stop-color="#ffd98a" stop-opacity=".22"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
      <linearGradient id="cb-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".55" stop-color="#f3a640"/><stop offset="1" stop-color="#d8662a"/></linearGradient>
      <radialGradient id="cb-floor"><stop offset="0" stop-color="#5a4320" stop-opacity=".28"/><stop offset="1" stop-color="#5a4320" stop-opacity="0"/></radialGradient>`}
    </defs>`;
    let body = sh.body;
    if (mini) { body = body.replaceAll('url(#cb-shade)', `url(#cb-shade-${st.shape})`).replaceAll('url(#cb-ball)', `url(#cb-ball-${st.shape})`);
      return `<svg viewBox="50 96 220 240" aria-hidden="true">${defs}${body}<path d="M160 ${sh.top}v-10" stroke="#6b5a1f" stroke-width="3" stroke-linecap="round"/></svg>`; }
    const x = 160, y = sh.top, txt = st.text.trim();
    const wisps = sc.n ? [0,1,2].map(i => `<circle class="cb__wisp" style="animation-delay:${i*1.3}s" cx="${x + (i-1)*10}" cy="${y-50}" r="${9+i*3}" fill="${sc.c}"/>`).join('') : '';
    const flame = `<circle class="fl-glow" cx="${x}" cy="${y-28}" r="56" fill="url(#cb-glow)"/>${wisps}
      <path d="M${x} ${y}v-13" stroke="#3a2e1c" stroke-width="2.4" stroke-linecap="round"/>
      <g class="fl"><path d="M${x} ${y-50}c8.5 11.5 12.6 18.4 12.6 25.6a12.6 12.6 0 0 1-25.2 0c0-7.2 4.1-14.1 12.6-25.6z" fill="url(#cb-fl)"/><path class="fl-core" d="M${x} ${y-32}c3.6 5 5.4 8 5.4 10.9a5.4 5.4 0 0 1-10.8 0c0-2.9 1.8-5.9 5.4-10.9z" fill="#fffaf0" opacity=".92"/></g>`;
    let before = '', after = '';
    const box = st.pack === 'box';
    if (box) before += `<path d="M78 270H242L258 288H62Z" fill="#cdb98c"/><path d="M78 270H242L258 288H62Z" fill="#000" opacity=".12"/>`;
    if (st.pack === 'ribbon') {
      if (sh.band) after += `<path d="M${sh.band[0]} ${sh.bow-6}q${(sh.band[1]-sh.band[0])/2} 9 ${sh.band[1]-sh.band[0]} 0v11q${-(sh.band[1]-sh.band[0])/2} 9 ${-(sh.band[1]-sh.band[0])} 0z" fill="${CB_RIB}"/>`;
      after += bow(sh.jar ? 160 : 160, sh.bow, sh.jar ? .9 : 1);
    }
    if (sh.jar) after += `<rect x="120" y="214" width="80" height="64" rx="5" fill="#fbf6ec" stroke="#cdbb93"/>
      <text x="160" y="228" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-size="7" letter-spacing="2" fill="#6b5a1f">AROMA CANDLE</text>
      <path d="M140 235h40" stroke="#cdbb93"/>
      ${textBlock(txt || sc[lang] || '', 160, 256, 72, 13, '#3b3020')}`;
    if (box) after += `<rect x="62" y="288" width="196" height="46" rx="3" fill="#efe3cb"/><rect x="62" y="288" width="196" height="46" rx="3" fill="url(#cb-shade)" opacity=".5"/>
      <rect x="214" y="288" width="12" height="46" fill="${CB_RIB}"/>${bow(220, 296, .8)}
      ${txt && !sh.jar ? textBlock(txt, 136, 312, 130, 17, '#4a3d1e') : `<text x="136" y="315" text-anchor="middle" font-family="Cinzel, Georgia, serif" font-size="10" letter-spacing="3" fill="#6b5a1f">AROMA CANDLE</text>`}`;
    else if (txt && !sh.jar) after += `<g transform="translate(${Math.min(sh.edge - 26, 214)} 292) rotate(-7)">
        <path d="M-34 -16q0-4 4-4h86q4 0 4 4v32q0 4-4 4h-86q-4 0-4-4z" fill="#f6ecd6" stroke="#c9b27e"/>
        <circle cx="-25" cy="0" r="3.2" fill="#fff" stroke="#c9b27e"/>
        ${textBlock(txt, 18, 0, 66, 15, '#3b3020')}</g>`;
    return `<svg viewBox="0 0 320 380" role="img" aria-label="${esc(t('cb_preview'))}">${defs}
      <ellipse cx="160" cy="334" rx="${box ? 120 : 92}" ry="12" fill="url(#cb-floor)"/>
      ${before}<g class="cb__candle">${body}</g>${flame}${after}</svg>`;
  }
  const cbName = (arr, id) => arr.find(x => x.id === id)[lang];
  function cbMessage(){
    const sc = CB_SCENTS.find(s => s.id === cbS.scent), txt = cbS.text.trim();
    const rows = [t('cb_hi'),
      `${t('cb_shape')}: ${cbName(CB_SHAPES, cbS.shape)}`,
      `${t('cb_color')}: ${cbName(CB_COLORS, cbS.color)}`,
      `${t('cb_scent')}: ${sc[lang]}`,
      `${t('cb_text')}: ${txt ? `«${txt}»` : t('cb_none')}`,
      `${t('cb_pack')}: ${cbName(CB_PACKS, cbS.pack)}`,
      `${t('cb_qty')}: ${cbS.qty} ${t('pcs')}`];
    if (cbS.occ) rows.push(`${t('cb_for')}: ${OCC.find(o => o.id === cbS.occ)[lang]}`);
    return rows.join('\n');
  }
  function renderBuilder(){
    const box = $('#cb'); if (!box) return;
    const grp = (n, key, inner, extra='') => `<div class="cb__grp" role="group" aria-labelledby="cbL-${key}"><p class="cb__legend" id="cbL-${key}"><b>${n}</b>${t('cb_'+key)}<span class="cb__val" data-val="${key}"></span></p>${inner}${extra}</div>`;
    box.innerHTML = `
      <div class="cb__stage"><div class="cb__art" id="cbArt"></div>
        <p class="cb__notes" id="cbNotes"></p>
        <p class="cb__fine">${t('cb_note')}</p></div>
      <div class="cb__panel">
        ${grp(1,'shape', `<div class="cb__shapes">${CB_SHAPES.map(s => `<button type="button" class="cb__shp" data-k="shape" data-v="${s.id}">${cbSvg({ ...cbS, shape:s.id }, true)}<span>${s[lang]}</span></button>`).join('')}</div>`)}
        ${grp(2,'color', `<div class="cb__colors">${CB_COLORS.map(c => `<button type="button" class="cb__sw" data-k="color" data-v="${c.id}" style="--c:${c.hex}" aria-label="${c[lang]}" title="${c[lang]}"></button>`).join('')}</div>`)}
        ${grp(3,'scent', `<div class="cb__scents">${CB_SCENTS.map(s => `<button type="button" class="cb__chip" data-k="scent" data-v="${s.id}" style="--c:${s.c}"><i aria-hidden="true"></i>${s[lang]}</button>`).join('')}</div>`)}
        ${grp(4,'text', `<input class="cb__input" id="cbText" type="text" maxlength="24" autocomplete="off" placeholder="${esc(t('cb_text_ph'))}" aria-labelledby="cbL-text" value="${esc(cbS.text)}"><p class="cb__hint">${t('cb_text_hint')}</p>`)}
        ${grp(5,'pack', `<div class="cb__packs">${CB_PACKS.map(p => `<button type="button" class="cb__chip cb__chip--plain" data-k="pack" data-v="${p.id}">${p[lang]}</button>`).join('')}</div>`)}
        <div class="cb__end">
          <div class="qty cb__qty" aria-label="${t('cb_qty')}"><button type="button" data-cbq="-1" aria-label="${t('minus')}">−</button><span id="cbQty">${cbS.qty}</span><button type="button" data-cbq="1" aria-label="${t('plus')}">+</button></div>
          <button type="button" class="btn btn--gold" id="cbSend">${t('cb_send')}</button>
          <button type="button" class="cb__reset" id="cbReset">${t('cb_reset')}</button>
        </div>
      </div>`;
    updateBuilder();
  }
  function updateBuilder(){
    const box = $('#cb'); if (!box) return;
    $('#cbArt').innerHTML = cbSvg(cbS);
    box.querySelectorAll('[data-k]').forEach(b => { const on = cbS[b.dataset.k] === b.dataset.v; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
    const sc = CB_SCENTS.find(s => s.id === cbS.scent);
    box.querySelector('[data-val="shape"]').textContent = cbName(CB_SHAPES, cbS.shape);
    box.querySelector('[data-val="color"]').textContent = cbName(CB_COLORS, cbS.color);
    box.querySelector('[data-val="scent"]').textContent = sc.n ? sc.n[lang] : '';
    box.querySelector('[data-val="pack"]').textContent = '';
    $('#cbNotes').innerHTML = `<span style="--c:${sc.c}"></span>${sc[lang]}${sc.n ? ` <em>${t('cb_notes')}: ${sc.n[lang]}</em>` : ''}`;
    $('#cbQty').textContent = cbS.qty;
  }
  $('#cb')?.addEventListener('click', e => {
    const o = e.target.closest('[data-k]'); if (o){ cbS[o.dataset.k] = o.dataset.v; return updateBuilder(); }
    const q = e.target.closest('[data-cbq]'); if (q){ cbS.qty = Math.max(1, Math.min(999, cbS.qty + +q.dataset.cbq)); return updateBuilder(); }
    if (e.target.closest('#cbSend')) return send(cbMessage());
    if (e.target.closest('#cbReset')){ Object.assign(cbS, { shape:'pillar', color:'milk', scent:'vanilla', text:'', pack:'ribbon', qty:1, occ:null }); return renderBuilder(); }
  });
  $('#cb')?.addEventListener('input', e => { if (e.target.id === 'cbText'){ cbS.text = e.target.value; $('#cbArt').innerHTML = cbSvg(cbS); } });

  /* ---------- Подбор по поводу ---------- */
  const GAL_FIRST = 10; // сколько работ видно до кнопки «Показать все»
  let galOcc = 'all', galAll = false;
  function renderOcc(){
    const box = $('#occ'); if (!box) return;
    const cnt = id => GAL.filter(g => g.o.split(' ').includes(id)).length;
    const cur = OCC.find(o => o.id === galOcc);
    box.innerHTML = `<p class="occ__label">${t('oc_label')}</p>
      <div class="occ__chips" role="group" aria-label="${esc(t('oc_label'))}">
        <button type="button" class="occ__chip" data-occ="all" aria-pressed="${galOcc==='all'}">${t('oc_all')}<small>${GAL.length}</small></button>
        ${OCC.map(o => `<button type="button" class="occ__chip" data-occ="${o.id}" aria-pressed="${galOcc===o.id}"><svg viewBox="0 0 24 24" aria-hidden="true">${OC_ICON[o.i]}</svg>${o[lang]}<small>${cnt(o.id)}</small></button>`).join('')}
      </div>
      ${cur ? `<div class="occ__tip"><p>${cur.tip[lang]}</p><div class="occ__btns">
        <button type="button" class="btn btn--gold" data-occbuild="${cur.id}">${t('oc_build')}</button>
        <a class="btn btn--ghost" href="${DM}" target="_blank" rel="noopener" data-copy="${esc(`${t('oc_hi')} ${cur[lang]}`)}">${t('oc_ask')}</a></div></div>` : ''}`;
  }
  function setOcc(id){
    galOcc = id; renderOcc(); renderGallery();
    $('#gal').classList.remove('gal--in'); void $('#gal').offsetWidth; $('#gal').classList.add('gal--in');
  }
  $('#occ')?.addEventListener('click', e => {
    const c = e.target.closest('[data-occ]'); if (c) return setOcc(c.dataset.occ);
    const b = e.target.closest('[data-occbuild]'); if (b){
      const o = OCC.find(x => x.id === b.dataset.occbuild), p = o.preset;
      Object.assign(cbS, { shape:p.shape, color:p.color, scent:p.scent, pack:p.pack, text:p.text[lang], occ:o.id });
      renderBuilder(); $('#builder').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  });
  // Полоса поводов под первым экраном ведёт к подходящим работам
  document.querySelectorAll('.occasions [data-occ]').forEach(a => a.addEventListener('click', () => setOcc(a.dataset.occ)));

  /* ---------- Галерея ---------- */
  function renderGallery(){
    // Сначала работы, для которых этот повод главный
    const rank = g => g.o.split(' ').indexOf(galOcc);
    const list = galOcc === 'all' ? GAL : GAL.filter(g => rank(g) >= 0).sort((a,b) => rank(a) - rank(b));
    // В подборке первая работа крупная, остальные обычные, чтобы сетка не рвалась
    const cls = (g, i) => galOcc === 'all' ? g.c : i === 0 ? 'big' : g.c === 'wide' ? 'wide' : '';
    const short = galOcc === 'all' && !galAll && list.length > GAL_FIRST;
    $('#galMore').hidden = !short;
    $('#gal').innerHTML = (short ? list.slice(0, GAL_FIRST) : list).map((g,i) => `
      <button class="gal__item ${cls(g,i) ? 'gal__item--'+cls(g,i) : ''}" data-photo="${g.n}" aria-label="${t('photo')} ${i+1}">${img(g.n, `${t('gal_title')} ${i+1}`)}</button>`).join('');
  }
  $('#galMore').addEventListener('click', () => {
    galAll = true; renderGallery();
    $('#gal').children[GAL_FIRST]?.focus({ preventScroll:true });
  });
  $('#gal').addEventListener('click', e => {
    const b = e.target.closest('[data-photo]'); if (!b) return;
    $('#modalBody').innerHTML = `<div class="photo-view">${img(b.dataset.photo, t('gal_title'), '', true)}</div>`;
    modal.classList.add('modal--photo'); modal.removeAttribute('aria-labelledby'); modal.showModal();
  });

  /* ---------- Instagram: последние посты ----------
     data/instagram.json раз в несколько часов обновляет GitHub Action (.github/workflows/instagram.yml).
     Нет файла или постов — блок просто остаётся как был. */
  let IG = null;
  const IG_ICON = {
    reel:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3.5 8.5h17M8 3.5l3 5M14 3.5l3 5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 12v5l4.4-2.5z" fill="currentColor"/></svg>',
    carousel:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="13" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M4 15.5V6.6A2.6 2.6 0 0 1 6.6 4h8.9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
  };
  IG_ICON.video = IG_ICON.reel;
  const igDate = d => { const x = new Date(d); return isNaN(x) ? '' : `${x.getDate()} ${MONTHS[lang].split(' ')[x.getMonth()]}`; };
  function renderIg(){
    const box = $('#igFeed'); if (!box || !IG?.posts?.length) return;
    // Обложки видео часто смазаны: если фото хватает, показываем только фото
    const photos = IG.posts.filter(p => !IG_ICON[p.type] || p.type === 'carousel');
    const posts = (photos.length >= 4 ? photos : IG.posts).slice(0, 6);
    $('#igGrid').style.setProperty('--n', posts.length);
    $('#igGrid').innerHTML = posts.map((p,i) => `
      <a class="igpost" href="${esc(p.link)}" target="_blank" rel="noopener" style="--i:${i}" aria-label="${esc(t('ig_open'))}${p.caption ? ': ' + esc(p.caption) : ''}">
        <img src="${esc(p.img)}" alt="${esc(p.alt || p.caption || '')}" loading="lazy" decoding="async"${p.w ? ` width="${p.w}" height="${p.h}"` : ''}>
        ${IG_ICON[p.type] ? `<span class="igpost__type">${IG_ICON[p.type]}</span>` : ''}
        <span class="igpost__over">
          ${p.caption ? `<span class="igpost__cap">${esc(p.caption)}</span>` : ''}
          <span class="igpost__date">${igDate(p.date)}</span>
        </span>
      </a>`).join('');
    box.hidden = false;
  }
  if ($('#igFeed')) {
    fetch('data/instagram.json?d=' + new Date().toISOString().slice(0,13), { cache:'no-cache' })
      .then(r => r.ok ? r.json() : null)
      .then(d => { IG = d; renderIg(); requestAnimationFrame(() => $('#igFeed')?.classList.add('igfeed--in')); })
      .catch(() => {});
  }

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
        <a class="modal__ask" href="${DM}" data-copy="${esc(`${t('ask_hi')} ${p.name[lang]}`)}" target="_blank" rel="noopener">${t('wa_ask')} →</a>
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
    send(text);
  });

  /* ---------- Меню на телефоне ---------- */
  const burger = $('#burger'), nav = $('#nav');
  const setMenu = open => { nav.classList.toggle('nav--open', open); burger.setAttribute('aria-expanded', String(open)); };
  burger.addEventListener('click', e => { e.stopPropagation(); setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  document.addEventListener('click', e => { if (e.target.closest('.nav a') || !e.target.closest('.nav')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); } });

  /* Плавающая кнопка прячется там, где закрывала бы варианты выбора или дублировала кнопки Instagram */
  if ('IntersectionObserver' in window) {
    const inView = new Set();
    const io = new IntersectionObserver(es => {
      es.forEach(e => e.isIntersecting ? inView.add(e.target) : inView.delete(e.target));
      $('#waFloat').classList.toggle('is-off', inView.size > 0);
    }, { rootMargin:'-55% 0px 0px 0px' });
    ['#hero', '#builder', '#faq', '#contact'].forEach(s => io.observe($(s)));
  }

  /* ---------- Уведомление ---------- */
  let tt;
  function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>el.classList.remove('show'), 2200); }

  applyLang();
})();
