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
      gal_eyebrow:'Из нашего Instagram', gal_title:'Наши работы', gal_lead:'Свечи ручной работы Aroma Candle: бабочки, бордовая коллекция, новогодние домики и подарочные наборы. Больше — в @aroma_candle.az.', photo:'Фото',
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
      gal_eyebrow:'Instagram-ımızdan', gal_title:'İşlərimiz', gal_lead:'Aroma Candle əl işi şamları: kəpənəklər, bordo kolleksiya, Yeni il evcikləri və hədiyyə dəstləri. Daha çoxu — @aroma_candle.az-da.', photo:'Şəkil',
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
    { id:'roses', px:37935210, by:'Katerina Makhtadui', ru:'Свечи-розы', az:'Qızılgül şamlar', en:'Rose candles', tr:'Gül mumlar' },
    { id:'bowl', px:34678549, by:'Fahad Puthawala', ru:'Цветы из воска в чаше', az:'Qabda mum çiçəklər', en:'Wax flowers in a bowl', tr:'Kasede mum çiçekler' },
    { id:'peonies', px:20667239, by:'Ali Yilmaz', ru:'Пионы и свечи-десерты', az:'Pionlar və desert şamlar', en:'Peonies & dessert candles', tr:'Şakayıklar ve tatlı mumlar' },
    { id:'decor', px:11637590, by:'Tetiana Dubik', ru:'Свеча с цветочным декором', az:'Çiçək dekorlu şam', en:'Candle with floral decor', tr:'Çiçek süslemeli mum' },
    { id:'garden', px:34416863, by:'Rumeysa Sürücüoğlu', ru:'Сад из свечей в кашпо', az:'Dibçəkdə şam bağı', en:'Candle garden in a pot', tr:'Saksıda mum bahçesi' },
  ];
  // Наши работы: фото из Instagram aroma_candle.az (присланы Фархадом) + кадры из видео
  const GAL = [
    { n:'work-xmas-tree-bell', c:'big' }, { n:'work-rose' }, { n:'work-flower-bouquet' }, { n:'work-bubbles' }, { n:'work-bear-bunny' },
    { n:'work-mother', c:'big gal__item--right' }, { n:'work-butterflies' }, { n:'work-burgundy' }, { n:'work-bouquet' }, { n:'work-xmas-houses' },
    { n:'work-jar', c:'wide' }, { n:'work-tulip-pillars' }, { n:'work-trees' },
    { n:'favor-rows' }, { n:'xmas-table' }, { n:'xmas-open' }, { n:'favor-hand' },
  ];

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
    renderGrid(); renderKinds(); renderQuiz(); renderGallery(); renderIg(); renderCart(); updateVideoLabels();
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
      <li><a class="kind" href="${DM}" data-copy="${esc(`${t('idea_hi')} ${k[lang]}`)}" target="_blank" rel="noopener">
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
        <div class="qz__opts">${s.opts.map((o,i)=>`<button type="button" class="qz__opt ${qAns[s.id]===i?'sel':''}" data-qi="${i}">${qIcon(o)}<span>${o[lang]}</span></button>`).join('')}</div>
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

  /* ---------- Галерея ---------- */
  function renderGallery(){
    $('#gal').innerHTML = GAL.map((g,i) => `
      <button class="gal__item ${g.c ? 'gal__item--'+g.c : ''}" data-photo="${g.n}" aria-label="${t('photo')} ${i+1}">${img(g.n, `${t('gal_title')} ${i+1}`)}</button>`).join('');
  }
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
  const igDate = d => { try { return new Intl.DateTimeFormat(lang, { day:'numeric', month:'long' }).format(new Date(d)); } catch { return ''; } };
  function renderIg(){
    const box = $('#igFeed'); if (!box || !IG?.posts?.length) return;
    const posts = IG.posts.slice(0, 6);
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

  /* ---------- Форма связи ---------- */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const text = `${t('msg_hi')} ${f.get('name')}. ${t('msg_phone')}: ${f.get('phone')}.\n${f.get('msg')||''}`;
    send(text);
  });

  /* ---------- Уведомление ---------- */
  let tt;
  function toast(msg){ const el = $('#toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(()=>el.classList.remove('show'), 2200); }

  applyLang();
})();
