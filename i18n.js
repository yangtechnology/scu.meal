// =========================================================================
// MealFlow v26.26 — 結構化 8 語系精準翻譯核心引擎
// (zh-TW / en / ja / ko / fr / ms / vi / id)
// 保留 t(zh, en, ja, ko) 向下相容，並以 EXTRA_UI_LOCALES 與動態樣式支援 fr/ms/vi/id！
// =========================================================================

const SUPPORTED_APP_LANGS = ['zh-TW', 'en', 'ja', 'ko', 'fr', 'ms', 'vi', 'id'];
const EXTRA_APP_LANGS = ['fr', 'ms', 'vi', 'id'];

function getCurrentAppLang() {
  try {
    if (typeof state !== 'undefined' && state && state.lang) return state.lang;
    return localStorage.getItem('mealflow_lang') || 'zh-TW';
  } catch (e) {
    return 'zh-TW';
  }
}

// 4 種新增外語的學生端完整 UI 精準查表（法文 fr / 馬來文 ms / 越南文 vi / 印尼文 id）
const EXTRA_UI_LOCALES = {
  fr: {
    // 頂部導覽與大廳
    '系統入口導覽': 'Portail',
    '線上點餐系統': 'Commande en ligne',
    '店家櫃檯收銀與營運中心': 'POS & Gestion magasin',
    '訂單專屬追蹤憑證': 'Ticket de retrait',
    '顧客即時取餐叫號大螢幕看板': 'Écran d’appel en direct',
    '我的訂單 / 查單': 'Mes commandes',
    '我的訂單': 'Mes commandes',
    '綁定取餐通知': 'Alertes retrait',
    '綁定通知': 'Alertes',
    '已同步': 'Synchronisé',
    '同步中...': 'Synchronisation...',
    '連線中': 'Connexion...',
    '離線模式': 'Hors ligne',
    '同步失敗(點此重試)': 'Échec sync (Réessayer)',
    '最後同步時間': 'Dernière sync',
    '雙溪校區': 'Campus Waishuangxi',
    '城中校區': 'Campus Centre-ville',
    '全部櫃位': 'Tous',
    '免排隊': 'Rapide',
    '離峰優惠': 'Offres',
    '查單': 'Suivi',
    '選餐助手': 'Conseiller IA',
    '叫號看板': 'Écran d’appel',
    '學生掃碼點餐入口': 'Commande mobile étudiant',
    '學生掃碼點餐端': 'Commande mobile étudiant',
    '進入學生掃碼點餐 ➔': 'Commander maintenant ➔',
    '商用全螢幕平板收銀': 'Caisse POS tablette',
    '進入店家營運中心 ➔': 'Ouvrir le POS ➔',
    '開啟電視投屏大看板 ➔': 'Ouvrir l’écran TV ➔',
    // 餐廳與菜單
    '全部': 'Tout',
    '搜尋餐點名稱或分類...': 'Rechercher un plat ou une catégorie...',
    '搜尋餐點': 'Rechercher',
    '關閉搜尋': 'Fermer',
    '顯示全部餐點': 'Voir tout le menu',
    '此餐廳目前尚無供應品項': 'Aucun plat disponible pour le moment',
    '目前無符合篩選條件的餐廳': 'Aucun restaurant correspondant',
    '人氣必點': 'Les plus populaires',
    '今日推薦': 'Choix du jour',
    '常點快選': 'Recommander vite',
    'AI 選餐助手': 'Conseiller IA',
    'AI 預估依據': 'Base IA',
    '動態候餐時間・可解釋 AI 依據': 'Temps d’attente · Explication IA',
    '即時廚房負荷': 'Charge cuisine',
    '單位': 'unités',
    '負載': 'Charge',
    '計算模型': 'Modèle de calcul',
    '實測自我校正': 'Auto-calibration',
    '依即時爐上單品複雜度與消化速率即時推算': 'Calculé en temps réel selon la complexité des plats et le débit de cuisine',
    '趙班長海苔飯捲': 'Kimbap Capt. Zhao',
    '人氣飯捲・抓餅輕食': 'Kimbap & Crêpes croustillantes',
    '返回餐廳列表': 'Restaurants',
    '專屬門市掃碼點餐': 'Commande sur place',
    '組合優惠：': 'Menus promo : ',
    '離峰優惠：': 'Offre : ',
    '午休': 'Pause',
    '營業中': 'Ouvert',
    '正常營業中': 'Ouvert',
    '暫停營業': 'Fermé temp.',
    '暫停營業中': 'Magasin en pause',
    '本店暫停營業中': 'Magasin en pause',
    '今日公休 (可預訂)': 'Repos (Précommande)',
    '今日已打烊 (可預訂)': 'Fermé (Précommande)',
    '今日已打烊': 'Fermé',
    '開放預訂取餐': 'Précommande ouverte',
    '暫停點餐與預訂': 'Commandes en pause',
    '本店目前暫停營業中（暫停現場點餐與預訂服務），僅供瀏覽菜單。': 'Ce comptoir est temporairement fermé. Menu en consultation uniquement.',
    '目前已打烊／非立即出餐時段，可加入購物車選擇「預訂取餐」': 'Fermé pour retrait immédiat. Vous pouvez précommander pour un créneau ultérieur !',
    '＋ 加入': '+ Ajouter',
    '加入': 'Ajouter',
    '＋ 再選一份': '+ Ajouter un autre',
    '選規格': 'Options',
    '已售罄': 'Épuisé',
    '售罄': 'Épuisé',
    '本日售完': 'Épuisé aujourd’hui',
    '本日已售完': 'Épuisé aujourd’hui',
    '長期缺貨': 'Rupture de stock',
    '暫停點餐': 'Indisponible',
    '今日限量已售罄（明日自動補貨）': 'Quota journalier épuisé (retour demain)',
    '暫時缺貨（待廠商補貨）': 'Temporairement en rupture de stock',
    '改點他店 ➔': 'Changer ➔',
    '尖峰排隊偵測・智慧分流建議': 'Alerte file d’attente',
    '領優惠免排隊點餐 ➔': 'Commander maintenant ➔',
    // 分類與常見客製詞彙
    '飯捲類': 'Kimbap & Rouleaux',
    '海苔飯捲類': 'Kimbap',
    '蔥抓餅類': 'Crêpes à l’oignon',
    '抓餅類': 'Crêpes à l’oignon',
    '酥炸類': 'Fritures croustillantes',
    '炸物類': 'Fritures',
    '點心類': 'Encas',
    '湯品類': 'Soupes',
    '湯類': 'Soupes',
    '飲品類': 'Boissons',
    '飲料類': 'Boissons',
    '飲料': 'Boissons',
    '飲品': 'Boissons',
    '冷飲類': 'Boissons froides',
    '熱飲類': 'Boissons chaudes',
    '茶飲類': 'Thés',
    '咖啡類': 'Cafés',
    '麵類': 'Nouilles',
    '麵食類': 'Nouilles',
    '飯類': 'Plats de riz',
    '便當類': 'Bentos',
    '主餐類': 'Plats principaux',
    '主食類': 'Plats principaux',
    '套餐類': 'Menus complets',
    '小菜類': 'Accompagnements',
    '單點': 'À la carte',
    '單點類': 'À la carte',
    '加點類': 'Suppléments',
    '輕食類': 'Plats légers',
    '素食類': 'Végétarien',
    '其他': 'Autres',
    '招牌主餐': 'Plats signature',
    '主廚推薦': 'Choix du chef',
    '必點人氣': 'Populaire',
    '招牌必點': 'Signature',
    '新上市': 'Nouveau',
    '限定': 'Limité',
    '人氣加料': 'Suppléments',
    '加料': 'Suppléments',
    '客製': 'Personnaliser',
    '辣度選擇': 'Niveau d’épices',
    '不辣': 'Non épicé',
    '微辣': 'Légèrement épicé',
    '小辣': 'Peu épicé',
    '中辣': 'Moyennement épicé',
    '大辣': 'Très épicé',
    '甜度': 'Sucre',
    '甜度調整': 'Niveau de sucre',
    '正常甜': 'Sucre normal',
    '少糖': 'Moins de sucre',
    '微糖': 'Peu sucré',
    '無糖': 'Sans sucre',
    '冰塊': 'Glaçons',
    '冰塊調整': 'Niveau de glace',
    '正常冰': 'Glace normale',
    '少冰': 'Moins de glace',
    '微冰': 'Peu de glace',
    '去冰': 'Sans glace',
    '溫熱': 'Chaud',
    '加起司': 'Supplément fromage',
    '加九層': 'Supplément basilic',
    '加九層塔': 'Supplément basilic thaï',
    '加薯餅': 'Supplément galette de pomme de terre',
    '加卡拉': 'Supplément poulet croustillant',
    '不醬油': 'Sans sauce soja',
    '不胡椒': 'Sans poivre',
    '不要蔥花': 'Sans ciboule',
    '免醬料': 'Sans sauce',
    '原味胡椒': 'Sel & Poivre',
    '主食份量': 'Portion de riz',
    '正常飯量': 'Riz normal',
    '飯少(減醣)': 'Moins de riz',
    '大盛加飯': 'Supplément riz',
    '麵條份量': 'Portion de nouilles',
    '加麵大碗': 'Supplément nouilles',
    // 規格彈窗
    '基本價格': 'Prix de base',
    '可選數量加購': 'Quantité au choix',
    '必選單選': 'Obligatoire',
    '可多選': 'Optionnel',
    '單品客製備註（選填，例如：不要蔥、醬料分開、去冰）': 'Note sur le plat (facultatif)',
    '僅針對此道餐點之特別需求...': 'Demande particulière pour ce plat...',
    '儲存變更': 'Enregistrer',
    '確認加入': 'Ajouter au panier',
    '請完成必選項目': 'Veuillez sélectionner les options obligatoires',
    // 購物車與結帳
    '查看購物車': 'Voir le panier',
    '購物車': 'Panier',
    '購物車目前沒有餐點': 'Votre panier est vide',
    '去挑選餐點': 'Voir le menu',
    '前往挑選餐點': 'Voir le menu',
    '確認餐點': 'Vérifier',
    '取餐與付款': 'Retrait & Paiement',
    '取餐付款': 'Paiement',
    '請檢查以下資訊': 'Vérifiez votre commande',
    '備註': 'Note',
    '改規格': 'Modifier',
    '刪除': 'Supprimer',
    '移除': 'Retirer',
    '清空': 'Vider',
    '完成': 'Terminé',
    '輸入單品備註（如：不要蔥、醬分開）': 'Note (ex. sans ciboule)',
    '不需贈品': 'Ignoré',
    'AI 推薦加點': 'Ajouts recommandés',
    '搭配一份人氣點心／小菜': 'Ajouter un encas ou accompagnement populaire',
    '加購一杯人氣飲品': 'Ajouter une boisson populaire',
    '加點一碗暖胃熱湯': 'Ajouter une soupe chaude',
    '搭配一份人氣主餐': 'Ajouter un plat principal populaire',
    '需要免洗餐具': 'Couverts jetables',
    '一次性免洗餐具': 'Couverts jetables',
    '免費': 'Gratuit',
    '用餐方式': 'Mode de repas',
    '內用': 'Sur place',
    '內用自取': 'Sur place',
    '外帶': 'À emporter',
    '外帶自取': 'À emporter',
    '外帶 +$1': 'À emporter +$1',
    '裝同一袋': 'Un seul sac',
    '分開裝': 'Sacs séparés',
    '總計': 'Total',
    '總計金額': 'Total',
    '餐點小計': 'Sous-total',
    '外帶盒': 'Boîte à emporter',
    '免洗餐具': 'Couverts',
    '優惠折抵': 'Remise',
    '櫃檯手動折讓': 'Remise comptoir',
    '下一步 · 去結帳 ➔': 'Suivant · Payer ➔',
    '返回': 'Retour',
    '取餐時間': 'Heure de retrait',
    '立即製作': 'Préparer maintenant',
    '預訂取餐': 'Précommande',
    '日期': 'Date',
    '時段': 'Créneau',
    '手機號碼': 'Numéro de mobile',
    '請輸入完整手機號碼，例如：0912345678': 'Entrez votre numéro (ex. 0912345678)',
    '必填': 'Obligatoire',
    '選填': 'Facultatif',
    '付款方式': 'Mode de paiement',
    '現金／現場付款': 'Espèces / Au comptoir',
    '現場付現或掃立牌 LINE Pay': 'Espèces ou QR LINE Pay au comptoir',
    '取餐時於櫃檯付款': 'Payer au comptoir au retrait',
    '現場櫃檯付現': 'Espèces au comptoir',
    '現場現金': 'Espèces',
    '取餐付現': 'Espèces au retrait',
    '線上 LINE Pay': 'LINE Pay en ligne',
    '立即線上付款，免排隊結帳': 'Payer en ligne maintenant',
    '內用餐後結帳': 'Payer après le repas',
    '用餐完畢後至櫃檯結帳': 'Payer au comptoir après le repas',
    '備註 / 統一編號 / 優惠碼': 'Note / N° fiscal / Code promo',
    '備註 / 統一編號': 'Note / N° fiscal',
    '收合': 'Masquer',
    '展開': 'Afficher',
    '新增': 'Ajouter',
    '已填寫': 'Ajouté',
    '訂單備註': 'Note de commande',
    '例：飯少、湯分開、不要蔥': 'Ex. moins de riz, sauce à part',
    '統一編號（8 碼）': 'N° fiscal Taïwan (8 chiffres)',
    '統編': 'N° fiscal',
    '優惠碼': 'Code promo',
    '輸入優惠碼': 'Entrer le code',
    '套用': 'Appliquer',
    '訂單傳送中...': 'Envoi en cours...',
    '訂單傳送中，請勿重複點擊...': 'Envoi de la commande, veuillez patienter...',
    '確認送出訂單': 'Valider la commande',
    '確認餐點並送出訂單': 'Valider la commande',
    'LINE Pay 付款': 'Paiement LINE Pay',
    '點擊下方按鈕將跳轉至 LINE Pay 完成付款': 'Appuyez ci-dessous pour payer via LINE Pay',
    '前往付款': 'Payer maintenant',
    '改用現場櫃檯付現': 'Payer en espèces au retrait',
    // 我的訂單與查單
    '跨裝置找回訂單（防偽核銷碼 或 取餐號 + 手機末 3 碼）': 'Retrouver une commande (Code 6 car. ou N° + 3 derniers chiffres)',
    '輸入 6 碼防偽碼或取餐號': 'Code 6 car. ou N° retrait',
    '6碼防偽碼 或 4碼取餐號': 'Code 6 car. ou N° retrait',
    '防偽核銷碼 或 4碼取餐號': 'Code de vérification ou N° retrait',
    '手機末 3 碼': '3 derniers chiffres tél.',
    '手機末 3 碼（使用取餐號查詢時填寫）': '3 derniers chiffres du téléphone',
    '驗證找回': 'Rechercher',
    '立即驗證並找回取餐單': 'Retrouver ma commande',
    '目前本機尚無進行中或歷史點餐紀錄': 'Aucune commande sur cet appareil',
    '若使用其他裝置點餐，可於上方輸入防偽核銷碼或取餐號找回。': 'Commandé sur un autre appareil ? Saisissez votre code ci-dessus.',
    '查看憑證 →': 'Ticket →',
    '查看取餐單 ➔': 'Ticket ➔',
    '開啟訂單匣 ➔': 'Mes commandes ➔',
    '點此查看憑證': 'Voir le ticket',
    '已取消': 'Annulée',
    '可取餐': 'Prête',
    '製作中': 'En préparation',
    '已完成': 'Terminée',
    '已付款': 'Payée',
    '已接單待排程': 'Planifiée',
    '待付款確認': 'Paiement en attente',
    // 電子取餐憑證
    '防偽動態電子取餐憑證': 'Ticket de retrait vérifié',
    '推播已綁定': 'Alertes actives',
    '綁定取餐推播': 'Activer les alertes',
    '您的專屬取餐流水號': 'Votre numéro de retrait',
    '櫃檯自取號碼牌': 'Numéro de retrait',
    '您的餐點已經做好囉！': 'Votre repas est prêt !',
    '您點的餐點已可取餐！(點此開啟 QR 憑證)': 'Commande prête ! (Appuyez pour le QR)',
    '廚房正為您製作餐點中': 'La cuisine prépare votre repas',
    '您點的餐點正在廚房製作中': 'La cuisine prépare votre repas',
    '待櫃檯確認付款後排程': 'En attente de confirmation au comptoir',
    '已接單待排程（將於取餐前自動推入廚房）': 'Planifiée (lancement automatique avant le retrait)',
    '已完成取餐，祝您用餐愉快！': 'Retirée ! Bon appétit !',
    '防漏單必開：啟用取餐背景通知與震動': 'Activer les notifications de retrait',
    '開啟後即使切換 App 或鎖屏，餐點做好時手機會立刻通知提醒（預設不播語音，不打擾上課）。': 'Recevez une alerte instantanée même écran verrouillé (silencieux par défaut).',
    '一鍵開啟取餐提醒': 'Activer les alertes',
    '取餐提醒音效模式（預設關閉語音，避免課堂尷尬）': 'Mode sonore d’alerte (voix désactivée par défaut)',
    '提示音': 'Sonnerie',
    '靜音震動': 'Silencieux',
    '語音播報': 'Voix',
    '目前叫號': 'En cours d’appel',
    '準備中': 'En prép.',
    '前方等候': 'Devant vous',
    '輪到您了': 'À votre tour',
    '預約排程': 'Planifiée',
    '預估剩餘': 'Attente est.',
    '立即取餐': 'Retirer maintenant',
    '伺服器 HMAC 簽章防偽核銷碼': 'Code de vérification signé',
    '防偽核銷碼': 'Code',
    '核銷碼': 'Code',
    '領餐時請供店員掃描下方 QR Code 或核對此 6 碼': 'Présentez le QR code ci-dessous ou ce code à 6 caractères au comptoir',
    '訂單憑證': 'N° commande',
    '下單時間': 'Commandé à',
    '手機末碼': 'Fin du tél.',
    '店家櫃檯即時通知': 'Message du comptoir',
    '已接單': 'Confirmée',
    '排程候鍋': 'Planifiée',
    '廚房製作': 'En cuisine',
    '叫號取餐': 'Prête',
    '訂單狀態歷程時間軸': 'Suivi de la commande',
    '點餐明細': 'Détails de la commande',
    '取餐時段': 'Créneau de retrait',
    '顧客追蹤 & 櫃檯核銷 QR Code': 'QR Code de suivi & retrait',
    '手機相機掃描即可開啟此訂單即時追蹤網頁；取餐時出示供店家平板鏡頭掃描秒速核銷。': 'Scannez pour suivre votre commande ou montrez-le au comptoir pour le retrait.',
    '複製訂單網址': 'Copier le lien',
    '電子收據小票': 'Reçu',
    '立即刷新狀態': 'Actualiser',
    '再買一次': 'Recommander',
    '取消此預訂單': 'Annuler la précommande',
    '取消預訂訂單': 'Annuler la précommande',
    '確定取消訂單': 'Confirmer l’annulation',
    '返回學餐菜單': 'Retour au menu',
    '我知道了，立即前往櫃檯領取': 'Compris, j’y vais',
    '取消': 'Annuler',
    '確認': 'Confirmer',
    '關閉': 'Fermer',
    '儲存': 'Enregistrer',
    '編輯': 'Modifier',
    '發送': 'Envoyer',
    '分': 'min',
    '分鐘': 'min',
    '份': 'art.',
    // AI 選餐顧問
    '智慧選餐顧問': 'Conseiller IA',
    'MealFlow 快速條件篩選助手': 'Assistant rapide MealFlow',
    '推薦一鍵點餐': 'Commande recommandée',
    '點選此餐點 ➔': 'Choisir ce plat ➔',
    '其他快取選擇：': 'Autres choix rapides :',
    '清空對話': 'Effacer',
    '我只剩 10 分鐘就要上課，推薦最快拿到的主餐': 'J’ai 10 min avant mon cours, quel est le plat le plus rapide ?',
    '預算 100 元以內、有優惠的超值正餐': 'Un repas avantageux à moins de 100 NT$',
    '運動完想吃高蛋白質的大份量肉食主餐': 'Un repas copieux riche en protéines après le sport',
    '想吃韓式、椒麻或辣味，且不用排隊的餐點': 'Un plat coréen ou épicé sans attente'
  },

  ms: {
    // 頂部導覽與大廳
    '系統入口導覽': 'Portal Utama',
    '線上點餐系統': 'Pesanan Dalam Talian',
    '店家櫃檯收銀與營運中心': 'POS & Operasi Kedai',
    '訂單專屬追蹤憑證': 'Tiket Pengambilan',
    '顧客即時取餐叫號大螢幕看板': 'Paparan Nombor Giliran',
    '我的訂單 / 查單': 'Pesanan Saya',
    '我的訂單': 'Pesanan Saya',
    '綁定取餐通知': 'Notifikasi Ambil',
    '綁定通知': 'Notifikasi',
    '已同步': 'Disegerakkan',
    '同步中...': 'Menyegerak...',
    '連線中': 'Menyambung...',
    '離線模式': 'Luar Talian',
    '同步失敗(點此重試)': 'Gagal Segerak (Cuba Lagi)',
    '最後同步時間': 'Segerak terakhir',
    '雙溪校區': 'Kampus Waishuangxi',
    '城中校區': 'Kampus Pusat Bandar',
    '全部櫃位': 'Semua',
    '免排隊': 'Pantas',
    '離峰優惠': 'Promosi',
    '查單': 'Semak',
    '選餐助手': 'Penasihat AI',
    '叫號看板': 'Papan Giliran',
    '學生掃碼點餐入口': 'Pesanan QR Pelajar',
    '學生掃碼點餐端': 'Pesanan Mudah Alih Pelajar',
    '進入學生掃碼點餐 ➔': 'Mula Memesan ➔',
    '商用全螢幕平板收銀': 'POS Tablet Komersial',
    '進入店家營運中心 ➔': 'Buka POS Kedai ➔',
    '開啟電視投屏大看板 ➔': 'Buka Paparan TV ➔',
    // 餐廳與菜單
    '全部': 'Semua',
    '搜尋餐點名稱或分類...': 'Cari hidangan atau kategori...',
    '搜尋餐點': 'Cari menu',
    '關閉搜尋': 'Tutup carian',
    '顯示全部餐點': 'Papar Semua Menu',
    '此餐廳目前尚無供應品項': 'Tiada menu tersedia buat masa ini',
    '目前無符合篩選條件的餐廳': 'Tiada restoran sepadan',
    '人氣必點': 'Paling Popular',
    '今日推薦': 'Pilihan Hari Ini',
    '常點快選': 'Pesan Semula Pantas',
    'AI 選餐助手': 'Penasihat AI',
    'AI 預估依據': 'Asas AI',
    '動態候餐時間・可解釋 AI 依據': 'Anggaran Masa · Penjelasan AI',
    '即時廚房負荷': 'Beban Dapur',
    '單位': 'unit',
    '負載': 'Beban',
    '計算模型': 'Model Giliran',
    '實測自我校正': 'Kalibrasi Kendiri',
    '依即時爐上單品複雜度與消化速率即時推算': 'Dianggarkan secara langsung daripada kerumitan hidangan dan kadar dapur',
    '趙班長海苔飯捲': 'Kimbap Kapten Zhao',
    '人氣飯捲・抓餅輕食': 'Kimbap & Lempeng Rangup',
    '返回餐廳列表': 'Senarai Kedai',
    '專屬門市掃碼點餐': 'Pesanan QR Gerai',
    '組合優惠：': 'Kombo Jimat: ',
    '離峰優惠：': 'Tawaran: ',
    '午休': 'Rehat',
    '營業中': 'Dibuka',
    '正常營業中': 'Dibuka',
    '暫停營業': 'Dijeda',
    '暫停營業中': 'Kedai Dijeda',
    '本店暫停營業中': 'Kedai Dijeda',
    '今日公休 (可預訂)': 'Cuti (Prapesan)',
    '今日已打烊 (可預訂)': 'Tutup (Prapesan)',
    '今日已打烊': 'Tutup',
    '開放預訂取餐': 'Prapesan dibuka',
    '暫停點餐與預訂': 'Pesanan dijeda',
    '本店目前暫停營業中（暫停現場點餐與預訂服務），僅供瀏覽菜單。': 'Gerai ini sedang dijeda sementara. Menu hanya untuk paparan.',
    '目前已打烊／非立即出餐時段，可加入購物車選擇「預訂取餐」': 'Tutup untuk pengambilan segera. Prapesan untuk slot seterusnya dibuka!',
    '＋ 加入': '+ Tambah',
    '加入': 'Tambah',
    '＋ 再選一份': '+ Tambah Lagi',
    '選規格': 'Pilihan',
    '已售罄': 'Habis',
    '售罄': 'Habis',
    '本日售完': 'Habis Hari Ini',
    '本日已售完': 'Habis Hari Ini',
    '長期缺貨': 'Tiada Stok',
    '暫停點餐': 'Dijeda',
    '今日限量已售罄（明日自動補貨）': 'Had harian habis (stok semula esok)',
    '暫時缺貨（待廠商補貨）': 'Kehabisan stok sementara',
    '改點他店 ➔': 'Tukar ➔',
    '尖峰排隊偵測・智慧分流建議': 'Amaran Giliran Pintar',
    '領優惠免排隊點餐 ➔': 'Pesan Sekarang ➔',
    // 分類與常見客製詞彙
    '飯捲類': 'Kimbap & Gulung Nasi',
    '海苔飯捲類': 'Kimbap',
    '蔥抓餅類': 'Lempeng Daun Bawang',
    '抓餅類': 'Lempeng Daun Bawang',
    '酥炸類': 'Gorengan Rangup',
    '炸物類': 'Snek Goreng',
    '點心類': 'Snek',
    '湯品類': 'Sup',
    '湯類': 'Sup',
    '飲品類': 'Minuman',
    '飲料類': 'Minuman',
    '飲料': 'Minuman',
    '飲品': 'Minuman',
    '冷飲類': 'Minuman Sejuk',
    '熱飲類': 'Minuman Panas',
    '茶飲類': 'Minuman Teh',
    '咖啡類': 'Kopi',
    '麵類': 'Mi',
    '麵食類': 'Mi',
    '飯類': 'Hidangan Nasi',
    '便當類': 'Kotak Bento',
    '主餐類': 'Hidangan Utama',
    '主食類': 'Hidangan Utama',
    '套餐類': 'Set Kombo',
    '小菜類': 'Hidangan Sampingan',
    '單點': 'Ala Carte',
    '單點類': 'Ala Carte',
    '加點類': 'Tambahan',
    '輕食類': 'Makanan Ringan',
    '素食類': 'Vegetarian',
    '其他': 'Lain-lain',
    '招牌主餐': 'Hidangan Utama',
    '主廚推薦': 'Pilihan Chef',
    '必點人氣': 'Popular',
    '招牌必點': 'Istimewa',
    '新上市': 'Baharu',
    '限定': 'Terhad',
    '人氣加料': 'Tambahan',
    '加料': 'Tambahan',
    '客製': 'Ubah Suai',
    '辣度選擇': 'Tahap Kepedasan',
    '不辣': 'Tidak Pedas',
    '微辣': 'Sedikit Pedas',
    '小辣': 'Kurang Pedas',
    '中辣': 'Pedas Sederhana',
    '大辣': 'Sangat Pedas',
    '甜度': 'Tahap Manis',
    '甜度調整': 'Tahap Manis',
    '正常甜': 'Manis Biasa',
    '少糖': 'Kurang Gula',
    '微糖': 'Sedikit Gula',
    '無糖': 'Tanpa Gula',
    '冰塊': 'Ais',
    '冰塊調整': 'Tahap Ais',
    '正常冰': 'Ais Biasa',
    '少冰': 'Kurang Ais',
    '微冰': 'Sedikit Ais',
    '去冰': 'Tanpa Ais',
    '溫熱': 'Panas / Suam',
    '加起司': 'Tambah Keju',
    '加九層': 'Tambah Selasih',
    '加九層塔': 'Tambah Selasih Thai',
    '加薯餅': 'Tambah Hash Brown',
    '加卡拉': 'Tambah Ayam Rangup',
    '不醬油': 'Tanpa Kicap',
    '不胡椒': 'Tanpa Lada Sulah',
    '不要蔥花': 'Tanpa Daun Bawang',
    '免醬料': 'Tanpa Sos',
    '原味胡椒': 'Garam & Lada',
    '主食份量': 'Saiz Nasi',
    '正常飯量': 'Nasi Biasa',
    '飯少(減醣)': 'Kurang Nasi',
    '大盛加飯': 'Tambah Nasi',
    '麵條份量': 'Saiz Mi',
    '加麵大碗': 'Tambah Mi',
    // 規格彈窗
    '基本價格': 'Harga Asas',
    '可選數量加購': 'Pilih Kuantiti',
    '必選單選': 'Wajib',
    '可多選': 'Pilihan',
    '單品客製備註（選填，例如：不要蔥、醬料分開、去冰）': 'Nota Hidangan (Pilihan)',
    '僅針對此道餐點之特別需求...': 'Permintaan khas untuk hidangan ini...',
    '儲存變更': 'Simpan Perubahan',
    '確認加入': 'Tambah ke Troli',
    '請完成必選項目': 'Sila pilih pilihan wajib',
    // 購物車與結帳
    '查看購物車': 'Lihat Troli',
    '購物車': 'Troli',
    '購物車目前沒有餐點': 'Troli anda kosong',
    '去挑選餐點': 'Lihat Menu',
    '前往挑選餐點': 'Lihat Menu',
    '確認餐點': 'Semak Pesanan',
    '取餐與付款': 'Ambil & Bayar',
    '取餐付款': 'Pembayaran',
    '請檢查以下資訊': 'Sila semak pesanan anda',
    '備註': 'Nota',
    '改規格': 'Ubah',
    '刪除': 'Padam',
    '移除': 'Buang',
    '清空': 'Kosongkan',
    '完成': 'Selesai',
    '輸入單品備註（如：不要蔥、醬分開）': 'Nota (cth. tanpa daun bawang)',
    '不需贈品': 'Langkau',
    'AI 推薦加點': 'Cadangan Tambahan',
    '搭配一份人氣點心／小菜': 'Tambah snek atau hidangan sampingan popular',
    '加購一杯人氣飲品': 'Tambah minuman popular',
    '加點一碗暖胃熱湯': 'Tambah sup panas',
    '搭配一份人氣主餐': 'Tambah hidangan utama popular',
    '需要免洗餐具': 'Sudu & Garfu Pakai Buang',
    '一次性免洗餐具': 'Sudu & Garfu Pakai Buang',
    '免費': 'Percuma',
    '用餐方式': 'Cara Makan',
    '內用': 'Makan di Sini',
    '內用自取': 'Makan di Sini',
    '外帶': 'Bungkus',
    '外帶自取': 'Bungkus',
    '外帶 +$1': 'Bungkus +$1',
    '裝同一袋': 'Satu Beg',
    '分開裝': 'Beg Berasingan',
    '總計': 'Jumlah',
    '總計金額': 'Jumlah',
    '餐點小計': 'Subjumlah',
    '外帶盒': 'Bekas Bungkus',
    '免洗餐具': 'Alat Makan',
    '優惠折抵': 'Diskaun',
    '櫃檯手動折讓': 'Diskaun Kaunter',
    '下一步 · 去結帳 ➔': 'Seterusnya · Bayar ➔',
    '返回': 'Kembali',
    '取餐時間': 'Masa Pengambilan',
    '立即製作': 'Sedia Sekarang',
    '預訂取餐': 'Prapesan',
    '日期': 'Tarikh',
    '時段': 'Slot Masa',
    '手機號碼': 'Nombor Telefon',
    '請輸入完整手機號碼，例如：0912345678': 'Masukkan nombor telefon, cth. 0912345678',
    '必填': 'Wajib',
    '選填': 'Pilihan',
    '付款方式': 'Kaedah Pembayaran',
    '現金／現場付款': 'Tunai / Bayar di Kaunter',
    '現場付現或掃立牌 LINE Pay': 'Tunai atau imbas QR LINE Pay di kaunter',
    '取餐時於櫃檯付款': 'Bayar di kaunter semasa ambil',
    '現場櫃檯付現': 'Tunai di Kaunter',
    '現場現金': 'Tunai',
    '取餐付現': 'Tunai Semasa Ambil',
    '線上 LINE Pay': 'LINE Pay Dalam Talian',
    '立即線上付款，免排隊結帳': 'Bayar dalam talian sekarang',
    '內用餐後結帳': 'Bayar Selepas Makan',
    '用餐完畢後至櫃檯結帳': 'Bayar di kaunter selepas makan',
    '備註 / 統一編號 / 優惠碼': 'Nota / ID Cukai / Kod Promo',
    '備註 / 統一編號': 'Nota / ID Cukai',
    '收合': 'Sembunyi',
    '展開': 'Papar',
    '新增': 'Tambah',
    '已填寫': 'Ditambah',
    '訂單備註': 'Nota Pesanan',
    '例：飯少、湯分開、不要蔥': 'Cth. kurang nasi, sos asing',
    '統一編號（8 碼）': 'ID Cukai Taiwan (8 digit)',
    '統編': 'ID Cukai',
    '優惠碼': 'Kod Promo',
    '輸入優惠碼': 'Masukkan kod',
    '套用': 'Guna',
    '訂單傳送中...': 'Menghantar...',
    '訂單傳送中，請勿重複點擊...': 'Menghantar pesanan, sila tunggu...',
    '確認送出訂單': 'Hantar Pesanan',
    '確認餐點並送出訂單': 'Hantar Pesanan',
    'LINE Pay 付款': 'Bayaran LINE Pay',
    '點擊下方按鈕將跳轉至 LINE Pay 完成付款': 'Tekan di bawah untuk terus ke LINE Pay',
    '前往付款': 'Bayar Sekarang',
    '改用現場櫃檯付現': 'Tukar ke Tunai di Kaunter',
    // 我的訂單與查單
    '跨裝置找回訂單（防偽核銷碼 或 取餐號 + 手機末 3 碼）': 'Cari pesanan (Kod 6 aksara atau No. Ambil + 3 digit akhir telefon)',
    '輸入 6 碼防偽碼或取餐號': 'Kod 6 aksara atau No. Ambil',
    '6碼防偽碼 或 4碼取餐號': 'Kod 6 aksara atau No. Ambil',
    '防偽核銷碼 或 4碼取餐號': 'Kod Pengesahan atau No. Ambil',
    '手機末 3 碼': '3 digit akhir telefon',
    '手機末 3 碼（使用取餐號查詢時填寫）': '3 digit akhir telefon',
    '驗證找回': 'Cari',
    '立即驗證並找回取餐單': 'Cari Pesanan Saya',
    '目前本機尚無進行中或歷史點餐紀錄': 'Tiada pesanan pada peranti ini',
    '若使用其他裝置點餐，可於上方輸入防偽核銷碼或取餐號找回。': 'Pesan di peranti lain? Masukkan kod anda di atas.',
    '查看憑證 →': 'Tiket →',
    '查看取餐單 ➔': 'Tiket ➔',
    '開啟訂單匣 ➔': 'Pesanan Saya ➔',
    '點此查看憑證': 'Lihat tiket',
    '已取消': 'Dibatalkan',
    '可取餐': 'Sedia Diambil',
    '製作中': 'Sedang Disediakan',
    '已完成': 'Selesai',
    '已付款': 'Dibayar',
    '已接單待排程': 'Dijadualkan',
    '待付款確認': 'Menunggu Bayaran',
    // 電子取餐憑證
    '防偽動態電子取餐憑證': 'Tiket Pengambilan Disahkan',
    '推播已綁定': 'Notifikasi Aktif',
    '綁定取餐推播': 'Paut Notifikasi',
    '您的專屬取餐流水號': 'Nombor Pengambilan Anda',
    '櫃檯自取號碼牌': 'Nombor Pengambilan',
    '您的餐點已經做好囉！': 'Pesanan anda sudah siap!',
    '您點的餐點已可取餐！(點此開啟 QR 憑證)': 'Pesanan sedia diambil! (Tekan untuk QR)',
    '廚房正為您製作餐點中': 'Dapur sedang menyediakan makanan anda',
    '您點的餐點正在廚房製作中': 'Dapur sedang menyediakan makanan anda',
    '待櫃檯確認付款後排程': 'Menunggu pengesahan bayaran kaunter',
    '已接單待排程（將於取餐前自動推入廚房）': 'Dijadualkan (masuk dapur secara automatik sebelum ambil)',
    '已完成取餐，祝您用餐愉快！': 'Telah diambil! Selamat menjamu selera!',
    '防漏單必開：啟用取餐背景通知與震動': 'Aktifkan notifikasi pengambilan',
    '開啟後即使切換 App 或鎖屏，餐點做好時手機會立刻通知提醒（預設不播語音，不打擾上課）。': 'Terima amaran segera walaupun skrin dikunci (senyap secara lalai).',
    '一鍵開啟取餐提醒': 'Aktifkan Amaran',
    '取餐提醒音效模式（預設關閉語音，避免課堂尷尬）': 'Mod Bunyi Amaran (Suara dimatikan lalai)',
    '提示音': 'Nada',
    '靜音震動': 'Senyap',
    '語音播報': 'Suara',
    '目前叫號': 'Nombor Semasa',
    '準備中': 'Menyedia',
    '前方等候': 'Di Hadapan',
    '輪到您了': 'Giliran Anda',
    '預約排程': 'Dijadualkan',
    '預估剩餘': 'Anggaran Masa',
    '立即取餐': 'Ambil Sekarang',
    '伺服器 HMAC 簽章防偽核銷碼': 'Kod Pengesahan Pelayan',
    '防偽核銷碼': 'Kod',
    '核銷碼': 'Kod',
    '領餐時請供店員掃描下方 QR Code 或核對此 6 碼': 'Tunjukkan kod QR di bawah atau kod 6 aksara ini di kaunter',
    '訂單憑證': 'ID Pesanan',
    '下單時間': 'Masa Pesan',
    '手機末碼': '3 Digit Telefon',
    '店家櫃檯即時通知': 'Mesej dari Kaunter',
    '已接單': 'Disahkan',
    '排程候鍋': 'Dijadualkan',
    '廚房製作': 'Disediakan',
    '叫號取餐': 'Ambil',
    '訂單狀態歷程時間軸': 'Garis Masa Pesanan',
    '點餐明細': 'Butiran Pesanan',
    '取餐時段': 'Slot Pengambilan',
    '顧客追蹤 & 櫃檯核銷 QR Code': 'Kod QR Penjejakan & Pengambilan',
    '手機相機掃描即可開啟此訂單即時追蹤網頁；取餐時出示供店家平板鏡頭掃描秒速核銷。': 'Imbas untuk menjejak status langsung atau tunjukkan di kaunter semasa ambil.',
    '複製訂單網址': 'Salin Pautan',
    '電子收據小票': 'Resit',
    '立即刷新狀態': 'Muat Semula',
    '再買一次': 'Pesan Lagi',
    '取消此預訂單': 'Batal Prapesan',
    '取消預訂訂單': 'Batal Prapesan',
    '確定取消訂單': 'Sahkan Pembatalan',
    '返回學餐菜單': 'Kembali ke Menu',
    '我知道了，立即前往櫃檯領取': 'Faham, menuju ke kaunter',
    '取消': 'Batal',
    '確認': 'Sahkan',
    '關閉': 'Tutup',
    '儲存': 'Simpan',
    '編輯': 'Sunting',
    '發送': 'Hantar',
    '分': 'min',
    '分鐘': 'min',
    '份': 'item',
    // AI 選餐顧問
    '智慧選餐顧問': 'Penasihat Makanan AI',
    'MealFlow 快速條件篩選助手': 'Penasihat Pantas MealFlow',
    '推薦一鍵點餐': 'Cadangan Pesanan 1-Klik',
    '點選此餐點 ➔': 'Pesan Ini ➔',
    '其他快取選擇：': 'Pilihan Pantas Lain:',
    '清空對話': 'Padam',
    '我只剩 10 分鐘就要上課，推薦最快拿到的主餐': 'Saya hanya ada 10 minit sebelum kelas, cadangkan hidangan terpantas',
    '預算 100 元以內、有優惠的超值正餐': 'Hidangan berbaloi di bawah NT$100',
    '運動完想吃高蛋白質的大份量肉食主餐': 'Hidangan tinggi protein selepas bersenam',
    '想吃韓式、椒麻或辣味，且不用排隊的餐點': 'Makanan pedas atau ala Korea tanpa perlu beratur'
  },

  vi: {
    // 頂部導覽與大廳
    '系統入口導覽': 'Trang chủ',
    '線上點餐系統': 'Đặt món trực tuyến',
    '店家櫃檯收銀與營運中心': 'POS & Quản lý quán',
    '訂單專屬追蹤憑證': 'Phiếu nhận món',
    '顧客即時取餐叫號大螢幕看板': 'Màn hình gọi số trực tiếp',
    '我的訂單 / 查單': 'Đơn của tôi',
    '我的訂單': 'Đơn của tôi',
    '綁定取餐通知': 'Thông báo lấy món',
    '綁定通知': 'Thông báo',
    '已同步': 'Đã đồng bộ',
    '同步中...': 'Đang đồng bộ...',
    '連線中': 'Đang kết nối...',
    '離線模式': 'Ngoại tuyến',
    '同步失敗(點此重試)': 'Lỗi đồng bộ (Thử lại)',
    '最後同步時間': 'Đồng bộ lúc',
    '雙溪校區': 'Cơ sở Song Khê',
    '城中校區': 'Cơ sở Thành Trung',
    '全部櫃位': 'Tất cả',
    '免排隊': 'Lấy nhanh',
    '離峰優惠': 'Ưu đãi',
    '查單': 'Tra đơn',
    '選餐助手': 'Trợ lý AI',
    '叫號看板': 'Bảng gọi số',
    '學生掃碼點餐入口': 'Đặt món QR cho sinh viên',
    '學生掃碼點餐端': 'Đặt món di động',
    '進入學生掃碼點餐 ➔': 'Bắt đầu đặt món ➔',
    '商用全螢幕平板收銀': 'POS máy tính bảng',
    '進入店家營運中心 ➔': 'Mở POS cửa hàng ➔',
    '開啟電視投屏大看板 ➔': 'Mở màn hình TV ➔',
    // 餐廳與菜單
    '全部': 'Tất cả',
    '搜尋餐點名稱或分類...': 'Tìm tên món hoặc danh mục...',
    '搜尋餐點': 'Tìm món',
    '關閉搜尋': 'Đóng tìm kiếm',
    '顯示全部餐點': 'Xem tất cả món',
    '此餐廳目前尚無供應品項': 'Hiện chưa có món nào phục vụ',
    '目前無符合篩選條件的餐廳': 'Không tìm thấy quán phù hợp',
    '人氣必點': 'Món bán chạy',
    '今日推薦': 'Gợi ý hôm nay',
    '常點快選': 'Đặt lại nhanh',
    'AI 選餐助手': 'Trợ lý chọn món AI',
    'AI 預估依據': 'Cơ sở AI',
    '動態候餐時間・可解釋 AI 依據': 'Dự đoán thời gian · Giải thích AI',
    '即時廚房負荷': 'Tải bếp hiện tại',
    '單位': 'đơn vị',
    '負載': 'Tải',
    '計算模型': 'Mô hình tính toán',
    '實測自我校正': 'Tự hiệu chỉnh',
    '依即時爐上單品複雜度與消化速率即時推算': 'Ước tính trực tiếp từ độ phức tạp món đang nấu và tốc độ ra món',
    '趙班長海苔飯捲': 'Cơm cuộn Đội trưởng Triệu',
    '人氣飯捲・抓餅輕食': 'Cơm cuộn & Bánh hành giòn',
    '返回餐廳列表': 'Danh sách quán',
    '專屬門市掃碼點餐': 'Đặt món tại quầy',
    '組合優惠：': 'Ưu đãi combo: ',
    '離峰優惠：': 'Ưu đãi: ',
    '午休': 'Nghỉ trưa',
    '營業中': 'Đang mở',
    '正常營業中': 'Đang mở cửa',
    '暫停營業': 'Tạm ngưng',
    '暫停營業中': 'Quán tạm ngưng',
    '本店暫停營業中': 'Quán tạm ngưng',
    '今日公休 (可預訂)': 'Nghỉ (Đặt trước)',
    '今日已打烊 (可預訂)': 'Đóng cửa (Đặt trước)',
    '今日已打烊': 'Đã đóng cửa',
    '開放預訂取餐': 'Mở đặt trước',
    '暫停點餐與預訂': 'Tạm ngưng nhận đơn',
    '本店目前暫停營業中（暫停現場點餐與預訂服務），僅供瀏覽菜單。': 'Quán hiện tạm ngưng nhận đơn. Chỉ có thể xem thực đơn.',
    '目前已打烊／非立即出餐時段，可加入購物車選擇「預訂取餐」': 'Ngoài giờ làm ngay. Bạn có thể thêm vào giỏ và chọn "Đặt trước"!',
    '＋ 加入': '+ Thêm',
    '加入': 'Thêm',
    '＋ 再選一份': '+ Chọn thêm',
    '選規格': 'Tùy chọn',
    '已售罄': 'Hết món',
    '售罄': 'Hết món',
    '本日售完': 'Hết hôm nay',
    '本日已售完': 'Hết hôm nay',
    '長期缺貨': 'Tạm hết hàng',
    '暫停點餐': 'Tạm ngưng',
    '今日限量已售罄（明日自動補貨）': 'Đã hết suất hôm nay (bổ sung ngày mai)',
    '暫時缺貨（待廠商補貨）': 'Tạm thời hết hàng',
    '改點他店 ➔': 'Đổi quán ➔',
    '尖峰排隊偵測・智慧分流建議': 'Gợi ý tránh đông',
    '領優惠免排隊點餐 ➔': 'Đặt ngay ➔',
    // 分類與常見客製詞彙
    '飯捲類': 'Cơm cuộn Kimbap',
    '海苔飯捲類': 'Cơm cuộn rong biển',
    '蔥抓餅類': 'Bánh hành chiên giòn',
    '抓餅類': 'Bánh hành chiên giòn',
    '酥炸類': 'Đồ chiên giòn',
    '炸物類': 'Món chiên',
    '點心類': 'Đồ ăn vặt',
    '湯品類': 'Canh & Súp',
    '湯類': 'Canh & Súp',
    '飲品類': 'Đồ uống',
    '飲料類': 'Đồ uống',
    '飲料': 'Đồ uống',
    '飲品': 'Đồ uống',
    '冷飲類': 'Đồ uống lạnh',
    '熱飲類': 'Đồ uống nóng',
    '茶飲類': 'Trà',
    '咖啡類': 'Cà phê',
    '麵類': 'Mì',
    '麵食類': 'Mì',
    '飯類': 'Cơm',
    '便當類': 'Cơm hộp',
    '主餐類': 'Món chính',
    '主食類': 'Món chính',
    '套餐類': 'Combo',
    '小菜類': 'Món ăn kèm',
    '單點': 'Gọi lẻ',
    '單點類': 'Gọi lẻ',
    '加點類': 'Gọi thêm',
    '輕食類': 'Ăn nhẹ',
    '素食類': 'Món chay',
    '其他': 'Khác',
    '招牌主餐': 'Món đặc trưng',
    '主廚推薦': 'Đầu bếp gợi ý',
    '必點人氣': 'Phổ biến',
    '招牌必點': 'Đặc trưng',
    '新上市': 'Món mới',
    '限定': 'Giới hạn',
    '人氣加料': 'Topping thêm',
    '加料': 'Thêm topping',
    '客製': 'Tùy chỉnh',
    '辣度選擇': 'Độ cay',
    '不辣': 'Không cay',
    '微辣': 'Cay nhẹ',
    '小辣': 'Ít cay',
    '中辣': 'Cay vừa',
    '大辣': 'Rất cay',
    '甜度': 'Độ ngọt',
    '甜度調整': 'Độ ngọt',
    '正常甜': 'Ngọt bình thường',
    '少糖': 'Ít đường',
    '微糖': 'Rất ít đường',
    '無糖': 'Không đường',
    '冰塊': 'Mức đá',
    '冰塊調整': 'Mức đá',
    '正常冰': 'Đá bình thường',
    '少冰': 'Ít đá',
    '微冰': 'Rất ít đá',
    '去冰': 'Không đá',
    '溫熱': 'Nóng / Ấm',
    '加起司': 'Thêm phô mai',
    '加九層': 'Thêm húng quế',
    '加九層塔': 'Thêm húng quế',
    '加薯餅': 'Thêm bánh khoai tây',
    '加卡拉': 'Thêm gà giòn',
    '不醬油': 'Không xì dầu',
    '不胡椒': 'Không tiêu',
    '不要蔥花': 'Không hành lá',
    '免醬料': 'Không sốt',
    '原味胡椒': 'Muối tiêu',
    '主食份量': 'Lượng cơm',
    '正常飯量': 'Cơm bình thường',
    '飯少(減醣)': 'Ít cơm',
    '大盛加飯': 'Thêm cơm',
    '麵條份量': 'Lượng mì',
    '加麵大碗': 'Thêm mì',
    // 規格彈窗
    '基本價格': 'Giá cơ bản',
    '可選數量加購': 'Chọn số lượng',
    '必選單選': 'Bắt buộc',
    '可多選': 'Tùy chọn',
    '單品客製備註（選填，例如：不要蔥、醬料分開、去冰）': 'Ghi chú cho món (Không bắt buộc)',
    '僅針對此道餐點之特別需求...': 'Yêu cầu riêng cho món này...',
    '儲存變更': 'Lưu thay đổi',
    '確認加入': 'Thêm vào giỏ',
    '請完成必選項目': 'Vui lòng chọn mục bắt buộc',
    // 購物車與結帳
    '查看購物車': 'Xem giỏ hàng',
    '購物車': 'Giỏ hàng',
    '購物車目前沒有餐點': 'Giỏ hàng đang trống',
    '去挑選餐點': 'Xem thực đơn',
    '前往挑選餐點': 'Xem thực đơn',
    '確認餐點': 'Kiểm tra món',
    '取餐與付款': 'Lấy món & Thanh toán',
    '取餐付款': 'Thanh toán',
    '請檢查以下資訊': 'Vui lòng kiểm tra đơn hàng',
    '備註': 'Ghi chú',
    '改規格': 'Sửa',
    '刪除': 'Xóa',
    '移除': 'Bỏ',
    '清空': 'Xóa hết',
    '完成': 'Xong',
    '輸入單品備註（如：不要蔥、醬分開）': 'Ghi chú (VD: không hành)',
    '不需贈品': 'Bỏ qua',
    'AI 推薦加點': 'Gợi ý gọi thêm',
    '搭配一份人氣點心／小菜': 'Thêm món ăn vặt hoặc món kèm bán chạy',
    '加購一杯人氣飲品': 'Thêm một ly đồ uống bán chạy',
    '加點一碗暖胃熱湯': 'Thêm một bát canh nóng',
    '搭配一份人氣主餐': 'Thêm một món chính bán chạy',
    '需要免洗餐具': 'Dụng cụ ăn dùng 1 lần',
    '一次性免洗餐具': 'Dụng cụ ăn dùng 1 lần',
    '免費': 'Miễn phí',
    '用餐方式': 'Hình thức dùng bữa',
    '內用': 'Ăn tại chỗ',
    '內用自取': 'Ăn tại chỗ',
    '外帶': 'Mang về',
    '外帶自取': 'Mang về',
    '外帶 +$1': 'Mang về +$1',
    '裝同一袋': 'Chung 1 túi',
    '分開裝': 'Để riêng túi',
    '總計': 'Tổng cộng',
    '總計金額': 'Tổng cộng',
    '餐點小計': 'Tạm tính',
    '外帶盒': 'Hộp mang về',
    '免洗餐具': 'Dụng cụ ăn',
    '優惠折抵': 'Giảm giá',
    '櫃檯手動折讓': 'Giảm giá tại quầy',
    '下一步 · 去結帳 ➔': 'Tiếp theo · Thanh toán ➔',
    '返回': 'Quay lại',
    '取餐時間': 'Thời gian lấy món',
    '立即製作': 'Làm ngay',
    '預訂取餐': 'Đặt trước',
    '日期': 'Ngày',
    '時段': 'Khung giờ',
    '手機號碼': 'Số điện thoại',
    '請輸入完整手機號碼，例如：0912345678': 'Nhập số điện thoại, VD: 0912345678',
    '必填': 'Bắt buộc',
    '選填': 'Tùy chọn',
    '付款方式': 'Phương thức thanh toán',
    '現金／現場付款': 'Tiền mặt / Tại quầy',
    '現場付現或掃立牌 LINE Pay': 'Tiền mặt hoặc quét QR LINE Pay tại quầy',
    '取餐時於櫃檯付款': 'Thanh toán tại quầy khi lấy món',
    '現場櫃檯付現': 'Tiền mặt tại quầy',
    '現場現金': 'Tiền mặt',
    '取餐付現': 'Trả tiền khi nhận',
    '線上 LINE Pay': 'LINE Pay trực tuyến',
    '立即線上付款，免排隊結帳': 'Thanh toán trực tuyến ngay',
    '內用餐後結帳': 'Trả sau khi ăn',
    '用餐完畢後至櫃檯結帳': 'Thanh toán tại quầy sau khi ăn',
    '備註 / 統一編號 / 優惠碼': 'Ghi chú / Mã số thuế / Mã giảm giá',
    '備註 / 統一編號': 'Ghi chú / Mã số thuế',
    '收合': 'Thu gọn',
    '展開': 'Mở rộng',
    '新增': 'Thêm',
    '已填寫': 'Đã nhập',
    '訂單備註': 'Ghi chú đơn hàng',
    '例：飯少、湯分開、不要蔥': 'VD: ít cơm, để riêng nước sốt',
    '統一編號（8 碼）': 'Mã số thuế Đài Loan (8 số)',
    '統編': 'MST',
    '優惠碼': 'Mã giảm giá',
    '輸入優惠碼': 'Nhập mã',
    '套用': 'Áp dụng',
    '訂單傳送中...': 'Đang gửi...',
    '訂單傳送中，請勿重複點擊...': 'Đang gửi đơn hàng, vui lòng chờ...',
    '確認送出訂單': 'Đặt hàng ngay',
    '確認餐點並送出訂單': 'Đặt hàng ngay',
    'LINE Pay 付款': 'Thanh toán LINE Pay',
    '點擊下方按鈕將跳轉至 LINE Pay 完成付款': 'Nhấn nút bên dưới để thanh toán qua LINE Pay',
    '前往付款': 'Thanh toán ngay',
    '改用現場櫃檯付現': 'Đổi sang trả tiền mặt',
    // 我的訂單與查單
    '跨裝置找回訂單（防偽核銷碼 或 取餐號 + 手機末 3 碼）': 'Tìm đơn (Mã xác thực 6 ký tự hoặc Số lấy món + 3 số cuối ĐT)',
    '輸入 6 碼防偽碼或取餐號': 'Mã 6 ký tự hoặc Số lấy món',
    '6碼防偽碼 或 4碼取餐號': 'Mã 6 ký tự hoặc Số lấy món',
    '防偽核銷碼 或 4碼取餐號': 'Mã xác thực hoặc Số lấy món',
    '手機末 3 碼': '3 số cuối ĐT',
    '手機末 3 碼（使用取餐號查詢時填寫）': '3 số cuối số điện thoại',
    '驗證找回': 'Tìm đơn',
    '立即驗證並找回取餐單': 'Tìm đơn hàng của tôi',
    '目前本機尚無進行中或歷史點餐紀錄': 'Chưa có đơn hàng nào trên thiết bị này',
    '若使用其他裝置點餐，可於上方輸入防偽核銷碼或取餐號找回。': 'Đặt trên thiết bị khác? Nhập mã xác thực ở trên để tìm lại.',
    '查看憑證 →': 'Xem phiếu →',
    '查看取餐單 ➔': 'Xem phiếu ➔',
    '開啟訂單匣 ➔': 'Đơn của tôi ➔',
    '點此查看憑證': 'Nhấn xem phiếu',
    '已取消': 'Đã hủy',
    '可取餐': 'Sẵn sàng lấy',
    '製作中': 'Đang chuẩn bị',
    '已完成': 'Hoàn thành',
    '已付款': 'Đã thanh toán',
    '已接單待排程': 'Đã lên lịch',
    '待付款確認': 'Chờ thanh toán',
    // 電子取餐憑證
    '防偽動態電子取餐憑證': 'Phiếu nhận món điện tử',
    '推播已綁定': 'Đã bật thông báo',
    '綁定取餐推播': 'Liên kết thông báo',
    '您的專屬取餐流水號': 'Số thứ tự nhận món',
    '櫃檯自取號碼牌': 'Số nhận món',
    '您的餐點已經做好囉！': 'Món ăn của bạn đã sẵn sàng!',
    '您點的餐點已可取餐！(點此開啟 QR 憑證)': 'Món đã xong! (Nhấn mở mã QR)',
    '廚房正為您製作餐點中': 'Bếp đang chuẩn bị món cho bạn',
    '您點的餐點正在廚房製作中': 'Bếp đang chuẩn bị món cho bạn',
    '待櫃檯確認付款後排程': 'Chờ quầy xác nhận thanh toán',
    '已接單待排程（將於取餐前自動推入廚房）': 'Đã lên lịch (tự động chuyển bếp trước giờ lấy)',
    '已完成取餐，祝您用餐愉快！': 'Đã nhận món! Chúc bạn ngon miệng!',
    '防漏單必開：啟用取餐背景通知與震動': 'Bật thông báo nhận món',
    '開啟後即使切換 App 或鎖屏，餐點做好時手機會立刻通知提醒（預設不播語音，不打擾上課）。': 'Nhận thông báo ngay cả khi tắt màn hình (mặc định không phát giọng nói).',
    '一鍵開啟取餐提醒': 'Bật thông báo',
    '取餐提醒音效模式（預設關閉語音，避免課堂尷尬）': 'Chế độ âm báo (tắt giọng nói mặc định)',
    '提示音': 'Chuông nhẹ',
    '靜音震動': 'Chỉ rung',
    '語音播報': 'Giọng nói',
    '目前叫號': 'Đang gọi số',
    '準備中': 'Đang làm',
    '前方等候': 'Đang chờ trước',
    '輪到您了': 'Đến lượt bạn',
    '預約排程': 'Đã lên lịch',
    '預估剩餘': 'Dự kiến còn',
    '立即取餐': 'Lấy ngay',
    '伺服器 HMAC 簽章防偽核銷碼': 'Mã xác thực 6 ký tự',
    '防偽核銷碼': 'Mã xác thực',
    '核銷碼': 'Mã',
    '領餐時請供店員掃描下方 QR Code 或核對此 6 碼': 'Đưa mã QR bên dưới hoặc mã 6 ký tự này cho nhân viên khi lấy món',
    '訂單憑證': 'Mã đơn',
    '下單時間': 'Giờ đặt',
    '手機末碼': '3 số cuối ĐT',
    '店家櫃檯即時通知': 'Tin nhắn từ quầy',
    '已接單': 'Đã nhận',
    '排程候鍋': 'Đã hẹn giờ',
    '廚房製作': 'Đang nấu',
    '叫號取餐': 'Lấy món',
    '訂單狀態歷程時間軸': 'Tiến trình đơn hàng',
    '點餐明細': 'Chi tiết món',
    '取餐時段': 'Giờ lấy món',
    '顧客追蹤 & 櫃檯核銷 QR Code': 'Mã QR theo dõi & nhận món',
    '手機相機掃描即可開啟此訂單即時追蹤網頁；取餐時出示供店家平板鏡頭掃描秒速核銷。': 'Quét để theo dõi trạng thái hoặc xuất trình tại quầy để nhận món nhanh.',
    '複製訂單網址': 'Sao chép link',
    '電子收據小票': 'Biên lai',
    '立即刷新狀態': 'Làm mới',
    '再買一次': 'Đặt lại',
    '取消此預訂單': 'Hủy đơn đặt trước',
    '取消預訂訂單': 'Hủy đơn đặt trước',
    '確定取消訂單': 'Xác nhận hủy',
    '返回學餐菜單': 'Quay lại thực đơn',
    '我知道了，立即前往櫃檯領取': 'Đã rõ, ra quầy lấy ngay',
    '取消': 'Hủy',
    '確認': 'Xác nhận',
    '關閉': 'Đóng',
    '儲存': 'Lưu',
    '編輯': 'Sửa',
    '發送': 'Gửi',
    '分': 'phút',
    '分鐘': 'phút',
    '份': 'món',
    // AI 選餐顧問
    '智慧選餐顧問': 'Trợ lý chọn món AI',
    'MealFlow 快速條件篩選助手': 'Trợ lý gợi ý nhanh MealFlow',
    '推薦一鍵點餐': 'Gợi ý đặt nhanh 1 chạm',
    '點選此餐點 ➔': 'Chọn món này ➔',
    '其他快取選擇：': 'Lựa chọn nhanh khác:',
    '清空對話': 'Xóa chat',
    '我只剩 10 分鐘就要上課，推薦最快拿到的主餐': 'Tôi chỉ còn 10 phút trước giờ học, gợi ý món nhanh nhất',
    '預算 100 元以內、有優惠的超值正餐': 'Món chính ngon bổ rẻ dưới 100 NT$',
    '運動完想吃高蛋白質的大份量肉食主餐': 'Món nhiều đạm và thịt sau khi tập thể dục',
    '想吃韓式、椒麻或辣味，且不用排隊的餐點': 'Món Hàn Quốc hoặc cay ngon không cần đợi lâu'
  },

  id: {
    // 頂部導覽與大廳
    '系統入口導覽': 'Beranda',
    '線上點餐系統': 'Pesan Online',
    '店家櫃檯收銀與營運中心': 'POS & Operasional Toko',
    '訂單專屬追蹤憑證': 'Tiket Pengambilan',
    '顧客即時取餐叫號大螢幕看板': 'Layar Antrean Langsung',
    '我的訂單 / 查單': 'Pesanan Saya',
    '我的訂單': 'Pesanan Saya',
    '綁定取餐通知': 'Notifikasi Ambil',
    '綁定通知': 'Notifikasi',
    '已同步': 'Tersinkron',
    '同步中...': 'Menyinkronkan...',
    '連線中': 'Menghubungkan...',
    '離線模式': 'Offline',
    '同步失敗(點此重試)': 'Gagal Sinkron (Coba Lagi)',
    '最後同步時間': 'Sinkron terakhir',
    '雙溪校區': 'Kampus Waishuangxi',
    '城中校區': 'Kampus Pusat Kota',
    '全部櫃位': 'Semua',
    '免排隊': 'Cepat',
    '離峰優惠': 'Promo',
    '查單': 'Cek Pesanan',
    '選餐助手': 'Asisten AI',
    '叫號看板': 'Layar Antrean',
    '學生掃碼點餐入口': 'Pesan QR Mahasiswa',
    '學生掃碼點餐端': 'Pesan Seluler Mahasiswa',
    '進入學生掃碼點餐 ➔': 'Mulai Memesan ➔',
    '商用全螢幕平板收銀': 'POS Tablet Komersial',
    '進入店家營運中心 ➔': 'Buka POS Toko ➔',
    '開啟電視投屏大看板 ➔': 'Buka Layar TV ➔',
    // 餐廳與菜單
    '全部': 'Semua',
    '搜尋餐點名稱或分類...': 'Cari menu atau kategori...',
    '搜尋餐點': 'Cari menu',
    '關閉搜尋': 'Tutup',
    '顯示全部餐點': 'Tampilkan Semua Menu',
    '此餐廳目前尚無供應品項': 'Belum ada menu tersedia saat ini',
    '目前無符合篩選條件的餐廳': 'Tidak ada restoran yang cocok',
    '人氣必點': 'Paling Populer',
    '今日推薦': 'Pilihan Hari Ini',
    '常點快選': 'Pesan Lagi Cepat',
    'AI 選餐助手': 'Asisten AI',
    'AI 預估依據': 'Dasar AI',
    '動態候餐時間・可解釋 AI 依據': 'Estimasi Waktu · Penjelasan AI',
    '即時廚房負荷': 'Beban Dapur',
    '單位': 'unit',
    '負載': 'Beban',
    '計算模型': 'Rumus Antrean',
    '實測自我校正': 'Kalibrasi Mandiri',
    '依即時爐上單品複雜度與消化速率即時推算': 'Dihitung langsung dari kompleksitas menu aktif dan kecepatan dapur',
    '趙班長海苔飯捲': 'Kimbap Kapten Zhao',
    '人氣飯捲・抓餅輕食': 'Kimbap & Martabak Renyah',
    '返回餐廳列表': 'Daftar Restoran',
    '專屬門市掃碼點餐': 'Pesan QR Gerai',
    '組合優惠：': 'Promo Paket: ',
    '離峰優惠：': 'Promo: ',
    '午休': 'Istirahat',
    '營業中': 'Buka',
    '正常營業中': 'Buka Sekarang',
    '暫停營業': 'Dijeda',
    '暫停營業中': 'Toko Dijeda',
    '本店暫停營業中': 'Toko Dijeda',
    '今日公休 (可預訂)': 'Libur (Pre-order)',
    '今日已打烊 (可預訂)': 'Tutup (Pre-order)',
    '今日已打烊': 'Tutup',
    '開放預訂取餐': 'Pre-order dibuka',
    '暫停點餐與預訂': 'Pesanan dijeda',
    '本店目前暫停營業中（暫停現場點餐與預訂服務），僅供瀏覽菜單。': 'Gerai ini sedang dijeda sementara. Menu hanya untuk dilihat.',
    '目前已打烊／非立即出餐時段，可加入購物車選擇「預訂取餐」': 'Tutup untuk pengambilan langsung. Anda dapat memilih "Pre-order" di keranjang!',
    '＋ 加入': '+ Tambah',
    '加入': 'Tambah',
    '＋ 再選一份': '+ Tambah Lagi',
    '選規格': 'Pilihan',
    '已售罄': 'Habis',
    '售罄': 'Habis',
    '本日售完': 'Habis Hari Ini',
    '本日已售完': 'Habis Hari Ini',
    '長期缺貨': 'Stok Habis',
    '暫停點餐': 'Dijeda',
    '今日限量已售罄（明日自動補貨）': 'Kuota harian habis (tersedia lagi besok)',
    '暫時缺貨（待廠商補貨）': 'Stok sedang kosong sementara',
    '改點他店 ➔': 'Pindah ➔',
    '尖峰排隊偵測・智慧分流建議': 'Saran Antrean Pintar',
    '領優惠免排隊點餐 ➔': 'Pesan Sekarang ➔',
    // 分類與常見客製詞彙
    '飯捲類': 'Kimbap & Nasi Gulung',
    '海苔飯捲類': 'Kimbap',
    '蔥抓餅類': 'Martabak Daun Bawang',
    '抓餅類': 'Martabak Daun Bawang',
    '酥炸類': 'Gorengan Renyah',
    '炸物類': 'Gorengan',
    '點心類': 'Camilan',
    '湯品類': 'Sup',
    '湯類': 'Sup',
    '飲品類': 'Minuman',
    '飲料類': 'Minuman',
    '飲料': 'Minuman',
    '飲品': 'Minuman',
    '冷飲類': 'Minuman Dingin',
    '熱飲類': 'Minuman Hangat',
    '茶飲類': 'Minuman Teh',
    '咖啡類': 'Kopi',
    '麵類': 'Mi',
    '麵食類': 'Mi',
    '飯類': 'Menu Nasi',
    '便當類': 'Kotak Bento',
    '主餐類': 'Menu Utama',
    '主食類': 'Menu Utama',
    '套餐類': 'Paket Kombo',
    '小菜類': 'Lauk Pendamping',
    '單點': 'Satuan',
    '單點類': 'Satuan',
    '加點類': 'Tambahan',
    '輕食類': 'Makanan Ringan',
    '素食類': 'Vegetarian',
    '其他': 'Lainnya',
    '招牌主餐': 'Menu Andalan',
    '主廚推薦': 'Rekomendasi Koki',
    '必點人氣': 'Populer',
    '招牌必點': 'Andalan',
    '新上市': 'Baru',
    '限定': 'Terbatas',
    '人氣加料': 'Topping Tambahan',
    '加料': 'Tambah Topping',
    '客製': 'Kustomisasi',
    '辣度選擇': 'Tingkat Pedas',
    '不辣': 'Tidak Pedas',
    '微辣': 'Sedikit Pedas',
    '小辣': 'Pedas Ringan',
    '中辣': 'Pedas Sedang',
    '大辣': 'Sangat Pedas',
    '甜度': 'Tingkat Manis',
    '甜度調整': 'Tingkat Manis',
    '正常甜': 'Manis Normal',
    '少糖': 'Kurang Gula',
    '微糖': 'Sedikit Gula',
    '無糖': 'Tanpa Gula',
    '冰塊': 'Tingkat Es',
    '冰塊調整': 'Tingkat Es',
    '正常冰': 'Es Normal',
    '少冰': 'Sedikit Es',
    '微冰': 'Es Sangat Sedikit',
    '去冰': 'Tanpa Es',
    '溫熱': 'Hangat / Panas',
    '加起司': 'Tambah Keju',
    '加九層': 'Tambah Kemangi',
    '加九層塔': 'Tambah Daun Kemangi',
    '加薯餅': 'Tambah Hash Brown',
    '加卡拉': 'Tambah Ayam Krispi',
    '不醬油': 'Tanpa Kecap Asin',
    '不胡椒': 'Tanpa Lada',
    '不要蔥花': 'Tanpa Daun Bawang',
    '免醬料': 'Tanpa Saus',
    '原味胡椒': 'Garam & Lada',
    '主食份量': 'Porsi Nasi',
    '正常飯量': 'Nasi Normal',
    '飯少(減醣)': 'Kurangi Nasi',
    '大盛加飯': 'Tambah Nasi',
    '麵條份量': 'Porsi Mi',
    '加麵大碗': 'Tambah Mi',
    // 規格彈窗
    '基本價格': 'Harga Dasar',
    '可選數量加購': 'Pilih Jumlah',
    '必選單選': 'Wajib',
    '可多選': 'Opsional',
    '單品客製備註（選填，例如：不要蔥、醬料分開、去冰）': 'Catatan Menu (Opsional)',
    '僅針對此道餐點之特別需求...': 'Permintaan khusus untuk menu ini...',
    '儲存變更': 'Simpan Perubahan',
    '確認加入': 'Tambah ke Keranjang',
    '請完成必選項目': 'Silakan pilih opsi wajib',
    // 購物車與結帳
    '查看購物車': 'Lihat Keranjang',
    '購物車': 'Keranjang',
    '購物車目前沒有餐點': 'Keranjang Anda kosong',
    '去挑選餐點': 'Lihat Menu',
    '前往挑選餐點': 'Lihat Menu',
    '確認餐點': 'Cek Pesanan',
    '取餐與付款': 'Ambil & Bayar',
    '取餐付款': 'Pembayaran',
    '請檢查以下資訊': 'Periksa pesanan Anda',
    '備註': 'Catatan',
    '改規格': 'Ubah',
    '刪除': 'Hapus',
    '移除': 'Hapus',
    '清空': 'Kosongkan',
    '完成': 'Selesai',
    '輸入單品備註（如：不要蔥、醬分開）': 'Catatan (cth. tanpa daun bawang)',
    '不需贈品': 'Lewati',
    'AI 推薦加點': 'Rekomendasi Tambahan',
    '搭配一份人氣點心／小菜': 'Tambahkan camilan atau lauk favorit',
    '加購一杯人氣飲品': 'Tambahkan minuman favorit',
    '加點一碗暖胃熱湯': 'Tambahkan sup hangat',
    '搭配一份人氣主餐': 'Tambahkan menu utama favorit',
    '需要免洗餐具': 'Alat Makan Sekali Pakai',
    '一次性免洗餐具': 'Alat Makan Sekali Pakai',
    '免費': 'Gratis',
    '用餐方式': 'Cara Makan',
    '內用': 'Makan di Tempat',
    '內用自取': 'Makan di Tempat',
    '外帶': 'Bawa Pulang',
    '外帶自取': 'Bawa Pulang',
    '外帶 +$1': 'Bawa Pulang +$1',
    '裝同一袋': 'Satu Kantong',
    '分開裝': 'Kantong Terpisah',
    '總計': 'Total',
    '總計金額': 'Total',
    '餐點小計': 'Subtotal',
    '外帶盒': 'Kotak Bawa Pulang',
    '免洗餐具': 'Alat Makan',
    '優惠折抵': 'Diskon',
    '櫃檯手動折讓': 'Diskon Kasir',
    '下一步 · 去結帳 ➔': 'Lanjut · Bayar ➔',
    '返回': 'Kembali',
    '取餐時間': 'Waktu Pengambilan',
    '立即製作': 'Buat Sekarang',
    '預訂取餐': 'Pre-order',
    '日期': 'Tanggal',
    '時段': 'Slot Waktu',
    '手機號碼': 'Nomor HP',
    '請輸入完整手機號碼，例如：0912345678': 'Masukkan nomor HP, cth. 0912345678',
    '必填': 'Wajib',
    '選填': 'Opsional',
    '付款方式': 'Metode Pembayaran',
    '現金／現場付款': 'Tunai / Bayar di Kasir',
    '現場付現或掃立牌 LINE Pay': 'Tunai atau scan QR LINE Pay di kasir',
    '取餐時於櫃檯付款': 'Bayar di kasir saat ambil',
    '現場櫃檯付現': 'Tunai di Kasir',
    '現場現金': 'Tunai',
    '取餐付現': 'Tunai Saat Ambil',
    '線上 LINE Pay': 'LINE Pay Online',
    '立即線上付款，免排隊結帳': 'Bayar online sekarang',
    '內用餐後結帳': 'Bayar Setelah Makan',
    '用餐完畢後至櫃檯結帳': 'Bayar di kasir setelah makan',
    '備註 / 統一編號 / 優惠碼': 'Catatan / NPWP / Kode Promo',
    '備註 / 統一編號': 'Catatan / NPWP',
    '收合': 'Tutup',
    '展開': 'Buka',
    '新增': 'Tambah',
    '已填寫': 'Diisi',
    '訂單備註': 'Catatan Pesanan',
    '例：飯少、湯分開、不要蔥': 'Cth. nasi sedikit, saus dipisah',
    '統一編號（8 碼）': 'ID Pajak Taiwan (8 digit)',
    '統編': 'ID Pajak',
    '優惠碼': 'Kode Promo',
    '輸入優惠碼': 'Masukkan kode',
    '套用': 'Pakai',
    '訂單傳送中...': 'Mengirim...',
    '訂單傳送中，請勿重複點擊...': 'Mengirim pesanan, mohon tunggu...',
    '確認送出訂單': 'Kirim Pesanan',
    '確認餐點並送出訂單': 'Kirim Pesanan',
    'LINE Pay 付款': 'Pembayaran LINE Pay',
    '點擊下方按鈕將跳轉至 LINE Pay 完成付款': 'Tekan tombol di bawah untuk lanjut ke LINE Pay',
    '前往付款': 'Bayar Sekarang',
    '改用現場櫃檯付現': 'Ganti ke Tunai di Kasir',
    // 我的訂單與查單
    '跨裝置找回訂單（防偽核銷碼 或 取餐號 + 手機末 3 碼）': 'Cari pesanan (Kode 6 karakter atau No. Ambil + 3 digit akhir HP)',
    '輸入 6 碼防偽碼或取餐號': 'Kode 6 karakter atau No. Ambil',
    '6碼防偽碼 或 4碼取餐號': 'Kode 6 karakter atau No. Ambil',
    '防偽核銷碼 或 4碼取餐號': 'Kode Verifikasi atau No. Ambil',
    '手機末 3 碼': '3 digit akhir HP',
    '手機末 3 碼（使用取餐號查詢時填寫）': '3 digit akhir nomor HP',
    '驗證找回': 'Cari',
    '立即驗證並找回取餐單': 'Temukan Pesanan Saya',
    '目前本機尚無進行中或歷史點餐紀錄': 'Belum ada pesanan di perangkat ini',
    '若使用其他裝置點餐，可於上方輸入防偽核銷碼或取餐號找回。': 'Pesan di perangkat lain? Masukkan kode verifikasi di atas.',
    '查看憑證 →': 'Tiket →',
    '查看取餐單 ➔': 'Tiket ➔',
    '開啟訂單匣 ➔': 'Pesanan Saya ➔',
    '點此查看憑證': 'Lihat tiket',
    '已取消': 'Dibatalkan',
    '可取餐': 'Siap Diambil',
    '製作中': 'Sedang Dimasak',
    '已完成': 'Selesai',
    '已付款': 'Lunas',
    '已接單待排程': 'Terjadwal',
    '待付款確認': 'Menunggu Pembayaran',
    // 電子取餐憑證
    '防偽動態電子取餐憑證': 'Tiket Pengambilan Terverifikasi',
    '推播已綁定': 'Notifikasi Aktif',
    '綁定取餐推播': 'Hubungkan Notifikasi',
    '您的專屬取餐流水號': 'Nomor Pengambilan Anda',
    '櫃檯自取號碼牌': 'Nomor Pengambilan',
    '您的餐點已經做好囉！': 'Pesanan Anda sudah siap!',
    '您點的餐點已可取餐！(點此開啟 QR 憑證)': 'Pesanan siap diambil! (Ketuk untuk QR)',
    '廚房正為您製作餐點中': 'Dapur sedang menyiapkan pesanan Anda',
    '您點的餐點正在廚房製作中': 'Dapur sedang menyiapkan pesanan Anda',
    '待櫃檯確認付款後排程': 'Menunggu konfirmasi pembayaran kasir',
    '已接單待排程（將於取餐前自動推入廚房）': 'Terjadwal (otomatis diproses sebelum jam ambil)',
    '已完成取餐，祝您用餐愉快！': 'Sudah diambil! Selamat menikmati!',
    '防漏單必開：啟用取餐背景通知與震動': 'Aktifkan notifikasi pengambilan',
    '開啟後即使切換 App 或鎖屏，餐點做好時手機會立刻通知提醒（預設不播語音，不打擾上課）。': 'Dapatkan notifikasi instan meski layar mati (tanpa suara secara default).',
    '一鍵開啟取餐提醒': 'Aktifkan Notifikasi',
    '取餐提醒音效模式（預設關閉語音，避免課堂尷尬）': 'Mode Suara Notifikasi (Suara nonaktif default)',
    '提示音': 'Nada',
    '靜音震動': 'Getar Saja',
    '語音播報': 'Suara',
    '目前叫號': 'Dipanggil',
    '準備中': 'Dimasak',
    '前方等候': 'Di Depan Anda',
    '輪到您了': 'Giliran Anda',
    '預約排程': 'Terjadwal',
    '預估剩餘': 'Estimasi',
    '立即取餐': 'Ambil Sekarang',
    '伺服器 HMAC 簽章防偽核銷碼': 'Kode Verifikasi 6 Karakter',
    '防偽核銷碼': 'Kode',
    '核銷碼': 'Kode',
    '領餐時請供店員掃描下方 QR Code 或核對此 6 碼': 'Tunjukkan kode QR di bawah atau kode 6 karakter ini di kasir',
    '訂單憑證': 'ID Pesanan',
    '下單時間': 'Waktu Pesan',
    '手機末碼': '3 Digit HP',
    '店家櫃檯即時通知': 'Pesan dari Kasir',
    '已接單': 'Diterima',
    '排程候鍋': 'Terjadwal',
    '廚房製作': 'Dimasak',
    '叫號取餐': 'Ambil',
    '訂單狀態歷程時間軸': 'Riwayat Status Pesanan',
    '點餐明細': 'Rincian Pesanan',
    '取餐時段': 'Slot Ambil',
    '顧客追蹤 & 櫃檯核銷 QR Code': 'Kode QR Pelacakan & Pengambilan',
    '手機相機掃描即可開啟此訂單即時追蹤網頁；取餐時出示供店家平板鏡頭掃描秒速核銷。': 'Pindai untuk pantau status langsung atau tunjukkan di kasir saat ambil.',
    '複製訂單網址': 'Salin Tautan',
    '電子收據小票': 'Struk',
    '立即刷新狀態': 'Segarkan',
    '再買一次': 'Pesan Lagi',
    '取消此預訂單': 'Batalkan Pre-order',
    '取消預訂訂單': 'Batalkan Pre-order',
    '確定取消訂單': 'Konfirmasi Batal',
    '返回學餐菜單': 'Kembali ke Menu',
    '我知道了，立即前往櫃檯領取': 'Mengerti, menuju kasir',
    '取消': 'Batal',
    '確認': 'Konfirmasi',
    '關閉': 'Tutup',
    '儲存': 'Simpan',
    '編輯': 'Edit',
    '發送': 'Kirim',
    '分': 'mnt',
    '分鐘': 'mnt',
    '份': 'item',
    // AI 選餐顧問
    '智慧選餐顧問': 'Asisten Menu AI',
    'MealFlow 快速條件篩選助手': 'Asisten Cepat MealFlow',
    '推薦一鍵點餐': 'Rekomendasi 1-Klik',
    '點選此餐點 ➔': 'Pesan Ini ➔',
    '其他快取選擇：': 'Pilihan Cepat Lainnya:',
    '清空對話': 'Hapus Chat',
    '我只剩 10 分鐘就要上課，推薦最快拿到的主餐': 'Saya hanya punya 10 menit sebelum kuliah, rekomendasikan menu tercepat',
    '預算 100 元以內、有優惠的超值正餐': 'Menu hemat di bawah NT$100',
    '運動完想吃高蛋白質的大份量肉食主餐': 'Menu tinggi protein porsi besar setelah olahraga',
    '想吃韓式、椒麻或辣味，且不用排隊的餐點': 'Menu pedas atau ala Korea tanpa antre lama'
  }
};

function matchExtraLocaleDynamicPattern(zhStr, lang) {
  const s = String(zhStr || '').trim();
  if (!s || !EXTRA_UI_LOCALES[lang]) return null;
  let m;

  if ((m = s.match(/^(?:順暢・)?約\s*(\d+)\s*分(?:鐘)?取餐$/)) || (m = s.match(/^(?:適中・)?約\s*(\d+)\s*分$/))) {
    const map = { fr: `~${m[1]} min`, ms: `~${m[1]} min`, vi: `~${m[1]} phút`, id: `~${m[1]} mnt` };
    return map[lang];
  }
  if ((m = s.match(/^忙碌・約\s*(\d+)\s*分$/))) {
    const map = { fr: `Affluence ~${m[1]} min`, ms: `Sibuk ~${m[1]}m`, vi: `Đông ~${m[1]}p`, id: `Ramai ~${m[1]} mnt` };
    return map[lang];
  }
  if ((m = s.match(/^立即製作（約\s*(\d+)\s*分）$/))) {
    const map = { fr: `Maintenant (~${m[1]} min)`, ms: `Sekarang (~${m[1]}m)`, vi: `Làm ngay (~${m[1]}p)`, id: `Sekarang (~${m[1]} mnt)` };
    return map[lang];
  }
  if ((m = s.match(/^折\s*(?:NT)?\$\s*(\d+)$/))) {
    const map = { fr: `-NT$ ${m[1]}`, ms: `-NT$ ${m[1]}`, vi: `Giảm NT$ ${m[1]}`, id: `Diskon NT$ ${m[1]}` };
    return map[lang];
  }
  if ((m = s.match(/^近\s*14\s*天熱銷\s*Top\s*(\d+)$/i))) {
    const map = { fr: `Top ${m[1]} (14 j)`, ms: `Top ${m[1]} (14 hari)`, vi: `Top ${m[1]} (14 ngày)`, id: `Top ${m[1]} (14 hari)` };
    return map[lang];
  }
  if ((m = s.match(/^(\d+)\s*道供應中$/))) {
    const map = { fr: `${m[1]} plats`, ms: `${m[1]} menu`, vi: `${m[1]} món`, id: `${m[1]} menu` };
    return map[lang];
  }
  if ((m = s.match(/^共\s*(\d+)\s*份餐點?$/)) || (m = s.match(/^(\d+)\s*份$/))) {
    const map = { fr: `${m[1]} art.`, ms: `${m[1]} item`, vi: `${m[1]} món`, id: `${m[1]} item` };
    return map[lang];
  }
  if ((m = s.match(/^(\d+)\s*單$/))) {
    const map = { fr: `${m[1]} cmd`, ms: `${m[1]} pesanan`, vi: `${m[1]} đơn`, id: `${m[1]} pesanan` };
    return map[lang];
  }
  if ((m = s.match(/^(\d+)\s*進行中$/))) {
    const map = { fr: `${m[1]} en cours`, ms: `${m[1]} aktif`, vi: `${m[1]} đang xử lý`, id: `${m[1]} aktif` };
    return map[lang];
  }
  if ((m = s.match(/^已選\s*(\d+)(?:\s*項)?$/))) {
    const map = { fr: `${m[1]} choisi(s)`, ms: `${m[1]} dipilih`, vi: `Đã chọn ${m[1]}`, id: `${m[1]} dipilih` };
    return map[lang];
  }
  if ((m = s.match(/^剩\s*(\d+)\s*份$/))) {
    const map = { fr: `Reste ${m[1]}`, ms: `Baki ${m[1]}`, vi: `Còn ${m[1]}`, id: `Sisa ${m[1]}` };
    return map[lang];
  }
  if ((m = s.match(/^炸物裝袋（共\s*(\d+)\s*份）$/))) {
    const map = { fr: `Fritures (${m[1]}) : emballage`, ms: `Gorengan (${m[1]}): pembungkusan`, vi: `Đóng gói đồ chiên (${m[1]} phần)`, id: `Kemasan gorengan (${m[1]} porsi)` };
    return map[lang];
  }
  if ((m = s.match(/^切換其他訂單\s*\((\d+)\)$/))) {
    const map = { fr: `Autres commandes (${m[1]})`, ms: `Pesanan Lain (${m[1]})`, vi: `Đơn khác (${m[1]})`, id: `Pesanan Lain (${m[1]})` };
    return map[lang];
  }
  if ((m = s.match(/^您的餐點已備妥！請至櫃檯取餐\s*\(已叫號\s*(\d+)\s*次\)$/))) {
    const map = {
      fr: `Votre repas est prêt ! Venez au comptoir (Appel #${m[1]})`,
      ms: `Pesanan siap! Sila ke kaunter (Panggilan #${m[1]})`,
      vi: `Món đã sẵn sàng! Vui lòng ra quầy nhận (Gọi lần ${m[1]})`,
      id: `Pesanan siap! Silakan ambil di kasir (Panggilan #${m[1]})`
    };
    return map[lang];
  }
  if ((m = s.match(/^櫃檯已叫號！請出示下方\s*QR Code\s*或核銷碼\s*([A-Z0-9*]+)\s*領取餐點。$/))) {
    const map = {
      fr: `Votre numéro est appelé ! Montrez le QR ou le code ${m[1]} au comptoir.`,
      ms: `Nombor dipanggil! Tunjukkan QR atau kod ${m[1]} di kaunter.`,
      vi: `Quầy đã gọi số! Vui lòng xuất trình QR hoặc mã ${m[1]} để nhận món.`,
      id: `Nomor dipanggil! Tunjukkan QR atau kode ${m[1]} di kasir.`
    };
    return map[lang];
  }
  if ((m = s.match(/^核銷碼[:：]\s*([A-Z0-9*]+)$/))) {
    const map = { fr: `Code : ${m[1]}`, ms: `Kod: ${m[1]}`, vi: `Mã: ${m[1]}`, id: `Kode: ${m[1]}` };
    return map[lang];
  }
  if ((m = s.match(/^[（(]滿\s*\$(\d+)[）)]$/))) {
    const map = { fr: `(Min $${m[1]})`, ms: `(Min $${m[1]})`, vi: `(Tối thiểu $${m[1]})`, id: `(Min $${m[1]})` };
    return map[lang];
  }
  if ((m = s.match(/^最後同步時間[:：]\s*(.+)$/))) {
    const map = { fr: `Dernière sync : ${m[1]}`, ms: `Segerak terakhir: ${m[1]}`, vi: `Đồng bộ lúc: ${m[1]}`, id: `Sinkron terakhir: ${m[1]}` };
    return map[lang];
  }
  if ((m = s.match(/^第\s*(\d+)\s*次呼叫$/))) {
    const map = { fr: `Appel #${m[1]}`, ms: `Panggilan #${m[1]}`, vi: `Gọi lần ${m[1]}`, id: `Panggilan #${m[1]}` };
    return map[lang];
  }
  if ((m = s.match(/^已過\s*(\d+)\s*分$/))) {
    const map = { fr: `${m[1]} min écoulées`, ms: `${m[1]}m berlalu`, vi: `Đã qua ${m[1]} phút`, id: `${m[1]} mnt berlalu` };
    return map[lang];
  }
  if ((m = s.match(/^餐具\(\+\$(\d+)\)$/))) {
    const map = { fr: `Couverts (+$${m[1]})`, ms: `Alat makan (+$${m[1]})`, vi: `Dụng cụ (+$${m[1]})`, id: `Alat makan (+$${m[1]})` };
    return map[lang];
  }
  if ((m = s.match(/^目前預估約\s*(\d+)\s*分$/))) {
    const map = { fr: `Est. ~${m[1]} min`, ms: `Anggaran ~${m[1]} min`, vi: `Dự kiến ~${m[1]} phút`, id: `Estimasi ~${m[1]} mnt` };
    return map[lang];
  }
  if ((m = s.match(/^基礎備餐\s*(\d+)\s*分\s*[＋+]\s*佇列擁擠權重估算\s*(\d+)\s*分$/))) {
    const map = {
      fr: `Base ${m[1]} min + pondération file est. ${m[2]} min`,
      ms: `Asas ${m[1]}m + anggaran giliran ${m[2]}m`,
      vi: `Cơ bản ${m[1]}p + ước tính hàng chờ ${m[2]}p`,
      id: `Dasar ${m[1]} mnt + bobot antrean ${m[2]} mnt`
    };
    return map[lang];
  }
  if ((m = s.match(/^已結合今日近\s*(\d+)\s*筆真實出餐耗時（均時\s*(\d+)\s*分）動態校正$/))) {
    const map = {
      fr: `Calibré sur ${m[1]} temps réels aujourd’hui (moy. ${m[2]} min)`,
      ms: `Dikalibrasi dengan ${m[1]} masa sebenar hari ini (purata ${m[2]}m)`,
      vi: `Hiệu chỉnh từ ${m[1]} đơn thực tế hôm nay (TB ${m[2]} phút)`,
      id: `Dikalibrasi dari ${m[1]} waktu masak aktual hari ini (rata-rata ${m[2]} mnt)`
    };
    return map[lang];
  }
  if ((m = s.match(/^選餐顧問對話紀錄\s*\((\d+)\s*則\)$/))) {
    const map = { fr: `Historique IA (${m[1]})`, ms: `Sejarah Sembang (${m[1]})`, vi: `Lịch sử gợi ý (${m[1]})`, id: `Riwayat Asisten (${m[1]})` };
    return map[lang];
  }
  return null;
}

// ==================== 統一 8 語系擴充字典（揪團訂 v4、增收導購、下課取餐、小咪、外語備註翻譯） ====================
// 每則詞條均含 en / ja / ko / fr / ms / vi / id，t() 與 translateSystemText() 共用單一真相來源
const MEALFLOW_8LANG_PHRASES = {
  // --- 小咪 (Mimi) 品牌管家 ---
  '問問小咪': { en: 'Ask Mimi', ja: 'ミミに聞く', ko: '미미에게 묻기', fr: 'Demander à Mimi', ms: 'Tanya Mimi', vi: 'Hỏi Mimi', id: 'Tanya Mimi' },
  '小咪': { en: 'Mimi', ja: 'ミミ', ko: '미미', fr: 'Mimi', ms: 'Mimi', vi: 'Mimi', id: 'Mimi' },
  '已讀': { en: 'Read', ja: '既読', ko: '읽음', fr: 'Lu', ms: 'Dibaca', vi: 'Đã xem', id: 'Dibaca' },
  '小咪正在輸入中...': { en: 'Mimi is typing...', ja: 'ミミが入力中...', ko: '미미가 입력 중...', fr: 'Mimi écrit...', ms: 'Mimi sedang menaip...', vi: 'Mimi đang nhập...', id: 'Mimi sedang mengetik...' },
  '小咪選餐助手': { en: 'Mimi Meal Buddy', ja: 'ミミおすすめ案内', ko: '미미 메뉴 도우미', fr: 'Mimi Conseillère', ms: 'Mimi Pembantu Menu', vi: 'Mimi Trợ lý chọn món', id: 'Mimi Asisten Menu' },
  '小咪選餐小管家': { en: 'Mimi Meal Buddy', ja: 'ミミおすすめ案内', ko: '미미 메뉴 도우미', fr: 'Mimi Conseillère', ms: 'Mimi Pembantu Menu', vi: 'Mimi Trợ lý chọn món', id: 'Mimi Asisten Menu' },
  'MealFlow 小咪・你的選餐小管家': { en: 'MealFlow Mimi · Your Meal Buddy', ja: 'MealFlow ミミ・おすすめ案内係', ko: 'MealFlow 미미 · 메뉴 추천 도우미', fr: 'MealFlow Mimi · Conseillère repas', ms: 'MealFlow Mimi · Pembantu Menu', vi: 'MealFlow Mimi · Trợ lý chọn món', id: 'MealFlow Mimi · Asisten Menu' },
  '依即時排隊狀況幫你快速選餐': { en: 'Let Mimi pick the best & fastest meal for you', ja: 'リアルタイムの待ち時間でミミが最適メニューを提案', ko: '실시간 대기 현황으로 미미가 빠르게 메뉴를 추천해드려요', fr: 'Mimi choisit le plat le plus rapide pour vous', ms: 'Mimi bantu pilih makanan terpantas untuk anda', vi: 'Mimi chọn món ngon và nhanh nhất theo hàng chờ', id: 'Mimi pilihkan menu terenak & tercepat untukmu' },
  '小咪推薦加點': { en: "Mimi's Picks", ja: 'ミミのおすすめ追加', ko: '미미 추천 추가', fr: 'Suggestions de Mimi', ms: 'Cadangan Mimi', vi: 'Gợi ý từ Mimi', id: 'Rekomendasi Mimi' },
  '小咪預估依據': { en: 'Mimi Wait Basis', ja: 'ミミ予測根拠', ko: '미미 예측 근거', fr: 'Estimation Mimi', ms: 'Asas Anggaran Mimi', vi: 'Căn cứ dự đoán Mimi', id: 'Dasar Estimasi Mimi' },
  '動態候餐時間・小咪預估依據': { en: "Live Wait Time · Mimi's Estimate", ja: '待ち時間・ミミの予測根拠', ko: '실시간 대기 시간 · 미미 예측 근거', fr: 'Temps d’attente · Estimation de Mimi', ms: 'Masa Menunggu · Anggaran Mimi', vi: 'Thời gian chờ · Dự đoán của Mimi', id: 'Waktu Tunggu · Estimasi Mimi' },
  '小咪智慧備料預測': { en: 'Mimi Prep Forecast', ja: 'ミミ仕込み予測', ko: '미미 스마트 준비 예측', fr: 'Prévision prép. Mimi', ms: 'Ramalan Sediaan Mimi', vi: 'Dự báo chuẩn bị Mimi', id: 'Prediksi Persiapan Mimi' },
  '小咪已自動將備註翻譯為中文給廚房': { en: 'Mimi auto-translated your note to Chinese for the kitchen', ja: 'ミミがメモを厨房向けの中国語に自動翻訳しました', ko: '미미가 메모를 주방용 중국어로 자동 번역했어요', fr: 'Mimi a traduit votre note en chinois pour la cuisine', ms: 'Mimi menterjemah nota anda ke Bahasa Cina untuk dapur', vi: 'Mimi đã tự động dịch ghi chú sang tiếng Trung cho bếp', id: 'Mimi otomatis menerjemahkan catatanmu ke Mandarin untuk dapur' },
  '可用任何語言輸入備註，送出後小咪會自動翻譯成中文給廚房！': { en: 'Type in any language — Mimi auto-translates it to Chinese for the kitchen!', ja: '日本語で入力OK！送信後にミミが厨房向けの中国語へ自動翻訳します', ko: '한국어로 입력해도 돼요! 주문 시 미미가 주방용 중국어로 자동 번역합니다', fr: 'Écrivez dans votre langue : Mimi traduira automatiquement en chinois pour la cuisine !', ms: 'Tulis dalam mana-mana bahasa — Mimi akan terjemah automatik ke Bahasa Cina untuk dapur!', vi: 'Nhập bằng tiếng Việt thoải mái — Mimi sẽ tự dịch sang tiếng Trung cho bếp!', id: 'Tulis dalam bahasa apa saja — Mimi akan otomatis menerjemahkan ke Mandarin untuk dapur!' },
  '10分鐘內快取': { en: 'Ready in 10 min', ja: '10分以内で受取', ko: '10분 이내 픽업', fr: 'Prêt en 10 min', ms: 'Siap dlm 10 min', vi: 'Nhận trong 10 phút', id: 'Siap dlm 10 mnt' },
  '你是誰？': { en: 'Who are you?', ja: 'あなたは誰？', ko: '너는 누구야?', fr: 'Qui es-tu ?', ms: 'Siapa kamu?', vi: 'Bạn là ai?', id: 'Kamu siapa?' },
  '● 在線中 · 你的 MealFlow 專屬點餐小管家': { en: '● Online · Your MealFlow AI Meal Buddy', ja: '● オンライン · MealFlow専属AIアシスタント', ko: '● 온라인 · MealFlow 전용 AI 도우미', fr: '● En ligne · Votre assistante IA MealFlow', ms: '● Dalam talian · Pembantu AI MealFlow anda', vi: '● Trực tuyến · Trợ lý AI MealFlow của bạn', id: '● Online · Asisten AI MealFlow kamu' },
  '● 在線中 · MealFlow 點餐小管家': { en: '● Online · MealFlow AI Buddy', ja: '● オンライン · MealFlow案内係', ko: '● 온라인 · MealFlow AI 도우미', fr: '● En ligne · Assistante MealFlow', ms: '● Dalam talian · Pembantu MealFlow', vi: '● Trực tuyến · Trợ lý MealFlow', id: '● Online · Asisten MealFlow' },
  '允許接單': { en: 'Accepting', ja: '受付中', ko: '주문 허용', fr: 'Commandes ouvertes', ms: 'Terima Pesanan', vi: 'Đang nhận đơn', id: 'Terima Pesanan' },
  '暫停接單': { en: 'Orders Paused', ja: '受付停止', ko: '주문 중지', fr: 'Commandes en pause', ms: 'Pesanan Dijeda', vi: 'Tạm ngưng nhận đơn', id: 'Pesanan Dijeda' },
  '允許接單 (點此切換)': { en: 'Accepting Orders (Tap to Pause)', ja: '受付中 (切替)', ko: '주문 허용 (전환)', fr: 'Commandes ouvertes (Pause)', ms: 'Terima Pesanan (Jeda)', vi: 'Đang nhận đơn (Tạm ngưng)', id: 'Terima Pesanan (Jeda)' },
  '暫停接單 (點此恢復)': { en: 'Orders Paused (Tap to Resume)', ja: '受付停止 (再開)', ko: '주문 중지 (재개)', fr: 'En pause (Reprendre)', ms: 'Dijeda (Sambung)', vi: 'Tạm ngưng (Mở lại)', id: 'Dijeda (Lanjutkan)' },
  '非營業・可預約': { en: 'Pre-order Open', ja: '営業時間外・予約可', ko: '영업 외 · 예약 가능', fr: 'Précommande ouverte', ms: 'Pra-pesanan Dibuka', vi: 'Đặt trước mở', id: 'Pre-order Dibuka' },
  '去預約 ➔': { en: 'Pre-order ➔', ja: '予約する ➔', ko: '예약하기 ➔', fr: 'Précommander ➔', ms: 'Pra-pesan ➔', vi: 'Đặt trước ➔', id: 'Pre-order ➔' },
  '傳訊息給小咪...': { en: 'Message Mimi...', ja: 'ミミにメッセージ…', ko: '미미에게 메시지 보내기...', fr: 'Écrire à Mimi...', ms: 'Mesej Mimi...', vi: 'Nhắn tin cho Mimi...', id: 'Kirim pesan ke Mimi...' },
  'LINE 綁定通知': { en: 'LINE Pickup Alerts', ja: 'LINE受取通知連携', ko: 'LINE 픽업 알림 연동', fr: 'Alertes LINE', ms: 'Notifikasi LINE', vi: 'Thông báo LINE', id: 'Notifikasi LINE' },
  'MealFlow 即時取餐提醒': { en: 'MealFlow Live Pickup Alert', ja: 'MealFlow即時受取アラート', ko: 'MealFlow 실시간 픽업 알림', fr: 'Alerte retrait MealFlow', ms: 'Amaran Ambil MealFlow', vi: 'Thông báo nhận món MealFlow', id: 'Notifikasi Ambil MealFlow' },
  '餐點做好，LINE 立刻通知你！': { en: 'Get a LINE Alert When Ready!', ja: '完成したらLINEですぐ通知！', ko: '조리 완료 시 LINE으로 즉시 알림!', fr: 'Alerte LINE dès que c’est prêt !', ms: 'Terima notifikasi LINE sebaik siap!', vi: 'Nhận thông báo LINE ngay khi món xong!', id: 'Dapat notif LINE begitu pesanan siap!' },
  '按一下按鈕即可完成綁定，不用再一直盯著螢幕等叫號。': { en: 'One tap to connect — no need to stare at the screen waiting.', ja: 'ワンタップで連携完了。画面を見続けなくてOK！', ko: '버튼 한 번으로 연동 끝! 화면을 계속 볼 필요 없어요.', fr: 'Un clic suffit, plus besoin de surveiller l’écran.', ms: 'Satu ketik sahaja — tak perlu tunggu depan skrin.', vi: 'Chỉ 1 chạm để liên kết — không cần nhìn màn hình chờ.', id: 'Cukup 1 ketuk — tak perlu pantau layar terus.' },
  '使用 LINE 一鍵綁定': { en: 'Bind with LINE (1-Tap)', ja: 'LINEでワンタップ連携', ko: 'LINE으로 원클릭 연동', fr: 'Lier avec LINE (1 clic)', ms: 'Paut dengan LINE (1 Ketik)', vi: 'Liên kết LINE (1 chạm)', id: 'Tautkan LINE (1 Ketuk)' },
  '改用 Email 通知／進階設定（選填）': { en: 'Use Email / Advanced Settings (Optional)', ja: 'メール通知・詳細設定（任意）', ko: '이메일 알림 / 고급 설정 (선택)', fr: 'Email / Paramètres avancés (optionnel)', ms: 'Guna Emel / Tetapan Lanjutan (Pilihan)', vi: 'Dùng Email / Cài đặt nâng cao (Tùy chọn)', id: 'Pakai Email / Pengaturan Lanjutan (Opsional)' },
  'AI 翻譯菜單': { en: 'AI Translate Menu', ja: 'AIメニュー翻訳', ko: 'AI 메뉴 번역', fr: 'Traduction IA du menu', ms: 'Terjemah Menu AI', vi: 'Dịch thực đơn AI', id: 'Terjemahkan Menu AI' },
  'AI 菜單辨識': { en: 'AI Menu Scan', ja: 'AIメニュー認識', ko: 'AI 메뉴 인식', fr: 'Scan IA du menu', ms: 'Imbas Menu AI', vi: 'Nhận diện thực đơn AI', id: 'Pindai Menu AI' },
  '100元內超值': { en: 'Under NT$100', ja: 'NT$100以内', ko: 'NT$100 이하', fr: 'Moins de NT$100', ms: 'Bawah NT$100', vi: 'Dưới NT$100', id: 'Di bawah NT$100' },
  '高蛋白大份量': { en: 'High Protein', ja: '高タンパク大盛', ko: '고단백 푸짐하게', fr: 'Riche en protéines', ms: 'Tinggi Protein', vi: 'Nhiều đạm no lâu', id: 'Tinggi Protein' },
  '辣味免排隊': { en: 'Spicy & Fast', ja: 'ピリ辛・待ちなし', ko: '매콤 & 빠른 픽업', fr: 'Épicé & Rapide', ms: 'Pedas & Cepat', vi: 'Cay & Không chờ', id: 'Pedas & Cepat' },
  '輸入想吃的口味、預算或「哪家最快？」...': { en: 'Ask Mimi for flavors, budget, or fastest pickup...', ja: '食べたい味や予算、「どこが一番早い？」など聞いてね…', ko: '원하는 맛, 예산, 가장 빠른 매장 등을 물어보세요...', fr: 'Demandez à Mimi un goût, un budget ou le plus rapide...', ms: 'Tanya Mimi tentang rasa, bajet atau paling cepat...', vi: 'Hỏi Mimi về khẩu vị, ngân sách hoặc quán nhanh nhất...', id: 'Tanya Mimi soal rasa, budget, atau paling cepat...' },
  '發送': { en: 'Send', ja: '送信', ko: '전송', fr: 'Envoyer', ms: 'Hantar', vi: 'Gửi', id: 'Kirim' },

  // --- Plan A + B：增收導購、下課取餐、熱銷徽章、完餐回饋 ---
  '最多人加': { en: 'Popular Add-on', ja: '人気追加', ko: '인기 추가', fr: 'Très ajouté', ms: 'Paling ditambah', vi: 'Hay thêm nhất', id: 'Sering ditambah' },
  '最多人點': { en: 'Most Picked', ja: '一番人気', ko: '가장 인기', fr: 'Très choisi', ms: 'Paling dipilih', vi: 'Chọn nhiều nhất', id: 'Paling dipilih' },
  '本週熱銷': { en: 'Hot This Week', ja: '今週の人気', ko: '이번 주 인기', fr: 'Tendance', ms: 'Laris Minggu Ini', vi: 'Bán chạy tuần này', id: 'Laris Minggu Ini' },
  '搭套餐': { en: 'Pair', ja: 'セット追加', ko: '세트 추가', fr: 'Duo', ms: 'Padankan', vi: 'Ghép combo', id: 'Paketkan' },
  '結帳順手帶 · 人氣小點／飲品': { en: 'Quick Checkout Add-ons', ja: 'お会計ついでに人気の一品', ko: '결제 전 인기 곁들임 추가', fr: 'Petits extras avant paiement', ms: 'Tambahan Pantas Sebelum Bayar', vi: 'Thêm nhanh món phụ & đồ uống', id: 'Tambah Cepat Camilan / Minuman' },
  '點一下直接加購': { en: '1-tap add', ja: 'ワンタップ追加', ko: '원탭 추가', fr: 'Ajout 1 clic', ms: 'Tambah 1 ketik', vi: 'Chạm 1 lần thêm', id: 'Tambah 1 ketuk' },
  '帶走': { en: 'Add', ja: '追加', ko: '담기', fr: 'Ajouter', ms: 'Tambah', vi: 'Thêm', id: 'Tambah' },
  '下課準時拿': { en: 'Class-Break Pickup', ja: '休み時間ピッタリ受取', ko: '쉬는 시간 딱 맞춰 픽업', fr: 'Retrait intercours', ms: 'Ambil Waktu Rehat', vi: 'Nhận đúng giờ tan học', id: 'Ambil Pas Jam Istirahat' },
  '再點一次': { en: 'Order Again', ja: 'もう一度注文', ko: '다시 주문', fr: 'Recommander', ms: 'Pesan Lagi', vi: 'Đặt lại nhanh', id: 'Pesan Lagi' },
  '大家都在點的人氣餐點：': { en: 'Popular picks instead:', ja: '代わりに人気のメニュー：', ko: '대신 인기 메뉴는 어떠세요:', fr: 'Plats populaires à la place :', ms: 'Pilihan popular lain:', vi: 'Món bán chạy gợi ý:', id: 'Pilihan populer lainnya:' },
  '等餐不想一直盯螢幕？': { en: 'Skip watching the screen!', ja: '画面を見続けなくてOK！', ko: '화면을 계속 보지 않아도 돼요!', fr: 'Ne restez pas collé à l’écran !', ms: 'Tak perlu tunggu depan skrin!', vi: 'Không cần nhìn màn hình chờ!', id: 'Tak perlu pantau layar terus!' },
  '綁定 LINE，餐點做好自動傳訊息通知取餐，還享下次常點快選': { en: 'Bind LINE for automatic pickup alerts & faster reorders', ja: 'LINE連携で完成時に自動通知、次回からリピート注文も簡単', ko: 'LINE 연동 시 조리 완료 자동 알림 및 간편 재주문 제공', fr: 'Liez LINE pour être averti dès que c’est prêt', ms: 'Pautkan LINE untuk notifikasi automatik apabila siap', vi: 'Liên kết LINE để nhận thông báo tự động khi món xong', id: 'Tautkan LINE untuk notifikasi otomatis saat pesanan siap' },
  '1 秒綁定': { en: 'Bind LINE', ja: 'LINE連携', ko: 'LINE 연동', fr: 'Lier LINE', ms: 'Paut LINE', vi: 'Liên kết', id: 'Tautkan' },
  '這餐吃得還滿意嗎？（1 秒快速回饋）': { en: 'How was your meal? (1-tap feedback)', ja: 'お味はいかがでしたか？（1タップ評価）', ko: '식사는 만족스러우셨나요? (1초 평가)', fr: 'Comment était votre repas ? (1 clic)', ms: 'Bagaimana hidangan anda? (1 ketik)', vi: 'Bữa ăn thế nào? (Đánh giá 1 chạm)', id: 'Bagaimana makanannya? (1 ketuk)' },
  '感謝你的餐點回饋！': { en: 'Thanks for rating this meal!', ja: 'ご評価ありがとうございます！', ko: '소중한 평가 감사합니다!', fr: 'Merci pour votre avis !', ms: 'Terima kasih atas maklum balas anda!', vi: 'Cảm ơn đánh giá của bạn!', id: 'Terima kasih atas ulasannya!' },
  '超好吃': { en: 'Loved it', ja: '最高！', ko: '최고예요', fr: 'Délicieux', ms: 'Sedap gila', vi: 'Rất ngon', id: 'Enak banget' },
  '這餐吃得還滿意嗎？': { en: 'How was your meal?', ja: 'お味はいかがでしたか？', ko: '식사는 만족스러우셨나요?', fr: 'Comment était votre repas ?', ms: 'Bagaimana hidangan anda?', vi: 'Bữa ăn thế nào?', id: 'Bagaimana makanannya?' },
  '感謝您的寶貴回饋！': { en: 'Thank you for your feedback!', ja: '貴重なご意見ありがとうございます！', ko: '소중한 피드백 감사합니다!', fr: 'Merci pour votre avis !', ms: 'Terima kasih atas maklum balas anda!', vi: 'Cảm ơn đánh giá của bạn!', id: 'Terima kasih atas masukannya!' },
  '送出回饋': { en: 'Submit Feedback', ja: 'フィードバックを送信', ko: '피드백 보내기', fr: 'Envoyer l’avis', ms: 'Hantar Maklum Balas', vi: 'Gửi đánh giá', id: 'Kirim Masukan' },
  '送出改進建議': { en: 'Submit Suggestion', ja: '改善提案を送信', ko: '개선 의견 보내기', fr: 'Envoyer la suggestion', ms: 'Hantar Cadangan', vi: 'Gửi góp ý', id: 'Kirim Saran' },
  '正在確認 LINE Pay 付款': { en: 'Confirming LINE Pay Payment', ja: 'LINE Pay 決済を確認中', ko: 'LINE Pay 결제 확인 중', fr: 'Confirmation LINE Pay...', ms: 'Mengesahkan LINE Pay...', vi: 'Đang xác nhận LINE Pay...', id: 'Mengonfirmasi LINE Pay...' },
  '還不錯': { en: 'Good', ja: 'おいしい', ko: '좋아요', fr: 'Bien', ms: 'Okay', vi: 'Khá ngon', id: 'Lumayan' },
  '可改進': { en: 'Could improve', ja: '改善希望', ko: '아쉬워요', fr: 'À améliorer', ms: 'Boleh baik', vi: 'Cần cải thiện', id: 'Bisa ditingkatkan' },
  '感謝你的五星好評！老闆收到超開心 🎉': { en: 'Thanks for the love!', ja: '高評価ありがとうございます！', ko: '최고의 평가 감사합니다!', fr: 'Merci pour ce super avis !', ms: 'Terima kasih banyak!', vi: 'Cảm ơn đánh giá tuyệt vời của bạn!', id: 'Terima kasih atas bintang limanya!' },
  '感謝回饋，我們會越做越好 👍': { en: 'Thanks for your feedback!', ja: 'ご意見ありがとうございます！', ko: '소중한 의견 감사합니다!', fr: 'Merci pour votre retour !', ms: 'Terima kasih atas maklum balas!', vi: 'Cảm ơn góp ý của bạn!', id: 'Terima kasih atas masukannya!' },
  '已收到你的寶貴建議，下次會改進！': { en: 'Feedback noted — we will improve!', ja: '貴重なご意見ありがとうございます。改善に活かします！', ko: '소중한 의견 반영하겠습니다!', fr: 'Merci, nous allons nous améliorer !', ms: 'Cadangan diterima, kami akan perbaiki!', vi: 'Đã ghi nhận góp ý, quán sẽ cải thiện!', id: 'Saran diterima, kami akan perbaiki!' },

  // --- 揪團訂 v4（全 8 國多語） ---
  '揪團訂': { en: 'Group Order', ja: 'グループ注文', ko: '함께 주문', fr: 'Commande groupée', ms: 'Pesanan Kumpulan', vi: 'Đặt nhóm', id: 'Pesan Bareng' },
  '揪團中': { en: 'In Group', ja: 'グループ中', ko: '그룹 중', fr: 'En groupe', ms: 'Dalam Kumpulan', vi: 'Đang đặt nhóm', id: 'Dalam Grup' },
  '揪團一起訂': { en: 'Group Order', ja: 'みんなでグループ注文', ko: '함께 주문하기', fr: 'Commander en groupe', ms: 'Pesan Berkumpulan', vi: 'Đặt nhóm cùng nhau', id: 'Pesan Bareng' },
  '設好截單日期時間與留言，大家各自點、自動算分帳': { en: 'Set cutoff date & time, order together & split automatically', ja: '締切日時と伝言を設定して、各自注文・自動割り勘', ko: '마감 일시와 공지를 설정하고 각자 주문・자동 정산', fr: 'Fixez la date limite, commandez ensemble et partagez l’addition', ms: 'Tetapkan tarikh tutup, pesan bersama & bahagi bil automatik', vi: 'Đặt hạn chốt đơn, mỗi người tự chọn và tự chia tiền', id: 'Atur batas waktu, pesan bareng & hitung patungan otomatis' },
  '我要開團': { en: 'Create Group', ja: 'グループ作成', ko: '그룹 만들기', fr: 'Créer un groupe', ms: 'Buat Kumpulan', vi: 'Tạo nhóm', id: 'Buat Grup' },
  '加入揪團': { en: 'Join Group', ja: 'グループ参加', ko: '그룹 참여', fr: 'Rejoindre', ms: 'Sertai Kumpulan', vi: 'Tham gia nhóm', id: 'Gabung Grup' },
  '選擇餐廳': { en: 'Store', ja: '店舗を選択', ko: '매장 선택', fr: 'Restaurant', ms: 'Pilih Kedai', vi: 'Chọn quán', id: 'Pilih Toko' },
  '你的名字（主揪）*': { en: 'Your Name (Host) *', ja: 'あなたの名前（幹事）*', ko: '내 이름 (방장) *', fr: 'Votre nom (Organisateur) *', ms: 'Nama Anda (Ketua) *', vi: 'Tên của bạn (Trưởng nhóm) *', id: 'Namamu (Host) *' },
  '例：阿明（會印在餐點標籤上）': { en: 'e.g. Alex (printed on food labels)', ja: '例：タロウ（商品ラベルに印刷）', ko: '예: 민수 (음식 라벨에 표시)', fr: 'ex. Alex (imprimé sur l’étiquette)', ms: 'cth. Ali (dicetak pada label)', vi: 'VD: Minh (in trên tem món)', id: 'cth. Budi (dicetak di label)' },
  '截單日期與時間': { en: 'Order Cutoff', ja: '注文締切日時', ko: '주문 마감 일시', fr: 'Date & heure limite', ms: 'Tarikh & Masa Tutup', vi: 'Ngày giờ chốt đơn', id: 'Tanggal & Jam Tutup' },
  '由主揪手動收單': { en: 'Manual close by Host', ja: '幹事が手動で締切', ko: '방장이 수동 마감', fr: 'Clôture manuelle', ms: 'Tutup manual oleh ketua', vi: 'Trưởng nhóm tự chốt', id: 'Tutup manual oleh host' },
  '請選擇晚於現在的時間': { en: 'Pick a future time', ja: '現在より後の日時を選択', ko: '현재 이후 시간을 선택하세요', fr: 'Choisissez une heure future', ms: 'Pilih masa akan datang', vi: 'Chọn thời gian sau hiện tại', id: 'Pilih waktu yang akan datang' },
  '15 分後': { en: '15m', ja: '15分後', ko: '15분 후', fr: '15 min', ms: '15 min', vi: '15 phút', id: '15 mnt' },
  '30 分後': { en: '30m', ja: '30分後', ko: '30분 후', fr: '30 min', ms: '30 min', vi: '30 phút', id: '30 mnt' },
  '1 小時後': { en: '1h', ja: '1時間後', ko: '1시간 후', fr: '1 heure', ms: '1 jam', vi: '1 giờ', id: '1 jam' },
  '指定日期時間': { en: 'Date & Time', ja: '日時指定', ko: '날짜/시간 지정', fr: 'Date & heure', ms: 'Tarikh & Masa', vi: 'Chọn ngày giờ', id: 'Pilih Tanggal' },
  '不限時間': { en: 'No Limit', ja: '制限なし', ko: '제한 없음', fr: 'Sans limite', ms: 'Tiada Had', vi: 'Không giới hạn', id: 'Tanpa Batas' },
  '今天': { en: 'Today', ja: '今日', ko: '오늘', fr: 'Aujourd’hui', ms: 'Hari ini', vi: 'Hôm nay', id: 'Hari ini' },
  '明天': { en: 'Tomorrow', ja: '明日', ko: '내일', fr: 'Demain', ms: 'Esok', vi: 'Ngày mai', id: 'Besok' },
  '後天': { en: '+2 Days', ja: '明後日', ko: '모레', fr: 'Après-demain', ms: 'Lusa', vi: 'Ngày kia', id: 'Lusa' },
  '截單日期（可選未來 14 天）': { en: 'Cutoff Date (up to 14 days)', ja: '締切日（14日先まで）', ko: '마감 날짜 (최대 14일)', fr: 'Date limite (14 j max)', ms: 'Tarikh tutup (14 hari)', vi: 'Ngày chốt (tối đa 14 ngày)', id: 'Tanggal tutup (maks 14 hari)' },
  '截單時間': { en: 'Cutoff Time', ja: '締切時刻', ko: '마감 시각', fr: 'Heure limite', ms: 'Masa tutup', vi: 'Giờ chốt đơn', id: 'Jam tutup' },
  '主揪留言 / 給團員的話（選填）': { en: 'Host Announcement (Optional)', ja: '幹事からのメッセージ（任意）', ko: '방장 공지 / 메모 (선택)', fr: 'Message de l’organisateur (Optionnel)', ms: 'Nota Ketua (Pilihan)', vi: 'Lời nhắn trưởng nhóm (Tùy chọn)', id: 'Catatan Host (Opsional)' },
  '例：先 LINE Pay 轉帳給我、12:15 在教室門口發餐...': { en: 'e.g. Pay via LINE Pay, pickup at 12:15...', ja: '例：LINE Payで送金してね、12:15に教室前で配布…', ko: '예: LINE Pay로 송금해주세요, 12:15 강의실 앞 배부...', fr: 'ex. Payez par LINE Pay, retrait à 12h15...', ms: 'cth. Bayar melalui LINE Pay, ambil jam 12:15...', vi: 'VD: Chuyển khoản LINE Pay trước, 12:15 phát ở cửa lớp...', id: 'cth. Transfer LINE Pay dulu, ambil jam 12:15...' },
  '先 LINE Pay 轉帳給我': { en: 'Transfer via LINE Pay', ja: '先にLINE Payで送金してね', ko: '먼저 LINE Pay로 송금해주세요', fr: 'Virement LINE Pay', ms: 'Bayar LINE Pay dahulu', vi: 'Chuyển LINE Pay trước', id: 'Transfer LINE Pay dulu' },
  '取餐時再給現金': { en: 'Cash on pickup', ja: '受取時に現金でOK', ko: '픽업 시 현금 정산', fr: 'Espèces au retrait', ms: 'Tunai semasa ambil', vi: 'Trả tiền mặt khi nhận', id: 'Tunai saat ambil' },
  '準時收單逾時不候': { en: 'Closes strictly on time', ja: '時間厳守で締め切ります', ko: '정시 마감합니다', fr: 'Clôture stricte à l’heure', ms: 'Tutup tepat pada masanya', vi: 'Chốt đúng giờ', id: 'Tutup tepat waktu' },
  '進階設定（團名／每人預算／預計取餐時間）': { en: 'More options (title / budget / pickup)', ja: '詳細設定（グループ名・予算・受取予定）', ko: '고급 설정 (그룹명 / 예산 / 예정 픽업)', fr: 'Plus d’options (titre / budget / retrait)', ms: 'Pilihan lanjut (tajuk / bajet / ambil)', vi: 'Cài đặt nâng cao (tên / ngân sách / giờ lấy)', id: 'Pengaturan lanjutan (judul / budget / ambil)' },
  '收合進階設定（團名／預算／預計取餐日）': { en: 'Hide extra options', ja: '詳細設定を閉じる', ko: '고급 설정 접기', fr: 'Masquer les options', ms: 'Sembunyi pilihan', vi: 'Thu gọn cài đặt', id: 'Tutup pengaturan' },
  '揪團名稱（選填）': { en: 'Group Title (Optional)', ja: 'グループ名（任意）', ko: '그룹 이름 (선택)', fr: 'Nom du groupe (Optionnel)', ms: 'Nama Kumpulan (Pilihan)', vi: 'Tên nhóm (Tùy chọn)', id: 'Nama Grup (Opsional)' },
  '每人預算上限（選填）': { en: 'Budget / Person (Optional)', ja: '1人あたりの予算（任意）', ko: '1인 예산 상한 (선택)', fr: 'Budget / pers. (Optionnel)', ms: 'Bajet / Orang (Pilihan)', vi: 'Ngân sách / người', id: 'Budget / Orang' },
  '預計取餐日（預約訂餐用，選填）': { en: 'Planned Pickup Date', ja: '受取予定日（予約用）', ko: '예정 픽업 날짜', fr: 'Date de retrait prévue', ms: 'Tarikh Ambil Dirancang', vi: 'Ngày lấy dự kiến', id: 'Tanggal Ambil Rencana' },
  '預計取餐時間（選填）': { en: 'Planned Pickup Time', ja: '受取予定時刻', ko: '예정 픽업 시간', fr: 'Heure de retrait prévue', ms: 'Masa Ambil Dirancang', vi: 'Giờ lấy dự kiến', id: 'Jam Ambil Rencana' },
  '建立揪團並取得邀請連結': { en: 'Create Group & Get Invite Link', ja: 'グループ作成・招待リンク取得', ko: '그룹 만들고 초대 링크 받기', fr: 'Créer et obtenir le lien', ms: 'Buat Kumpulan & Dapatkan Pautan', vi: 'Tạo nhóm & Lấy link mời', id: 'Buat Grup & Ambil Link' },
  '建立中...': { en: 'Creating...', ja: '作成中…', ko: '생성 중...', fr: 'Création...', ms: 'Sedang dibuat...', vi: 'Đang tạo...', id: 'Membuat...' },
  '一鍵套用': { en: 'Apply', ja: '適用', ko: '적용', fr: 'Appliquer', ms: 'Guna', vi: 'Áp dụng', id: 'Terapkan' },
  '團號或邀請連結': { en: 'Group Code or Invite Link', ja: 'グループコードまたは招待リンク', ko: '그룹 코드 또는 초대 링크', fr: 'Code ou lien d’invitation', ms: 'Kod atau Pautan Jemputan', vi: 'Mã nhóm hoặc link mời', id: 'Kode Grup atau Link' },
  '你的名字 *': { en: 'Your Name *', ja: 'あなたの名前 *', ko: '내 이름 *', fr: 'Votre nom *', ms: 'Nama Anda *', vi: 'Tên của bạn *', id: 'Namamu *' },
  '例：小美（讓大家知道這份是你的）': { en: 'e.g. Amy', ja: '例：ハナコ', ko: '예: 지민', fr: 'ex. Camille', ms: 'cth. Siti', vi: 'VD: Lan', id: 'cth. Rani' },
  '加入揪團並開始點餐': { en: 'Join & Pick Food', ja: '参加して注文をはじめる', ko: '참여하고 메뉴 고르기', fr: 'Rejoindre et commander', ms: 'Sertai & Pilih Makanan', vi: 'Tham gia & Chọn món', id: 'Gabung & Pilih Menu' },
  '加入中...': { en: 'Joining...', ja: '参加中…', ko: '참여 중...', fr: 'Connexion...', ms: 'Menyertai...', vi: 'Đang vào...', id: 'Bergabung...' },
  '回到該團': { en: 'Go to Group', ja: 'グループへ戻る', ko: '그룹으로 이동', fr: 'Aller au groupe', ms: 'Ke Kumpulan', vi: 'Về nhóm đó', id: 'Ke Grup' },
  '揪團代碼（點一下複製）': { en: 'Group Code · Tap to Copy', ja: 'グループコード（タップでコピー）', ko: '그룹 코드 (탭하여 복사)', fr: 'Code groupe (toucher pour copier)', ms: 'Kod Kumpulan (ketik untuk salin)', vi: 'Mã nhóm (chạm để sao chép)', id: 'Kode Grup (ketuk untuk salin)' },
  '複製邀請連結': { en: 'Copy Link', ja: 'リンクをコピー', ko: '초대 링크 복사', fr: 'Copier le lien', ms: 'Salin Pautan', vi: 'Sao chép link', id: 'Salin Link' },
  '收合 QR': { en: 'Hide QR', ja: 'QRを閉じる', ko: 'QR 닫기', fr: 'Masquer QR', ms: 'Tutup QR', vi: 'Ẩn QR', id: 'Tutup QR' },
  '請朋友掃碼即可直接加入點餐': { en: 'Scan to join this group order', ja: 'QRコード読み取りでそのまま参加できます', ko: 'QR 스캔으로 바로 그룹 주문에 참여할 수 있어요', fr: 'Scannez pour rejoindre la commande', ms: 'Imbas untuk sertai pesanan kumpulan', vi: 'Quét mã để vào chọn món ngay', id: 'Pindai untuk langsung gabung pesan' },
  '點餐中': { en: 'Open', ja: '注文受付中', ko: '주문 중', fr: 'Ouvert', ms: 'Dibuka', vi: 'Đang mở', id: 'Dibuka' },
  '已鎖單': { en: 'Locked', ja: 'ロック済', ko: '잠김', fr: 'Verrouillé', ms: 'Dikunci', vi: 'Đã khóa', id: 'Dikunci' },
  '已截止': { en: 'Closed', ja: '締切済', ko: '마감됨', fr: 'Clos', ms: 'Ditutup', vi: 'Đã chốt', id: 'Ditutup' },
  '主揪': { en: 'Host', ja: '幹事', ko: '방장', fr: 'Hôte', ms: 'Ketua', vi: 'Trưởng nhóm', id: 'Host' },
  '已選好': { en: 'Ready', ja: '選択完了', ko: '선택 완료', fr: 'Prêt', ms: 'Sedia', vi: 'Đã xong', id: 'Siap' },
  '選餐中': { en: 'Picking', ja: '選択中', ko: '고르는 중', fr: 'En cours', ms: 'Memilih', vi: 'Đang chọn', id: 'Memilih' },
  '未點餐': { en: 'Waiting', ja: '未注文', ko: '미주문', fr: 'En attente', ms: 'Belum pesan', vi: 'Chưa chọn', id: 'Belum pesan' },
  '未收款': { en: 'Unpaid', ja: '未回収', ko: '미수금', fr: 'Impayé', ms: 'Belum bayar', vi: 'Chưa thu', id: 'Belum bayar' },
  '✓ 已收': { en: '✓ Paid', ja: '✓ 回収済', ko: '✓ 수금완료', fr: '✓ Payé', ms: '✓ Dibayar', vi: '✓ Đã thu', id: '✓ Lunas' },
  '幫他點': { en: 'Order', ja: '代理注文', ko: '대신 담기', fr: 'Commander', ms: 'Pesan utk dia', vi: 'Đặt hộ', id: 'Pesankan' },
  '代點': { en: 'Add Friend', ja: '代理追加', ko: '대신 담기', fr: 'Ajouter ami', ms: 'Tambah rakan', vi: 'Đặt hộ', id: 'Tambah teman' },
  '複製分帳': { en: 'Split', ja: '割り勘コピー', ko: '정산 복사', fr: 'Partager', ms: 'Salin Bil', vi: 'Chia tiền', id: 'Salin Patungan' },
  '複製分帳明細': { en: 'Copy Split', ja: '割り勘明細コピー', ko: '정산 내역 복사', fr: 'Copier le partage', ms: 'Salin Pecahan', vi: 'Sao chép chia tiền', id: 'Salin Rincian' },
  '複製未付提醒': { en: 'Unpaid List', ja: '未払いリマインド', ko: '미납자 알림 복사', fr: 'Rappel impayés', ms: 'Peringatan Belum Bayar', vi: 'Nhắc chưa trả', id: 'Pengingat Belum Bayar' },
  '裝同一袋': { en: 'One Bag', ja: '一袋にまとめる', ko: '한 봉지에 담기', fr: 'Un seul sac', ms: 'Satu beg', vi: 'Chung 1 túi', id: 'Satu kantong' },
  '分開裝': { en: 'Separate', ja: '別々に分ける', ko: '따로 담기', fr: 'Séparés', ms: 'Asingkan', vi: 'Để riêng', id: 'Dipisah' },
  '請選擇': { en: 'Choose', ja: '選択してください', ko: '선택하세요', fr: 'Choisir', ms: 'Sila pilih', vi: 'Hãy chọn', id: 'Silakan pilih' },
  '尚未選擇': { en: 'Not chosen', ja: '未選択', ko: '미선택', fr: 'Non choisi', ms: 'Belum pilih', vi: 'Chưa chọn', id: 'Belum dipilih' },
  '各團員炸物裝袋設定（每人分開選擇）': { en: 'Per-Member Fried Item Bagging', ja: 'メンバー別 揚げ物袋分け設定', ko: '멤버별 튀김 포장 설정', fr: 'Emballage fritures par personne', ms: 'Pembungkusan Gorengan Mengikut Ahli', vi: 'Đóng gói đồ chiên theo từng người', id: 'Kemasan Gorengan Per Orang' },
  '去菜單挑選餐點': { en: 'Browse Menu & Order', ja: 'メニューから選ぶ', ko: '메뉴 고르러 가기', fr: 'Parcourir le menu', ms: 'Pilih dari Menu', vi: 'Xem thực đơn & chọn món', id: 'Pilih Menu' },
  '去菜單選我的餐點': { en: 'Pick My Food', ja: '自分の料理を選ぶ', ko: '내 메뉴 고르기', fr: 'Choisir mon plat', ms: 'Pilih Makanan Saya', vi: 'Chọn món của tôi', id: 'Pilih Menuku' },
  '回菜單點餐': { en: 'Menu', ja: 'メニューへ', ko: '메뉴로', fr: 'Menu', ms: 'Menu', vi: 'Thực đơn', id: 'Menu' },
  '回菜單繼續加點': { en: 'Add More', ja: 'さらに追加', ko: '더 담기', fr: 'Ajouter plus', ms: 'Tambah Lagi', vi: 'Chọn thêm', id: 'Tambah Lagi' },
  '公告 / 截單': { en: 'Settings', ja: '伝言・締切', ko: '공지 / 마감', fr: 'Réglages', ms: 'Tetapan', vi: 'Thông báo / Hạn', id: 'Pengaturan' },
  '鎖單': { en: 'Lock', ja: 'ロック', ko: '잠그기', fr: 'Verrouiller', ms: 'Kunci', vi: 'Khóa', id: 'Kunci' },
  '解鎖': { en: 'Unlock', ja: '解除', ko: '잠금 해제', fr: 'Déverrouiller', ms: 'Buka Kunci', vi: 'Mở khóa', id: 'Buka Kunci' },
  '解散': { en: 'Dissolve', ja: '解散', ko: '해산', fr: 'Dissoudre', ms: 'Bubar', vi: 'Giải tán', id: 'Bubarkan' },
  '離開此揪團': { en: 'Leave Group', ja: 'グループを出る', ko: '그룹 나가기', fr: 'Quitter le groupe', ms: 'Keluar Kumpulan', vi: 'Rời nhóm', id: 'Keluar Grup' },
  '還想修改我的餐點': { en: 'Edit My Items', ja: '注文を変更する', ko: '내 메뉴 수정하기', fr: 'Modifier mes plats', ms: 'Ubah Pesanan Saya', vi: 'Sửa món của tôi', id: 'Ubah Pesananku' },
  '主揪已鎖單結帳中...': { en: 'Host is checking out...', ja: '幹事が会計手続き中…', ko: '방장이 결제 진행 중...', fr: 'L’hôte passe commande...', ms: 'Ketua sedang membuat bayaran...', vi: 'Trưởng nhóm đang thanh toán...', id: 'Host sedang checkout...' },
  '已過截止時間，等待主揪結帳...': { en: 'Cutoff passed, waiting for Host...', ja: '締切を過ぎました。幹事の会計待ち…', ko: '마감 시간이 지났습니다. 결제 대기 중...', fr: 'Délai dépassé, en attente de l’hôte...', ms: 'Masa tamat, menunggu ketua...', vi: 'Đã hết giờ chốt, chờ trưởng nhóm...', id: 'Waktu habis, menunggu host...' },
  '完成並回到點餐頁': { en: 'Done', ja: '完了してメニューへ', ko: '완료하고 메뉴로', fr: 'Terminer', ms: 'Selesai', vi: 'Hoàn tất', id: 'Selesai' },
  '查看團單 / 統一結帳': { en: 'Group Cart & Checkout', ja: 'グループ確認・一括会計', ko: '그룹 주문 확인 / 일괄 결제', fr: 'Panier groupé & Payer', ms: 'Lihat Kumpulan & Bayar', vi: 'Xem đơn nhóm / Thanh toán', id: 'Lihat Grup & Bayar' },
  '已送出給主揪・查看團單': { en: 'Ready · View Group', ja: '送信済・グループ確認', ko: '전송됨 · 그룹 보기', fr: 'Prêt · Voir groupe', ms: 'Sedia · Lihat Kumpulan', vi: 'Đã gửi · Xem nhóm', id: 'Siap · Lihat Grup' },
  '點好了・查看並送給主揪': { en: 'Review & Send to Host', ja: '確認して幹事に送る', ko: '확인 후 방장에게 전송', fr: 'Vérifier et envoyer', ms: 'Semak & Hantar', vi: 'Xem & Gửi trưởng nhóm', id: 'Cek & Kirim ke Host' },
  '邀請': { en: 'Invite', ja: '招待', ko: '초대', fr: 'Inviter', ms: 'Jemput', vi: 'Mời', id: 'Undang' },
  '看團單': { en: 'Group', ja: '確認', ko: '그룹 보기', fr: 'Groupe', ms: 'Lihat', vi: 'Xem nhóm', id: 'Lihat Grup' },
  '完成代點': { en: 'Done', ja: '代理完了', ko: '대신 담기 완료', fr: 'Terminé', ms: 'Selesai', vi: 'Xong', id: 'Selesai' },
  '修改': { en: 'Edit', ja: '変更', ko: '수정', fr: 'Modifier', ms: 'Ubah', vi: 'Sửa', id: 'Ubah' },
  '編輯': { en: 'Edit', ja: '編集', ko: '수정', fr: 'Modifier', ms: 'Edit', vi: 'Sửa', id: 'Edit' },
  '取消': { en: 'Cancel', ja: 'キャンセル', ko: '취소', fr: 'Annuler', ms: 'Batal', vi: 'Hủy', id: 'Batal' },
  '儲存並同步給大家': { en: 'Save & Sync', ja: '保存して全員に同期', ko: '저장 및 동기화', fr: 'Enregistrer', ms: 'Simpan & Segerak', vi: 'Lưu & Đồng bộ', id: 'Simpan & Sinkron' },
  '看取餐進度': { en: 'Track Order', ja: '進捗を見る', ko: '진행 상황 보기', fr: 'Suivre', ms: 'Semak Status', vi: 'Xem tiến độ', id: 'Lacak Pesanan' },
  '揪團分帳與收款清單': { en: 'Group Split & Payment Tracker', ja: 'グループ割り勘・回収リスト', ko: '그룹 정산 및 수금 목록', fr: 'Partage & suivi des paiements', ms: 'Pecahan & Penjejak Bayaran', vi: 'Chia tiền & Theo dõi thu tiền', id: 'Patungan & Pelacak Bayar' },
  '✓ 全員款項已收齊': { en: '✓ All paid', ja: '✓ 全員回収完了', ko: '✓ 전원 수금 완료', fr: '✓ Tout est payé', ms: '✓ Semua sudah bayar', vi: '✓ Đã thu đủ', id: '✓ Semua lunas' },
  '目前還沒有任何餐點': { en: 'No items yet', ja: 'まだ注文がありません', ko: '아직 담긴 메뉴가 없습니다', fr: 'Aucun plat pour le moment', ms: 'Belum ada item', vi: 'Chưa có món nào', id: 'Belum ada menu' },
  '還沒點餐，按下方按鈕回菜單挑選': { en: 'No items yet — tap below to pick food', ja: 'まだ未選択です。下のボタンから選んでください', ko: '아직 메뉴를 고르지 않았어요. 아래 버튼으로 선택하세요', fr: 'Aucun plat — appuyez ci-dessous pour choisir', ms: 'Belum pesan — ketik di bawah untuk pilih', vi: 'Chưa chọn món — bấm bên dưới để chọn', id: 'Belum pilih — ketuk di bawah untuk pilih menu' },
  '尚未選擇餐點': { en: 'No items yet', ja: '未選択', ko: '아직 미선택', fr: 'Aucun plat', ms: 'Belum pilih', vi: 'Chưa chọn món', id: 'Belum pilih' },
  '已鎖單・主揪結帳中': { en: 'Locked for checkout', ja: 'ロック済・幹事会計中', ko: '잠김 · 방장 결제 중', fr: 'Verrouillé pour paiement', ms: 'Dikunci untuk bayaran', vi: 'Đã khóa · Đang thanh toán', id: 'Dikunci · Sedang bayar' },
  '已到截止時間': { en: 'Deadline passed', ja: '締切時間を過ぎました', ko: '마감 시간 경과', fr: 'Heure limite dépassée', ms: 'Masa tutup tamat', vi: 'Đã quá giờ chốt', id: 'Batas waktu lewat' },
  '新增主揪留言／收款提醒或截單日期時間（團員皆可見）': { en: 'Add host note / cutoff date & time', ja: '幹事からの伝言・締切日時を追加', ko: '방장 공지 / 마감 일시 추가', fr: 'Ajouter une note / date limite', ms: 'Tambah nota ketua / tarikh tutup', vi: 'Thêm lời nhắn / giờ chốt đơn', id: 'Tambah catatan host / batas waktu' },
  '編輯主揪公告與截單日期時間': { en: 'Edit Announcement & Cutoff', ja: '伝言と締切日時を編集', ko: '공지 및 마감 일시 수정', fr: 'Modifier l’annonce et la limite', ms: 'Edit Pengumuman & Masa Tutup', vi: 'Sửa thông báo & giờ chốt', id: 'Edit Pengumuman & Batas Waktu' },
  '主揪留言／收款與發餐提醒': { en: 'Host Announcement', ja: '幹事からの伝言', ko: '방장 공지', fr: 'Annonce de l’hôte', ms: 'Pengumuman Ketua', vi: 'Thông báo trưởng nhóm', id: 'Pengumuman Host' },
  '重設截單時間': { en: 'Reset Cutoff', ja: '締切を再設定', ko: '마감 시간 재설정', fr: 'Modifier la limite', ms: 'Tetap Semula Had', vi: 'Đặt lại giờ chốt', id: 'Atur Ulang Batas' },
  '揪團名稱': { en: 'Group Title', ja: 'グループ名', ko: '그룹 이름', fr: 'Nom du groupe', ms: 'Nama Kumpulan', vi: 'Tên nhóm', id: 'Nama Grup' },
  '每人預算上限': { en: 'Budget / Person', ja: '1人予算上限', ko: '1인 예산 상한', fr: 'Budget / pers.', ms: 'Had Bajet / Orang', vi: 'Ngân sách / người', id: 'Batas Budget / Orang' },
  '新截單日期': { en: 'New Date', ja: '新しい締切日', ko: '새 마감 날짜', fr: 'Nouvelle date', ms: 'Tarikh Baru', vi: 'Ngày chốt mới', id: 'Tanggal Baru' },
  '新截單時間': { en: 'New Time', ja: '新しい締切時刻', ko: '새 마감 시각', fr: 'Nouvelle heure', ms: 'Masa Baru', vi: 'Giờ chốt mới', id: 'Jam Baru' }
};

function matchUnified8LangDynamicPattern(zhStr, lang) {
  const s = String(zhStr || '').trim();
  if (!s || lang === 'zh-TW') return null;
  let m;

  if ((m = s.match(/^還差\s*NT\$(\d+)\s*免費領「(.+)」$/))) {
    const map = {
      en: `Add NT$${m[1]} for free "${m[2]}"`,
      ja: `あとNT$${m[1]}で「${m[2]}」無料！`,
      ko: `NT$${m[1]} 더 담으면 "${m[2]}" 무료!`,
      fr: `Plus que NT$${m[1]} pour "${m[2]}" offert !`,
      ms: `Tambah NT$${m[1]} utk percuma "${m[2]}"!`,
      vi: `Thêm NT$${m[1]} nhận miễn phí "${m[2]}"!`,
      id: `Tambah NT$${m[1]} gratis "${m[2]}"!`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^還差\s*NT\$(\d+)\s*立即解鎖「(.+)」$/))) {
    const map = {
      en: `Add NT$${m[1]} to unlock "${m[2]}"`,
      ja: `あとNT$${m[1]}で「${m[2]}」適用！`,
      ko: `NT$${m[1]} 더 담으면 "${m[2]}" 할인!`,
      fr: `Plus que NT$${m[1]} pour débloquer "${m[2]}"`,
      ms: `Tambah NT$${m[1]} utk buka "${m[2]}"`,
      vi: `Thêm NT$${m[1]} để mở ưu đãi "${m[2]}"`,
      id: `Tambah NT$${m[1]} untuk buka "${m[2]}"`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^再多點\s*1\s*份即享「(.+)」$/))) {
    const map = {
      en: `Add 1 more item for "${m[1]}"`,
      ja: `もう1品追加で「${m[1]}」適用！`,
      ko: `1개 더 담으면 "${m[1]}" 적용!`,
      fr: `Ajoutez 1 plat pour "${m[1]}"`,
      ms: `Tambah 1 item utk "${m[1]}"`,
      vi: `Thêm 1 món để hưởng "${m[1]}"`,
      id: `Tambah 1 menu untuk "${m[1]}"`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^組合加購現折\s*NT\$(\d+)$/))) {
    const map = {
      en: `Save NT$${m[1]} with Combo`,
      ja: `セット追加でNT$${m[1]}引き`,
      ko: `세트 추가 시 NT$${m[1]} 할인`,
      fr: `-NT$${m[1]} en menu duo`,
      ms: `Jimat NT$${m[1]} dgn Kombo`,
      vi: `Giảm ngay NT$${m[1]} khi ghép combo`,
      id: `Hemat NT$${m[1]} dengan Paket`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^(\d+)位團友已點$/))) {
    const map = {
      en: `${m[1]} in group picked`,
      ja: `仲間${m[1]}人が注文中`,
      ko: `그룹 ${m[1]}명 선택`,
      fr: `${m[1]} ami(s) ont choisi`,
      ms: `${m[1]} ahli telah pilih`,
      vi: `${m[1]} bạn đã chọn`,
      id: `${m[1]} teman sudah pilih`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^炸物裝袋（(\d+)份）$/))) {
    const map = {
      en: `Fried (${m[1]} pcs)`,
      ja: `揚げ物袋分け（${m[1]}品）`,
      ko: `튀김 포장 (${m[1]}개)`,
      fr: `Fritures (${m[1]})`,
      ms: `Gorengan (${m[1]})`,
      vi: `Đồ chiên (${m[1]} phần)`,
      id: `Gorengan (${m[1]} porsi)`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^依團員\s*\((\d+)\)$/))) {
    const map = { en: `Members (${m[1]})`, ja: `メンバー別 (${m[1]})`, ko: `멤버별 (${m[1]})`, fr: `Membres (${m[1]})`, ms: `Ahli (${m[1]})`, vi: `Theo người (${m[1]})`, id: `Per Anggota (${m[1]})` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^餐點彙總\s*\((\d+)\)$/))) {
    const map = { en: `Summary (${m[1]})`, ja: `料理まとめ (${m[1]})`, ko: `메뉴 요약 (${m[1]})`, fr: `Résumé (${m[1]})`, ms: `Ringkasan (${m[1]})`, vi: `Tổng hợp (${m[1]})`, id: `Ringkasan (${m[1]})` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^揪團中\((\d+)\)$/))) {
    const map = { en: `Group(${m[1]})`, ja: `グループ(${m[1]})`, ko: `그룹(${m[1]})`, fr: `Groupe(${m[1]})`, ms: `Grup(${m[1]})`, vi: `Nhóm(${m[1]})`, id: `Grup(${m[1]})` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^查看揪團\s*\((\d+)人\)$/))) {
    const map = { en: `View Group (${m[1]})`, ja: `グループを見る (${m[1]}人)`, ko: `그룹 보기 (${m[1]}명)`, fr: `Voir le groupe (${m[1]})`, ms: `Lihat Kumpulan (${m[1]})`, vi: `Xem nhóm (${m[1]} người)`, id: `Lihat Grup (${m[1]})` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^(\d+)\s*人\s*[·・]\s*(\d+)\s*份$/))) {
    const map = { en: `${m[1]} ppl · ${m[2]} items`, ja: `${m[1]}人・${m[2]}品`, ko: `${m[1]}명 · ${m[2]}개`, fr: `${m[1]} pers. · ${m[2]} art.`, ms: `${m[1]} org · ${m[2]} item`, vi: `${m[1]} người · ${m[2]} món`, id: `${m[1]} org · ${m[2]} item` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^預算\s*\$(\d+)$/))) {
    const map = { en: `Budget $${m[1]}`, ja: `予算$${m[1]}`, ko: `예산 $${m[1]}`, fr: `Budget $${m[1]}`, ms: `Bajet $${m[1]}`, vi: `Ngân sách $${m[1]}`, id: `Budget $${m[1]}` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^今天\s*(\d{2}:\d{2})$/))) {
    const map = { en: `Today ${m[1]}`, ja: `今日 ${m[1]}`, ko: `오늘 ${m[1]}`, fr: `Aujourd’hui ${m[1]}`, ms: `Hari ini ${m[1]}`, vi: `Hôm nay ${m[1]}`, id: `Hari ini ${m[1]}` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^明天\s*(\d{2}:\d{2})$/))) {
    const map = { en: `Tomorrow ${m[1]}`, ja: `明日 ${m[1]}`, ko: `내일 ${m[1]}`, fr: `Demain ${m[1]}`, ms: `Esok ${m[1]}`, vi: `Ngày mai ${m[1]}`, id: `Besok ${m[1]}` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^後天\s*(\d{2}:\d{2})$/))) {
    const map = { en: `+2d ${m[1]}`, ja: `明後日 ${m[1]}`, ko: `모레 ${m[1]}`, fr: `Après-demain ${m[1]}`, ms: `Lusa ${m[1]}`, vi: `Ngày kia ${m[1]}`, id: `Lusa ${m[1]}` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^預計\s*(.+)\s*截止$/))) {
    const map = { en: `Closes ${m[1]}`, ja: `${m[1]} 締切予定`, ko: `${m[1]} 마감 예정`, fr: `Clôture : ${m[1]}`, ms: `Tutup ${m[1]}`, vi: `Chốt lúc ${m[1]}`, id: `Tutup ${m[1]}` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^已過截止時間（(.+)）$/))) {
    const map = { en: `Closed (${m[1]})`, ja: `締切済（${m[1]}）`, ko: `마감됨 (${m[1]})`, fr: `Clos (${m[1]})`, ms: `Ditutup (${m[1]})`, vi: `Đã hết hạn (${m[1]})`, id: `Ditutup (${m[1]})` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^剩\s*(\d+)\s*分鐘收單（(.+)\s*截止）$/))) {
    const map = { en: `${m[1]}m left (${m[2]})`, ja: `あと${m[1]}分（${m[2]}締切）`, ko: `${m[1]}분 남음 (${m[2]} 마감)`, fr: `${m[1]} min restantes (${m[2]})`, ms: `Baki ${m[1]} min (${m[2]})`, vi: `Còn ${m[1]} phút (${m[2]})`, id: `Sisa ${m[1]} mnt (${m[2]})` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^剩(\d+)分$/))) {
    const map = { en: `${m[1]}m`, ja: `残${m[1]}分`, ko: `${m[1]}분`, fr: `${m[1]}m`, ms: `${m[1]}m`, vi: `${m[1]}p`, id: `${m[1]}m` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^統一結帳・(\d+)\s*份・NT\$\s*(\d+)$/))) {
    const map = {
      en: `Checkout ${m[1]} Items · NT$ ${m[2]}`,
      ja: `まとめて会計・${m[1]}品・NT$ ${m[2]}`,
      ko: `일괄 결제 · ${m[1]}개 · NT$ ${m[2]}`,
      fr: `Payer ${m[1]} art. · NT$ ${m[2]}`,
      ms: `Bayar ${m[1]} item · NT$ ${m[2]}`,
      vi: `Thanh toán ${m[1]} món · NT$ ${m[2]}`,
      id: `Bayar ${m[1]} item · NT$ ${m[2]}`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^我選好了・通知主揪（(\d+)\s*份）$/))) {
    const map = {
      en: `I'm Ready · Notify Host (${m[1]})`,
      ja: `選択完了・幹事に通知（${m[1]}品）`,
      ko: `선택 완료 · 방장에게 알림 (${m[1]}개)`,
      fr: `Prêt · Prévenir l’hôte (${m[1]})`,
      ms: `Sedia · Maklum Ketua (${m[1]})`,
      vi: `Chọn xong · Báo trưởng nhóm (${m[1]})`,
      id: `Siap · Kabari Host (${m[1]})`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^全團再湊\s*NT\$(\d+)\s*解鎖「(.+)」$/))) {
    const map = {
      en: `Group needs NT$${m[1]} more for "${m[2]}"`,
      ja: `グループ全体であとNT$${m[1]}で「${m[2]}」適用！`,
      ko: `그룹 전체 NT$${m[1]} 더 모이면 "${m[2]}" 적용!`,
      fr: `Encore NT$${m[1]} en groupe pour "${m[2]}"`,
      ms: `Kumpulan perlu NT$${m[1]} lagi utk "${m[2]}"`,
      vi: `Cả nhóm cần thêm NT$${m[1]} để mở "${m[2]}"`,
      id: `Grup butuh NT$${m[1]} lagi untuk "${m[2]}"`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^全團已達「(.+)」優惠門檻（目前\s*NT\$(\d+)）！$/))) {
    const map = {
      en: `Group unlocked "${m[1]}" (NT$${m[2]})!`,
      ja: `グループで「${m[1]}」達成（現在NT$${m[2]}）！`,
      ko: `그룹 "${m[1]}" 달성 (현재 NT$${m[2]})!`,
      fr: `Offre "${m[1]}" débloquée (NT$${m[2]}) !`,
      ms: `Kumpulan capai "${m[1]}" (NT$${m[2]})!`,
      vi: `Cả nhóm đã đạt "${m[1]}" (NT$${m[2]})!`,
      id: `Grup capai "${m[1]}" (NT$${m[2]})!`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^主揪已送出訂單！取餐號\s*#(.+)$/))) {
    const map = {
      en: `Order placed! Pickup #${m[1]}`,
      ja: `注文確定！受取番号 #${m[1]}`,
      ko: `주문 완료! 픽업 번호 #${m[1]}`,
      fr: `Commande envoyée ! Retrait #${m[1]}`,
      ms: `Pesanan dihantar! No. #${m[1]}`,
      vi: `Đã đặt đơn! Số nhận #${m[1]}`,
      id: `Pesanan terkirim! No. #${m[1]}`
    };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^你的應付金額：NT\$\s*(\d+)$/))) {
    const map = { en: `Your share: NT$ ${m[1]}`, ja: `あなたの負担額：NT$ ${m[1]}`, ko: `내 정산 금액: NT$ ${m[1]}`, fr: `Votre part : NT$ ${m[1]}`, ms: `Bahagian anda: NT$ ${m[1]}`, vi: `Phần của bạn: NT$ ${m[1]}`, id: `Bagianmu: NT$ ${m[1]}` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^已設定今日\s*(\d{2}:\d{2})\s*下課準時取餐！$/))) {
    const map = { en: `Pickup set for today ${m[1]}!`, ja: `本日 ${m[1]} 休み時間受取に設定しました！`, ko: `오늘 ${m[1]} 픽업으로 설정했어요!`, fr: `Retrait réglé aujourd’hui à ${m[1]} !`, ms: `Masa ambil ditetapkan ${m[1]} hari ini!`, vi: `Đã chọn nhận lúc ${m[1]} hôm nay!`, id: `Ambil diatur jam ${m[1]} hari ini!` };
    return map[lang] || map.en;
  }
  if ((m = s.match(/^小咪對話紀錄\s*\((\d+)\s*則\)$/))) {
    const map = { en: `Mimi Chat (${m[1]})`, ja: `ミミとの履歴 (${m[1]}件)`, ko: `미미 대화 기록 (${m[1]})`, fr: `Chat Mimi (${m[1]})`, ms: `Sembang Mimi (${m[1]})`, vi: `Trò chuyện với Mimi (${m[1]})`, id: `Obrolan Mimi (${m[1]})` };
    return map[lang] || map.en;
  }
  return null;
}

function lookupExtraLocaleText(zhText, lang) {
  if (!zhText) return null;
  const key = String(zhText).trim();
  if (!key) return null;
  if (MEALFLOW_8LANG_PHRASES[key] && MEALFLOW_8LANG_PHRASES[key][lang]) {
    return MEALFLOW_8LANG_PHRASES[key][lang];
  }
  const table = EXTRA_UI_LOCALES[lang];
  if (table && table[key] !== undefined) return table[key];
  if (typeof I18N_DICTIONARY !== 'undefined' && I18N_DICTIONARY[key] && typeof I18N_DICTIONARY[key] === 'object' && I18N_DICTIONARY[key][lang]) {
    return I18N_DICTIONARY[key][lang];
  }
  const unifiedHit = matchUnified8LangDynamicPattern(key, lang);
  if (unifiedHit !== null) return unifiedHit;
  return table ? matchExtraLocaleDynamicPattern(key, lang) : null;
}

function t(zhText, enText, jaText, koText) {
  const lang = getCurrentAppLang();
  if (lang === 'zh-TW') return zhText;
  if (lang === 'en') {
    if (enText !== undefined) return enText;
    const hit = lookupExtraLocaleText(zhText, 'en');
    return hit !== null ? hit : zhText;
  }
  if (lang === 'ja') {
    if (jaText !== undefined) return jaText;
    const hit = lookupExtraLocaleText(zhText, 'ja');
    return hit !== null ? hit : (enText !== undefined ? enText : zhText);
  }
  if (lang === 'ko') {
    if (koText !== undefined) return koText;
    const hit = lookupExtraLocaleText(zhText, 'ko');
    return hit !== null ? hit : (enText !== undefined ? enText : zhText);
  }
  const extraHit = lookupExtraLocaleText(zhText, lang);
  if (extraHit !== null) return extraHit;
  return enText !== undefined ? enText : zhText;
}

// 1. 精確詞彙對照字典（校區、店家、分類、規格、狀態、支付方式與核心介面詞彙）
const I18N_DICTIONARY = {
  // 校區與預設店家
  '雙溪校區': { en: 'Waishuangxi Campus', ja: '双渓キャンパス', ko: '솽시 캠퍼스' },
  '城中校區': { en: 'Downtown Campus', ja: '城中キャンパス', ko: '청중 캠퍼스' },
  '趙班長海苔飯捲': { en: "Capt. Zhao's Kimbap", ja: '趙班長キンパ', ko: '조반장 김밥' },
  '雙溪-丼物園': { en: 'Donburi Garden', ja: '丼物園', ko: '돈부리 가든' },
  '丼物園': { en: 'Donburi Garden', ja: '丼物園', ko: '돈부리 가든' },
  '雙溪-四海遊龍': { en: 'Sihai Youlong Dumplings', ja: '四海遊龍（餃子）', ko: '스하이요우룽 만두' },
  '四海遊龍': { en: 'Sihai Youlong Dumplings', ja: '四海遊龍（餃子）', ko: '스하이요우룽 만두' },
  '蒲家廚房': { en: 'Pu Family Kitchen', ja: '蒲家キッチン', ko: '푸가 키친' },
  '城中-咖哩食堂': { en: 'Curry House', ja: 'カレー食堂', ko: '카레 식당' },
  '咖哩食堂': { en: 'Curry House', ja: 'カレー食堂', ko: '카레 식당' },
  '城中-吳葉食堂': { en: 'Wuye Bento & Grill', ja: '呉葉食堂', ko: '우예 식당' },
  '林娘食堂': { en: "Lin's Noodle Kitchen", ja: '林娘食堂', ko: '린냥 식당' },
  '海音咖啡': { en: 'Haiyin Cafe', ja: '海音カフェ', ko: '하이인 카페' },
  '奕香咖啡': { en: 'Yixiang Coffee', ja: '奕香コーヒー', ko: '이샹 커피' },
  '夠健康廚房': { en: 'Go Healthy Kitchen', ja: 'ヘルシーキッチン', ko: '고 헬시 키친' },
  '醬心獨辣麻辣燙': { en: 'Spicy Malatang & Braised', ja: '醤心麻辣湯', ko: '마라탕・루웨이' },
  '醬心獨辣': { en: 'Spicy Malatang & Braised', ja: '醤心麻辣湯', ko: '마라탕・루웨이' },
  '東吳涼麵': { en: 'SCU Cold Noodles', ja: '東呉冷麺', ko: '둥우 냉면' },
  '拉手-捲鑫酥': { en: 'Crispy Wraps & Bakery', ja: 'ラショウ・ラップサンド', ko: '크리스피 랩・베이커리' },
  '大熊涼麵 X 吃好食堂': { en: 'Big Bear Cold Noodles', ja: '大熊冷麺食堂', ko: '빅베어 냉면' },

  // 餐廳與菜單分類
  '人氣韓式・飯捲': { en: 'Korean Kimbap & Rolls', ja: '韓国キンパ・海苔巻き', ko: '김밥・한식' },
  '人氣飯捲・抓餅輕食': { en: 'Kimbap & Crispy Pancakes', ja: 'キンパ・ネギパイ軽食', ko: '김밥・총좌빙' },
  '日式蓋飯・烏龍麵': { en: 'Donburi & Udon', ja: '丼・うどん', ko: '덮밥・우동' },
  '日式丼飯・咖哩定食': { en: 'Japanese Donburi & Curry', ja: '和風丼・カレー定食', ko: '일본 덮밥・카레' },
  '鍋貼水餃・麵食': { en: 'Potstickers & Dumplings', ja: '焼餃子・水餃子', ko: '군만두・물만두' },
  '中式特餐・便當': { en: 'Signature Bento', ja: '中華弁当', ko: '중식 도시락' },
  '熟成咖哩・炸物': { en: 'Aged Curry & Cutlets', ja: '熟成カレー・揚げ物', ko: '숙성 카레・돈카츠' },
  '風味咖哩・特色蓋飯': { en: 'Curry & Rice Bowls', ja: '風味カレー・丼ぶり', ko: '카레・덮밥' },
  '台式麵食・手工餃': { en: 'Taiwanese Noodles & Dumplings', ja: '台湾麺・手作り餃子', ko: '대만 면・수제 만두' },
  '港式便當・秘製涼麵': { en: 'HK Bento & Cold Noodles', ja: '香港弁当・特製冷麺', ko: '홍콩 도시락・냉면' },
  '特調飲品・手作輕食': { en: 'Craft Drinks & Light Bites', ja: '特製ドリンク・軽食', ko: '음료・가벼운 식사' },
  '特調咖啡・輕食簡餐': { en: 'Specialty Coffee & Meals', ja: '特製コーヒー・軽食', ko: '스페셜티 커피・식사' },
  '健康廚房・低GI餐盒': { en: 'Low-GI Healthy Bento', ja: '低GIヘルシー弁当', ko: '저혈당 건강 도시락' },
  '麻辣燙・乾拌滷味': { en: 'Malatang & Braised Dishes', ja: '麻辣湯・台湾煮込み', ko: '마라탕・루웨이' },
  '招牌涼麵・各式熱麵': { en: 'Cold & Hot Noodles', ja: '名物冷麺・温かい麺', ko: '냉면・온면' },
  '酥脆捲餅・法式麵包': { en: 'Crispy Wraps & French Bread', ja: 'サクサク巻餅・フランスパン', ko: '바삭한 랩・바게트' },
  '精緻台式簡餐': { en: 'Taiwanese Set Meals', ja: '台湾定食', ko: '대만 정식' },
  '手工涼麵・味噌湯': { en: 'Cold Noodles & Miso Soup', ja: '手打ち冷麺・味噌汁', ko: '냉면・미소국' },
  '韓式海苔飯捲': { en: 'Korean Kimbap Rolls', ja: '韓国海苔巻き', ko: '김밥류' },
  '韓式湯品與飲品': { en: 'Soups & Drinks', ja: 'スープ・ドリンク', ko: '국・음료' },
  '炙燒日式丼飯': { en: 'Flame-Seared Donburi', ja: '炙り丼', ko: '직화 덮밥' },
  '讚岐烏龍麵': { en: 'Sanuki Udon', ja: '讃岐うどん', ko: '사누키 우동' },
  '單點炸物與茶飲': { en: 'Fried Sides & Tea', ja: '揚げ物・お茶', ko: '튀김・차' },
  '手工鍋貼與水餃': { en: 'Potstickers & Dumplings', ja: '手作り餃子', ko: '수제 만두' },
  '開胃小菜與湯飲': { en: 'Sides, Soups & Drinks', ja: '小鉢・スープ', ko: '반찬・국・음료' },
  '人氣特餐便當': { en: 'Signature Bento Box', ja: '人気弁当', ko: '인기 도시락' },
  '單點小菜與湯品': { en: 'Side Dishes & Soups', ja: 'サイド・スープ', ko: '사이드・국' },
  '熟成濃咖哩': { en: 'Rich Aged Curry', ja: '熟成濃厚カレー', ko: '숙성 진한 카레' },
  '炸物點心': { en: 'Fried Snacks', ja: '揚げ物スナック', ko: '튀김류' },
  '主廚鐵板與簡餐': { en: 'Teppanyaki & Sets', ja: '鉄板焼き定食', ko: '철판 정식' },
  '特色麵食': { en: 'Specialty Noodles', ja: '特製麺', ko: '특선 면류' },
  '手工現拌涼麵': { en: 'Handmade Cold Noodles', ja: '特製冷麺', ko: '수제 냉면' },
  '招牌味噌湯品': { en: 'Signature Miso Soup', ja: '特製味噌汁', ko: '미소국' },
  '招牌主餐': { en: 'Signature Mains', ja: '看板メニュー', ko: '대표 메뉴' },
  '招牌推薦': { en: 'Recommended', ja: 'おすすめ', ko: '추천 메뉴' },
  '丼飯(3菜)': { en: 'Donburi (3 Sides)', ja: '丼ぶり（副菜3品付）', ko: '덮밥 (반찬 3종)' },
  '咖哩(3菜)': { en: 'Curry Rice (3 Sides)', ja: 'カレー（副菜3品付）', ko: '카레 (반찬 3종)' },
  '定食(3菜)': { en: 'Set Meal (3 Sides)', ja: '定食（副菜3品付）', ko: '정식 (반찬 3종)' },
  '單點': { en: 'À La Carte', ja: '単品', ko: '단품' },
  '抓餅類': { en: 'Scallion Pancakes', ja: '台湾風ネギパイ', ko: '총좌빙' },
  '蔥抓餅類': { en: 'Scallion Pancakes', ja: '台湾風ネギパイ', ko: '총좌빙' },
  '飯捲類': { en: 'Rice Rolls', ja: 'ライスロール', ko: '라이스롤' },
  '酥炸類': { en: 'Crispy Fried', ja: '揚げ物', ko: '바삭 튀김류' },
  '炸物類': { en: 'Fried Snacks', ja: '揚げ物', ko: '튀김류' },
  '點心類': { en: 'Snacks', ja: '軽食・スナック', ko: '간식류' },
  '湯品類': { en: 'Soups', ja: 'スープ', ko: '국물류' },
  '飲品類': { en: 'Drinks', ja: 'ドリンク', ko: '음료류' },
  '飲料類': { en: 'Drinks', ja: 'ドリンク', ko: '음료류' },
  '飲料': { en: 'Drinks', ja: 'ドリンク', ko: '음료' },
  '飲品': { en: 'Drinks', ja: 'ドリンク', ko: '음료' },
  '冷飲類': { en: 'Cold Drinks', ja: '冷たいドリンク', ko: '차가운 음료' },
  '熱飲類': { en: 'Hot Drinks', ja: 'ホットドリンク', ko: '따뜻한 음료' },
  '茶飲類': { en: 'Tea Drinks', ja: 'お茶・ティー', ko: '차 음료' },
  '咖啡類': { en: 'Coffee', ja: 'コーヒー', ko: '커피류' },
  '手搖飲': { en: 'Hand-Shaken Drinks', ja: 'ドリンクスタンド', ko: '밀크티・음료' },
  '海苔飯捲類': { en: 'Kimbap Rolls', ja: '海苔巻き', ko: '김밥류' },
  '捲餅類': { en: 'Wraps', ja: 'ラップ・巻餅', ko: '랩・롤' },
  '吐司類': { en: 'Toasts', ja: 'トースト', ko: '토스트류' },
  '漢堡類': { en: 'Burgers', ja: 'ハンバーガー', ko: '버거류' },
  '蛋餅類': { en: 'Egg Crepes', ja: '台湾風蛋餅', ko: '딴빙류' },
  '鐵板麵類': { en: 'Teppanyaki Noodles', ja: '鉄板麺', ko: '철판면류' },
  '套餐類': { en: 'Combo Sets', ja: 'セットメニュー', ko: '세트 메뉴' },
  '特餐類': { en: 'Special Sets', ja: 'スペシャル定食', ko: '특선 세트' },
  '主餐類': { en: 'Mains', ja: 'メイン料理', ko: '메인 메뉴' },
  '主食類': { en: 'Mains', ja: '主食', ko: '주식류' },
  '飯類': { en: 'Rice Dishes', ja: 'ご飯もの', ko: '밥류' },
  '麵類': { en: 'Noodles', ja: '麺類', ko: '면류' },
  '湯類': { en: 'Soups', ja: 'スープ', ko: '국물류' },
  '單點類': { en: 'À La Carte', ja: '単品', ko: '단품류' },
  '加點類': { en: 'Add-ons', ja: '追加メニュー', ko: '추가 메뉴' },
  '加購類': { en: 'Add-ons', ja: '追加購入', ko: '추가 구매' },
  '配餐類': { en: 'Sides', ja: 'サイドメニュー', ko: '사이드 메뉴' },
  '炸雞類': { en: 'Fried Chicken', ja: 'フライドチキン', ko: '치킨류' },
  '烤物類': { en: 'Grilled', ja: '焼き物', ko: '구이류' },
  '滷味類': { en: 'Braised Dishes', ja: '台湾煮込み', ko: '루웨이' },
  '甜品類': { en: 'Desserts', ja: 'デザート', ko: '디저트류' },
  '甜點類': { en: 'Desserts', ja: 'スイーツ', ko: '디저트류' },
  '輕食類': { en: 'Light Bites', ja: '軽食', ko: '가벼운 식사' },
  '早餐類': { en: 'Breakfast', ja: '朝食メニュー', ko: '조식류' },
  '沙拉類': { en: 'Salads', ja: 'サラダ', ko: '샐러드류' },
  '鍋物類': { en: 'Hot Pots', ja: '鍋もの', ko: '전골류' },
  '粥品類': { en: 'Congee', ja: 'お粥', ko: '죽류' },
  '咖哩類': { en: 'Curry', ja: 'カレー', ko: '카레류' },
  '丼飯類': { en: 'Donburi', ja: '丼もの', ko: '덮밥류' },
  '水餃類': { en: 'Dumplings', ja: '水餃子', ko: '물만두류' },
  '鍋貼類': { en: 'Potstickers', ja: '焼き餃子', ko: '군만두류' },
  '涼麵類': { en: 'Cold Noodles', ja: '冷麺', ko: '냉면류' },
  '素食類': { en: 'Vegetarian', ja: 'ベジタリアン', ko: '채식류' },
  '蔬食類': { en: 'Plant-Based', ja: 'プラントベース', ko: '비건/채식' },
  '查看購物車': { en: 'View Cart', ja: 'カートを見る', ko: '장바구니 보기' },
  '購物車': { en: 'Cart', ja: 'カート', ko: '장바구니' },
  '本日售完': { en: 'Sold Out Today', ja: '本日売切', ko: '오늘 품절' },
  '完全售完': { en: 'Out of Stock', ja: '長期品切', ko: '재고 소진' },
  '長期缺貨': { en: 'Out of Stock', ja: '長期品切', ko: '장기 품절' },
  '現場付款': { en: 'Pay at Counter', ja: '店頭払い', ko: '현장 결제' },
  '主廚推薦': { en: "Chef's Specials", ja: 'シェフおすすめ', ko: '셰프 추천' },
  '小菜類': { en: 'Side Dishes', ja: 'サイドメニュー', ko: '반찬류' },
  '便當類': { en: 'Bento Boxes', ja: 'お弁当', ko: '도시락류' },
  '麵食類': { en: 'Noodles', ja: '麺類', ko: '면류' },
  '其他': { en: 'Other', ja: 'その他', ko: '기타' },

  // 餐點標籤
  '必點人氣': { en: 'Popular', ja: '人気', ko: '인기' },
  // (deduped) '主廚推薦': { en: "Chef's Pick", ja: 'おすすめ', ko: '셰프 추천' },
  '快速出餐': { en: 'Express', ja: 'スピード', ko: '빠른 제공' },
  '暖胃湯品': { en: 'Warm Soup', ja: 'スープ', ko: '따뜻한 국' },
  '人氣飲品': { en: 'Popular Drink', ja: '人気ドリンク', ko: '인기 음료' },
  '招牌必點': { en: 'Signature', ja: '看板メニュー', ko: '시그니처' },
  '店長推薦': { en: "Manager's Pick", ja: '店長おすすめ', ko: '점장 추천' },
  '限定': { en: 'Limited', ja: '限定', ko: '한정' },
  '新上市': { en: 'New', ja: '新発売', ko: '신메뉴' },
  '限量供應': { en: 'Limited', ja: '数量限定', ko: '한정 수량' },
  '飽足首選': { en: 'Hearty', ja: '満腹', ko: '든든한 메뉴' },
  '人氣單點': { en: 'Popular Side', ja: '人気サイド', ko: '인기 사이드' },
  '解膩首選': { en: 'Refreshing Tea', ja: 'さっぱり茶', ko: '깔끔한 차' },
  '招牌小菜': { en: 'Signature Side', ja: '看板サイド', ko: '대표 반찬' },
  '清涼飲品': { en: 'Cold Drink', ja: '冷たい飲物', ko: '시원한 음료' },
  '香辣過癮': { en: 'Spicy Hit', ja: 'ピリ辛', ko: '매콤한 맛' },
  '邪惡點心': { en: 'Crispy Snack', ja: 'スナック', ko: '바삭 간식' },

  // 餐點規格
  '主食份量': { en: 'Rice Portion', ja: 'ご飯の量', ko: '밥 양' },
  '正常飯量': { en: 'Regular Rice', ja: '普通盛り', ko: '보통' },
  '飯少(減醣)': { en: 'Less Rice', ja: '少なめ', ko: '밥 적게' },
  '大盛加飯': { en: 'Extra Rice', ja: '大盛り', ko: '밥 추가' },
  '辣度選擇': { en: 'Spice Level', ja: '辛さ選択', ko: '맵기 선택' },
  '不辣': { en: 'Non-Spicy', ja: '辛さなし', ko: '안 맵게' },
  '微辣': { en: 'Mild Spicy', ja: '微辛', ko: '약간 맵게' },
  '小辣': { en: 'Medium Spicy', ja: '小辛', ko: '덜 맵게' },
  '中辣': { en: 'Spicy', ja: '中辛', ko: '중간 매운맛' },
  '大辣': { en: 'Extra Hot', ja: '大辛', ko: '아주 맵게' },
  '人氣加料': { en: 'Add-ons', ja: 'トッピング', ko: '토핑 추가' },
  '加料': { en: 'Add-ons', ja: 'トッピング', ko: '토핑 추가' },
  '客製': { en: 'Customize', ja: 'カスタマイズ', ko: '맞춤 옵션' },
  '加起司': { en: 'Add Cheese', ja: 'チーズ追加', ko: '치즈 추가' },
  '加香濃起司': { en: 'Add Cheese', ja: 'チーズ追加', ko: '치즈 추가' },
  '加九層': { en: 'Add Basil', ja: 'バジル追加', ko: '바질 추가' },
  '加九層塔': { en: 'Add Thai Basil', ja: 'バジル追加', ko: '바질 추가' },
  '加薯餅': { en: 'Add Hash Brown', ja: 'ハッシュブラウン追加', ko: '해시브라운 추가' },
  '加卡拉': { en: 'Add Crispy Chicken', ja: 'クリスピーチキン追加', ko: '크리스피 치킨 추가' },
  '不醬油': { en: 'No Soy Sauce', ja: '醤油抜き', ko: '간장 빼기' },
  '不胡椒': { en: 'No Pepper', ja: 'コショウ抜き', ko: '후추 빼기' },
  '加溏心溫泉蛋': { en: 'Add Onsen Egg', ja: '温泉卵追加', ko: '온천계란 추가' },
  '不要蔥花/香菜': { en: 'No Scallions/Cilantro', ja: 'ネギ・パクチー抜き', ko: '파/고수 빼기' },
  '麵條份量': { en: 'Noodle Portion', ja: '麺の量', ko: '면 양' },
  '標準份量': { en: 'Regular Noodles', ja: '普通', ko: '보통' },
  '加麵大碗': { en: 'Extra Noodles', ja: '麺大盛り', ko: '면 추가' },
  '單點加料': { en: 'Add-ons', ja: '追加トッピング', ko: '추가 토핑' },
  '加滷蛋': { en: 'Add Braised Egg', ja: '煮卵追加', ko: '간장계란 추가' },
  '加貢丸(2顆)': { en: 'Add 2 Pork Balls', ja: '肉団子2個追加', ko: '완자 2알 추가' },
  '不要蔥花': { en: 'No Scallions', ja: 'ネギ抜き', ko: '파 빼기' },
  '份量選擇': { en: 'Portion Size', ja: 'サイズ選択', ko: '양 선택' },
  '醬料包選擇': { en: 'Sauce Options', ja: 'ソース選択', ko: '소스 선택' },
  '蒜泥醬油膏': { en: 'Garlic Soy Paste', ja: 'ニンニク醤油', ko: '마늘 간장소스' },
  '特製辣椒醬': { en: 'Chili Sauce', ja: '特製チリソース', ko: '특제 칠리소스' },
  '白醋': { en: 'White Vinegar', ja: '白酢', ko: '식초' },
  '免醬料': { en: 'No Sauce', ja: 'ソースなし', ko: '소스 없음' },
  '甜度調整': { en: 'Sweetness', ja: '甘さ', ko: '당도' },
  '冰塊調整': { en: 'Ice Level', ja: '氷の量', ko: '얼음량' },
  '甜度': { en: 'Sweetness', ja: '甘さ', ko: '당도' },
  '冰塊': { en: 'Ice Level', ja: '氷', ko: '얼음' },
  '正常甜': { en: 'Regular Sugar', ja: '通常の甘さ', ko: '기본 당도' },
  '少糖': { en: 'Less Sugar', ja: '甘さ控えめ', ko: '덜 달게' },
  '微糖': { en: 'Light Sugar', ja: '微糖', ko: '약간 달게' },
  '無糖': { en: 'Unsweetened', ja: '無糖', ko: '무가당' },
  '正常冰': { en: 'Regular Ice', ja: '氷普通', ko: '얼음 보통' },
  '少冰': { en: 'Less Ice', ja: '氷少なめ', ko: '얼음 적게' },
  '微冰': { en: 'Light Ice', ja: '微氷', ko: '얼음 아주 적게' },
  '去冰': { en: 'No Ice', ja: '氷なし', ko: '얼음 빼기' },
  '溫熱': { en: 'Warm / Hot', ja: 'ホット', ko: '따뜻하게' },
  '套餐附餐飲料': { en: 'Combo Drink', ja: 'セットドリンク', ko: '세트 음료' },
  '招牌紅茶': { en: 'Iced Black Tea', ja: '特製紅茶', ko: '아이스 홍차' },
  '四季青茶': { en: 'Four Seasons Oolong', ja: '四季春茶', ko: '사계절 우롱차' },
  '鮮奶茶': { en: 'Fresh Milk Tea', ja: 'ミルクティー', ko: '밀크티' },
  '不需飲料': { en: 'No Drink', ja: 'ドリンク不要', ko: '음료 없음' },
  '調味粉': { en: 'Seasoning', ja: '味付け', ko: '시즈닝' },
  '原味胡椒': { en: 'Salt & Pepper', ja: '塩コショウ', ko: '소금 후추' },
  '日式七味粉': { en: 'Japanese Shichimi', ja: '七味唐辛子', ko: '시치미' },
  '泰式酸辣醬': { en: 'Thai Sweet Chili', ja: 'タイ風チリソース', ko: '타이 스위트 칠리' },
  '胡椒與醋': { en: 'Pepper & Vinegar', ja: 'コショウ・酢', ko: '후추와 식초' },
  '加辣油': { en: 'Add Chili Oil', ja: 'ラー油追加', ko: '고추기름 추가' },
  '不加蔥香菜': { en: 'No Scallions/Cilantro', ja: 'ネギ・パクチー抜き', ko: '파/고수 빼기' },

  // 訂單狀態、用餐方式、支付方式、班別
  '外帶自取': { en: 'Takeout Pickup', ja: 'テイクアウト', ko: '포장 픽업' },
  '內用自取': { en: 'Dine-in', ja: '店内飲食', ko: '매장 식사' },
  '現場櫃檯付現': { en: 'Cash at Counter', ja: '店頭現金', ko: '카운터 현금' },
  '內用餐後結帳': { en: 'Pay After Meal', ja: '食後会計', ko: '식후 결제' },
  '尚有加點待補款': { en: 'Add-on Balance Due', ja: '追加注文未払い', ko: '추가 주문 미결제' },
  '取餐付現': { en: 'Cash at Pickup', ja: '受取時現金', ko: '픽업 시 현금' },
  '待櫃檯繳費': { en: 'Pay at Counter', ja: '店頭払い待ち', ko: '카운터 결제 대기' },
  '待付訂確認': { en: 'Deposit Pending', ja: '前金確認待ち', ko: '선금 확인 대기' },
  '已接單待排程': { en: 'Scheduled', ja: '予約受付済', ko: '예약 접수됨' },
  '待付款確認': { en: 'Pending Payment', ja: 'お支払い待ち', ko: '결제 대기' },
  '待付款 (LINE Pay 授權中)': { en: 'Awaiting LINE Pay', ja: 'LINE Pay決済待ち', ko: 'LINE Pay 결제 대기' },
  '已逾期取消': { en: 'Expired & Cancelled', ja: '期限切れ取消', ko: '만료 취소' },
  '已退單作廢': { en: 'Voided', ja: '取消・無効', ko: '취소 무효' },
  '已退單': { en: 'Voided', ja: '取消・無効', ko: '취소됨' },
  '現場單': { en: 'Counter', ja: '店頭', ko: '매장' },
  '線上單': { en: 'Online', ja: 'オンライン', ko: '온라인' },
  '預訂單': { en: 'Pre-order', ja: '予約', ko: '예약' },
  '製作中': { en: 'Preparing', ja: '調理中', ko: '조리 중' },
  '可取餐': { en: 'Ready for Pickup', ja: '受取可能', ko: '픽업 가능' },
  '已完成': { en: 'Completed', ja: '完了', ko: '완료' },
  '已取消': { en: 'Cancelled', ja: 'キャンセル済', ko: '취소됨' },
  '已付款': { en: 'Paid', ja: '支払済', ko: '결제 완료' },
  '現場現金': { en: 'Cash', ja: '現金', ko: '현금' },
  '複合付款': { en: 'Split Payment', ja: '併用払い', ko: '복합 결제' },
  'LINE Pay 行動支付': { en: 'LINE Pay', ja: 'LINE Pay', ko: 'LINE Pay' },
  '現場POS': { en: 'Counter POS', ja: '店頭POS', ko: '매장 POS' },
  '線上點餐': { en: 'Online Order', ja: 'オンライン注文', ko: '온라인 주문' },
  '掃碼點餐': { en: 'QR Order', ja: 'QR注文', ko: 'QR 주문' },
  '早班': { en: 'Morning Shift', ja: '早番', ko: '오전 근무' },
  '晚班': { en: 'Evening Shift', ja: '遅番', ko: '오후 근무' },
  '全日班': { en: 'Full Day Shift', ja: '終日シフト', ko: '종일 근무' },
  '全日': { en: 'Full Day', ja: '終日', ko: '종일' },

  // 系統核心短詞
  '連線中': { en: 'Connecting...', ja: '接続中...', ko: '연결 중...' },
  '同步中...': { en: 'Syncing...', ja: '同期中...', ko: '동기화 중...' },
  '已同步': { en: 'Synced', ja: '同期済', ko: '동기화됨' },
  '離線模式': { en: 'Offline', ja: 'オフライン', ko: '오프라인' },
  '網路已中斷': { en: 'Network Disconnected', ja: 'ネットワーク切断', ko: '네트워크 연결 끊김' },
  '網路離線待命': { en: 'Offline Standby', ja: 'オフライン待機', ko: '오프라인 대기' },
  '同步失敗(點此重試)': { en: 'Sync Failed (Retry)', ja: '同期失敗(再試行)', ko: '동기화 실패(재시도)' },
  '系統入口導覽': { en: 'Portal Home', ja: 'ポータルホーム', ko: '포털 홈' },
  '線上點餐系統': { en: 'Campus Ordering', ja: 'オンライン注文', ko: '온라인 주문' },
  '店家櫃檯收銀與營運中心': { en: 'Merchant POS & Operations', ja: '店舗POS・管理センター', ko: '매장 POS・운영 센터' },
  '訂單專屬追蹤憑證': { en: 'Order Pickup Ticket', ja: '受取電子チケット', ko: '주문 픽업 티켓' },
  '顧客即時取餐叫號大螢幕看板': { en: 'Live Pickup Call Board', ja: '受取番号ディスプレイ', ko: '실시간 픽업 호출 전광판' },
  '營業中': { en: 'Open', ja: '営業中', ko: '영업 중' },
  '暫停營業': { en: 'Paused', ja: '営業休止', ko: '영업 중지' },
  '交班日結單': { en: 'Shift Z-Report', ja: 'シフト精算書', ko: '교대 마감 정산서' },
  '交班日結': { en: 'Z-Report', ja: 'レジ締め', ko: '마감 정산' },
  '同步雲端': { en: 'Sync Cloud', ja: 'クラウド同期', ko: '클라우드 동기화' },
  '鎖定後台': { en: 'Lock POS', ja: '画面ロック', ko: 'POS 잠금' },
  '叫號看板': { en: 'Call Board', ja: '呼出ボード', ko: '호출 전광판' },
  '我的訂單 / 查單': { en: 'My Orders', ja: '注文履歴', ko: '주문 내역' },
  '我的訂單': { en: 'My Orders', ja: '注文履歴', ko: '주문 내역' },
  '綁定取餐通知': { en: 'Pickup Alerts', ja: '受取通知連携', ko: '픽업 알림 연동' },
  '全部櫃位': { en: 'All', ja: 'すべて', ko: '전체' },
  '免排隊': { en: 'Fast', ja: '待ちなし', ko: '빠른 픽업' },
  '離峰優惠': { en: 'Off-Peak Deals', ja: '割引', ko: '할인 혜택' },
  '選餐助手': { en: 'Advisor', ja: 'おすすめ', ko: '추천' },
  '查單': { en: 'Lookup', ja: '照会', ko: '조회' },
  '全部': { en: 'All', ja: 'すべて', ko: '전체' },
  '點餐': { en: 'Order', ja: '注文', ko: '주문' },
  '訂單': { en: 'Orders', ja: '注文', ko: '주문' },
  '分析': { en: 'Stats', ja: '分析', ko: '분석' },
  '設定': { en: 'Settings', ja: '設定', ko: '설정' },
  '確認餐點並送出訂單': { en: 'Place Order', ja: '注文を確定する', ko: '주문 확정하기' },
  '確認送出訂單': { en: 'Place Order', ja: '注文を確定', ko: '주문 확정' },
  '確認加入': { en: 'Add to Cart', ja: 'カートに追加', ko: '장바구니 담기' },
  '立即製作': { en: 'Make Now', ja: '今すぐ調理', ko: '바로 조리' },
  '預訂取餐': { en: 'Pre-order', ja: '時間指定予約', ko: '예약 픽업' },
  '無優惠': { en: 'No Promo', ja: '割引なし', ko: '할인 없음' },
  '標準原味': { en: 'Standard', ja: '標準', ko: '기본' },
  '發送': { en: 'Send', ja: '送信', ko: '전송' },
  '確認': { en: 'Confirm', ja: '確認', ko: '확인' },
  '取消': { en: 'Cancel', ja: 'キャンセル', ko: '취소' },
  '關閉': { en: 'Close', ja: '閉じる', ko: '닫기' },
  '儲存': { en: 'Save', ja: '保存', ko: '저장' },
  '編輯': { en: 'Edit', ja: '編集', ko: '수정' },
  '刪除': { en: 'Delete', ja: '削除', ko: '삭제' },
  '刪': { en: 'Del', ja: '削除', ko: '삭제' },
  '自取': { en: 'Pickup', ja: '受取', ko: '픽업' },

  // Built-in default sample menu items (S01 demo fallback)
  '特製韓式泡菜燒肉飯捲': { en: 'Kimchi Grilled Pork Kimbap', ja: '特製キムチ焼肉キンパ', ko: '특제 김치 불고기 김밥' },
  '起司炸蝦海苔飯捲': { en: 'Cheese Fried Shrimp Kimbap', ja: 'チーズエビフライキンパ', ko: '치즈 새우튀김 김밥' },
  '經典鮪魚玉米飯捲': { en: 'Classic Tuna Corn Kimbap', ja: '定番ツナコーンキンパ', ko: '클래식 참치 옥수수 김밥' },
  '釜山魚板蘿蔔湯': { en: 'Busan Fish Cake Radish Soup', ja: '釜山おでん大根スープ', ko: '부산 어묵 무국' },
  '韓國水蜜桃果粒飲': { en: 'Korean Peach Pulp Drink', ja: '韓国白桃果肉ドリンク', ko: '한국 복숭아 알갱이 음료' },
  // (deduped) '招牌主餐': { en: 'Signature Main', ja: 'おすすめメイン', ko: '대표 메뉴' },
  '移除': { en: 'Remove', ja: '削除', ko: '제거' },
  '清空': { en: 'Clear', ja: 'クリア', ko: '비우기' },
  '套用': { en: 'Apply', ja: '適用', ko: '적용' },
  '上架': { en: 'Restock', ja: '販売再開', ko: '판매 재개' },
  '售罄': { en: 'Sold Out', ja: '売切れ', ko: '품절' },
  '已售罄': { en: 'Sold Out', ja: '売切れ', ko: '품절' },
  '掛單': { en: 'Hold', ja: '保留', ko: '보류' },
  '開班點鈔': { en: 'Open Shift', ja: '開局準備金', ko: '개시 시재' },
  '自訂': { en: 'Custom', ja: 'カスタム', ko: '직접 입력' },
  '全單招待': { en: 'Comp Order', ja: '全額サービス', ko: '전액 무료' },
  '剛好': { en: 'Exact', ja: 'ぴったり', ko: '정확히' },
  '鍵盤': { en: 'Numpad', ja: 'テンキー', ko: '키패드' },
  '收款': { en: 'Pay', ja: '会計', ko: '수금' },
  '留言': { en: 'Message', ja: 'メッセージ', ko: '메시지' },
  '讀單': { en: 'Read', ja: '読上', ko: '읽기' },
  '改單': { en: 'Modify', ja: '変更', ko: '수정' },
  '退單': { en: 'Void', ja: '取消', ko: '취소' },
  '外帶': { en: 'Takeout', ja: 'テイクアウト', ko: '포장' },
  '內用': { en: 'Dine-in', ja: '店内', ko: '매장' },
  '正常': { en: 'Regular', ja: '普通', ko: '보통' },
  '解除綁定': { en: 'Unbind', ja: '連携解除', ko: '연동 해제' },
  '尚無推播紀錄': { en: 'No notification history yet', ja: '通知履歴はありません', ko: '알림 기록이 없습니다' },
  '值班店長': { en: 'Shift Manager', ja: '当番店長', ko: '당번 점장' },
  '當班店長': { en: 'Shift Manager', ja: '当番店長', ko: '당번 점장' },
  '早班店長': { en: 'Morning Manager', ja: '早番店長', ko: '오전 점장' },
  '晚班店長': { en: 'Evening Manager', ja: '遅番店長', ko: '오후 점장' },
  '早班收銀': { en: 'Morning Cashier', ja: '早番レジ担当', ko: '오전 캐셔' },
  '晚班收銀': { en: 'Evening Cashier', ja: '遅番レジ担当', ko: '오후 캐셔' },
  '當班收銀員': { en: 'Shift Cashier', ja: '当番レジ担当', ko: '당번 캐셔' },
  '值班人員': { en: 'Staff on Duty', ja: '担当スタッフ', ko: '근무 직원' },
  '店長': { en: 'Manager', ja: '店長', ko: '점장' },
  '收銀員': { en: 'Cashier', ja: 'スタッフ', ko: '캐셔' },
  '開發者': { en: 'Developer', ja: '開発者', ko: '개발자' },
  '系統開發者': { en: 'System Developer', ja: 'システム開発者', ko: '시스템 개발자' },
  '開發者 (Developer)': { en: 'Developer', ja: '開発者 (Developer)', ko: '개발자 (Developer)' },
  '營業中 (點此切換)': { en: 'Open (Tap to Pause)', ja: '営業中 (タップで休止)', ko: '영업 중 (탭하여 중지)' },
  '暫停營業 (點此開啟)': { en: 'Paused (Tap to Open)', ja: '営業休止 (タップで再開)', ko: '영업 중지 (탭하여 재개)' },
  '已打烊 (開放預訂)': { en: 'Closed (Pre-order)', ja: '営業終了 (予約可)', ko: '영업 종료 (예약 가능)' },
  '全部日期': { en: 'All Dates', ja: 'すべての日付', ko: '전체 날짜' },
  '全部狀態': { en: 'All Status', ja: 'すべての状態', ko: '전체 상태' },
  '立即出餐': { en: 'Make Now', ja: '即時調理', ko: '즉시 조리' },
  '暫停中': { en: 'Paused', ja: '休止中', ko: '중지됨' }
};

const DIETARY_TAG_MAP = {
  SPICY: { zh: '辣', en: 'Spicy', ja: '辛口', ko: '매운맛', fr: 'Épicé', ms: 'Pedas', vi: 'Cay', id: 'Pedas' },
  VEG: { zh: '蔬食', en: 'Veg', ja: '野菜・ベジ', ko: '채식', fr: 'Végétarien', ms: 'Vegetarian', vi: 'Chay', id: 'Vegetarian' },
  BEEF: { zh: '含牛', en: 'Beef', ja: '牛肉含', ko: '소고기', fr: 'Bœuf', ms: 'Daging Lembu', vi: 'Thịt bò', id: 'Sapi' },
  PORK: { zh: '含豬', en: 'Pork', ja: '豚肉含', ko: '돼지고기', fr: 'Porc', ms: 'Daging Babi', vi: 'Thịt heo', id: 'Babi' },
  NUTS: { zh: '堅果', en: 'Nuts', ja: 'ナッツ', ko: '견과류', fr: 'Noix', ms: 'Kekacang', vi: 'Các loại hạt', id: 'Kacang' },
  SEAFOOD: { zh: '海鮮', en: 'Seafood', ja: '海鮮', ko: '해산물', fr: 'Fruits de mer', ms: 'Makanan Laut', vi: 'Hải sản', id: 'Seafood' },
  DAIRY: { zh: '蛋奶', en: 'Dairy/Egg', ja: '卵・乳', ko: '유제품/계란', fr: 'Œuf/Lait', ms: 'Telur/Tenusu', vi: 'Trứng/Sữa', id: 'Telur/Susu' }
};

function trDietaryTag(code) {
  const rec = DIETARY_TAG_MAP[String(code || '').trim().toUpperCase()];
  if (!rec) return String(code || '');
  const lang = getCurrentAppLang();
  if (lang === 'zh-TW') return rec.zh;
  return rec[lang] || rec.en || rec.zh;
}

// 2. 後端錯誤與系統動態模板（帶參數精準翻譯）
const SERVER_ERROR_PATTERNS = [
  [/^找不到該筆訂單[:：]\s*(.+)$/, (m) => t(m[0], `Order not found: ${m[1]}`, `注文が見つかりません: ${m[1]}`, `주문을 찾을 수 없습니다: ${m[1]}`)],
  [/目前為「暫停營業」狀態/, () => t('本店目前為「暫停營業」狀態，暫停現場點餐與所有預訂服務，請稍後再試。', 'This store is currently paused. Ordering and pre-orders are temporarily unavailable.', '現在一時営業休止中のため、注文・予約を停止しております。', '현재 임시 영업 중지 상태이므로 주문 및 예약이 불가합니다.')],
  [/核銷碼驗證失敗/, () => t('核銷碼驗證失敗，請確認 6 碼取餐核銷碼後再試', 'Invalid 6-char verification code. Please check and try again.', '認証コードが一致しません。6桁のコードをご確認ください。', '인증 코드가 일치하지 않습니다. 6자리 코드를 확인해 주세요.')],
  [/訂單已進入廚房備餐或完成階段/, () => t('訂單已進入廚房備餐或完成階段，無法由線上自助取消，請洽詢店家櫃檯處理。', 'This order is already preparing or completed and cannot be self-cancelled. Please contact the counter.', 'すでに調理中または完了しているためキャンセルできません。店頭へご相談ください。', '이미 조리 중이거나 완료된 주문은 온라인 취소가 불가합니다. 카운터에 문의하세요.')],
  [/本店尚未設定真實 LINE Pay 商家金鑰/, () => t('本店尚未設定真實 LINE Pay 商家金鑰，請改用「現場取餐付現」或洽店長設定。', 'LINE Pay is not configured for this store yet. Please pay cash at pickup.', 'この店舗はLINE Pay未設定です。店頭現金払いをご利用ください。', '이 매장은 LINE Pay가 설정되지 않았습니다. 현장 현금 결제를 이용해 주세요.')],
  [/尚未完成付款確認/, () => t('此訂單尚未完成付款確認，請先收款後再核銷交付', 'Payment not settled yet. Please collect payment first.', 'まだお支払いが完了していません。先に会計を完了してください。', '결제가 완료되지 않았습니다. 먼저 결제 후 완료 처리하세요.')],
  [/此操作需店長授權|需店長權限|MANAGER_REQUIRED/, () => t('此操作需店長權限，請輸入店長 PIN 覆核授權', 'Manager approval required. Please enter the Manager PIN.', '店長権限が必要です。店長PINを入力してください。', '점장 권한이 필요합니다. 점장 PIN을 입력해 주세요.')],
  [/店長覆核.*錯誤|授權碼錯誤/, () => t('授權碼驗證錯誤，請重新輸入', 'Incorrect PIN code. Please try again.', 'PINコードが正しくありません。', 'PIN 번호가 올바르지 않습니다.')],
  [/權限驗證失敗|請重新輸入.*PIN|Unauthorized/, () => t('店務權限已失效，請重新輸入授權碼', 'Merchant session expired. Please re-enter store PIN.', '店舗認証が期限切れです。PINを再入力してください。', '매장 인증이 만료되었습니다. PIN을 다시 입력해 주세요.')],
  [/已達本日限量上限|目前已售罄/, (m) => t(m[0], 'Item sold out or reached daily limit', '売切れまたは1日限定数に達しました', '품절되었거나 일일 한정 수량에 도달했습니다')],
  [/優惠券無效|未達優惠券低消/, (m) => t(m[0], 'Coupon invalid or minimum spend not met', 'クーポン無効または最低利用金額未満です', '쿠폰이 유효하지 않거나 최소 주문 금액 미만입니다')],
  [/查單嘗試次數過於頻繁/, () => t('查單次數過於頻繁，請 60 秒後再試', 'Too many lookup attempts. Please wait 60s and try again.', '照会回数が多すぎます。60秒後に再試行してください。', '조회 시도가 너무 많습니다. 60초 후 다시 시도하세요.')],
  [/統一編號格式或邏輯檢核碼錯誤/, () => t('統一編號格式或邏輯檢核碼錯誤（請輸入有效之 8 碼台灣統一編號）', 'Invalid Taiwan Tax ID (must pass 8-digit checksum).', '台湾統一番号（8桁）の形式またはチェックサムが正しくありません。', '올바른 8자리 대만 사업자등록번호가 아닙니다.')],
  [/已鎖定.*帳務|本班次已日結鎖定/, () => t('本日帳務已交班鎖定，如需補登請由店長解除鎖定', 'Today\'s shift is locked. Manager unlock is required.', '本日の精算はロック済です。店長の解除が必要です。', '오늘 마감 정산이 잠겨 있습니다. 점장 해제가 필요합니다.')],
  [/付款逾時|已逾期取消/, () => t('LINE Pay 付款已逾時取消，請重新下單', 'LINE Pay payment expired. Please place your order again.', 'LINE Pay決済が期限切れになりました。再度ご注文ください。', 'LINE Pay 결제가 만료되었습니다. 다시 주문해 주세요.')],
  [/OneTimeKey|付款條碼/, (m) => t(m[0], 'Invalid or expired LINE Pay OneTimeKey barcode. Please scan again.', 'LINE Pay決済コードが無効または期限切れです。再スキャンしてください。', 'LINE Pay 결제 바코드가 유효하지 않거나 만료되었습니다. 다시 스캔해 주세요.')]
];

const UI_DYNAMIC_PATTERNS = [
  [/^最後同步時間[:：]\s*(.+)$/, (m) => t(m[0], `Last synced: ${m[1]}`, `最終同期: ${m[1]}`, `마지막 동기화: ${m[1]}`)],
  [/^切換店鋪[:：]\s*(.+)$/, (m) => t(m[0], `Store: ${trTerm(m[1])}`, `店舗切替: ${trTerm(m[1])}`, `매장 전환: ${trTerm(m[1])}`)],
  [/^(\d+)\s*進行中$/, (m) => t(m[0], `${m[1]} active`, `${m[1]}件進行中`, `${m[1]}건 진행 중`)],
  [/^約\s*(\d+)\s*分(?:鐘)?取餐$/, (m) => t(m[0], `~${m[1]} min`, `約${m[1]}分`, `약 ${m[1]}분`)],
  [/^約\s*(\d+)\s*分$/, (m) => t(m[0], `~${m[1]} min`, `約${m[1]}分`, `약 ${m[1]}분`)],
  [/^忙碌・約\s*(\d+)\s*分$/, (m) => t(m[0], `Busy ~${m[1]}m`, `混雑 約${m[1]}分`, `혼잡 약 ${m[1]}분`)],
  [/^適中・約\s*(\d+)\s*分$/, (m) => t(m[0], `~${m[1]} min`, `約${m[1]}分`, `약 ${m[1]}분`)],
  [/^(\d+)\s*道供應中$/, (m) => t(m[0], `${m[1]} dishes`, `${m[1]}品提供中`, `${m[1]}개 메뉴`)],
  [/^共\s*×(\d+)$/, (m) => t(m[0], `Total ×${m[1]}`, `計 ×${m[1]}`, `총 ×${m[1]}`)],
  [/^共\s*(\d+)\s*份餐點?$/, (m) => t(m[0], `${m[1]} items`, `計${m[1]}点`, `총 ${m[1]}개`)],
  [/^(\d+)\s*份\s*\/\s*\$(\d+)$/, (m) => t(m[0], `${m[1]} pcs / $${m[2]}`, `${m[1]}点 / $${m[2]}`, `${m[1]}개 / $${m[2]}`)],
  [/^(\d+)\s*份\s*\(\$(\d+)\s*\/\s*(\d+)%\)$/, (m) => t(m[0], `${m[1]} pcs ($${m[2]} / ${m[3]}%)`, `${m[1]}点 ($${m[2]} / ${m[3]}%)`, `${m[1]}개 ($${m[2]} / ${m[3]}%)`)],
  [/^(\d+)\s*份\s*\/\s*NT\$\s*([\d,]+)$/, (m) => t(m[0], `${m[1]} pcs / NT$ ${m[2]}`, `${m[1]}点 / NT$ ${m[2]}`, `${m[1]}개 / NT$ ${m[2]}`)],
  [/^(\d+)\s*分\((\d+)單\)$/, (m) => t(m[0], `${m[1]}m (${m[2]})`, `${m[1]}分(${m[2]}件)`, `${m[1]}분(${m[2]}건)`)],
  [/^(\d+)-(\d+)時$/, (m) => t(m[0], `${m[1]}-${m[2]}h`, `${m[1]}-${m[2]}時`, `${m[1]}-${m[2]}시`)],
  [/^(\d+)時後$/, (m) => t(m[0], `${m[1]}h+`, `${m[1]}時以降`, `${m[1]}시 이후`)],
  [/^(\d+)\s*份$/, (m) => t(m[0], `${m[1]} items`, `${m[1]}点`, `${m[1]}개`)],
  [/^(\d+)\s*單$/, (m) => t(m[0], `${m[1]} orders`, `${m[1]}件`, `${m[1]}건`)],
  [/^(\d+)\s*筆$/, (m) => t(m[0], `${m[1]} orders`, `${m[1]}件`, `${m[1]}건`)],
  [/^今日\s*\(([^)]+)\)\s*\[(\d+)\]$/, (m) => t(m[0], `Today (${m[1]}) [${m[2]}]`, `本日 (${m[1]}) [${m[2]}]`, `오늘 (${m[1]}) [${m[2]}]`)],
  [/^明日\s*\(([^)]+)\)\s*\[(\d+)\]$/, (m) => t(m[0], `Tomorrow (${m[1]}) [${m[2]}]`, `明日 (${m[1]}) [${m[2]}]`, `내일 (${m[1]}) [${m[2]}]`)],
  [/^今日逐時\s*\((\d+)單\)$/, (m) => t(m[0], `Today Hourly (${m[1]})`, `本日時間帯別 (${m[1]}件)`, `오늘 시간별 (${m[1]}건)`)],
  [/^全區間含未來預訂\s*\((\d+)單\)$/, (m) => t(m[0], `All + Future Pre-orders (${m[1]})`, `全期間・未来予約含む (${m[1]}件)`, `전체 + 향후 예약 (${m[1]}건)`)],
  [/^已收款\s*(\d+)\s*單\s*・\s*客單價\s*NT\$\s*([\d,]+)$/, (m) => t(m[0], `Paid ${m[1]} orders • Avg NT$ ${m[2]}`, `支払済 ${m[1]}件・客単価 NT$ ${m[2]}`, `결제 ${m[1]}건 • 평균 NT$ ${m[2]}`)],
  [/^區間待收\s*(\d+)\s*單\s*・\s*未來預訂\s*(\d+)\s*單$/, (m) => t(m[0], `Unpaid ${m[1]} • Future Pre-order ${m[2]}`, `未収 ${m[1]}件・未来予約 ${m[2]}件`, `미수금 ${m[1]}건 • 향후 예약 ${m[2]}건`)],
  [/^基礎\s*(\d+)分\s*・\s*佇列\s*(\d+)\/(\d+)\s*單\s*\((\d+)%\)$/, (m) => t(m[0], `Base ${m[1]}m • Queue ${m[2]}/${m[3]} (${m[4]}%)`, `基本${m[1]}分・待機 ${m[2]}/${m[3]} (${m[4]}%)`, `기본 ${m[1]}분 • 대기 ${m[2]}/${m[3]} (${m[4]}%)`)],
  [/^總折扣成本\s*-NT\$\s*([\d,]+)$/, (m) => t(m[0], `Total Discounts -NT$ ${m[1]}`, `割引コスト計 -NT$ ${m[1]}`, `총 할인 비용 -NT$ ${m[1]}`)],
  [/^已下鍋\s*(\d+)分\s*\(負荷\s*([\d.]+)\)$/, (m) => t(m[0], `Cooking ${m[1]}m (Load ${m[2]})`, `調理${m[1]}分 (負荷 ${m[2]})`, `조리 ${m[1]}분 (부하 ${m[2]})`)],
  [/^點此收款結帳\s*\(NT\$\s*([\d,]+)\)$/, (m) => t(m[0], `Collect Payment (NT$ ${m[1]})`, `会計する (NT$ ${m[1]})`, `결제 수금 (NT$ ${m[1]})`)],
  [/^確認收訖\s*NT\$\s*([\d,]+)$/, (m) => t(m[0], `Confirm Received NT$ ${m[1]}`, `受領確定 NT$ ${m[1]}`, `수금 확인 NT$ ${m[1]}`)],
  [/^(\d+)\s*組選項\s*\(ID:([^)]+)\)$/, (m) => t(m[0], `${m[1]} option groups (ID:${m[2]})`, `${m[1]}組オプション (ID:${m[2]})`, `옵션 ${m[1]}개 그룹 (ID:${m[2]})`)],
  [/^目前架上菜單（共\s*(\d+)\s*道，支援每日限量自動扣減售罄與客製加料規則）$/, (m) => t(m[0], `Active Menu (${m[1]} items • supports daily limits & custom modifiers)`, `登録メニュー（全${m[1]}品・日次数量限定・オプション対応）`, `등록 메뉴 (총 ${m[1]}개 • 일일 한정・커스텀 옵션 지원)`)],
  [/^製作中\s*(\d+)\s*單\s*・\s*合共\s*(\d+)\s*份餐點$/, (m) => t(m[0], `Preparing ${m[1]} orders • ${m[2]} items total`, `調理中 ${m[1]}件・計 ${m[2]}点`, `조리 중 ${m[1]}건 • 총 ${m[2]}개`)],
  [/^應有\s*\$(\d+)$/, (m) => t(m[0], `Expected $${m[1]}`, `理論額 $${m[1]}`, `예상 $${m[1]}`)],
  [/^NT\$\s*([\d,\-]+)\s*\(帳實相符\)$/, (m) => t(m[0], `NT$ ${m[1]} (Balanced)`, `NT$ ${m[1]} (一致)`, `NT$ ${m[1]} (일치)`)],
  [/^最近\s*(\d+)\s*筆紀錄$/, (m) => t(m[0], `Latest ${m[1]} records`, `直近 ${m[1]}件`, `최근 ${m[1]}건`)],
  [/^(\d+)\s*筆未來日期預訂單$/, (m) => t(m[0], `${m[1]} future pre-orders`, `未来日の予約 ${m[1]}件`, `향후 예약 주문 ${m[1]}건`)],
  [/^，佔比\s*(\d+)%）。$/, (m) => t(m[0], `, ${m[1]}% share).`, `、シェア${m[1]}%）。`, `, 점유율 ${m[1]}%).`)],
  [/^掛單\s*\((\d+)\)$/, (m) => t(m[0], `Hold (${m[1]})`, `保留 (${m[1]})`, `보류 (${m[1]})`)],
  [/^剩\s*(\d+)\s*份$/, (m) => t(m[0], `${m[1]} left`, `残り${m[1]}`, `${m[1]}개 남음`)],
  [/^已備齊\s*(\d+)\s*\/\s*(\d+)\s*項$/, (m) => t(m[0], `Ready ${m[1]}/${m[2]}`, `準備済 ${m[1]}/${m[2]}`, `준비됨 ${m[1]}/${m[2]}`)],
  [/^第\s*(\d+)\s*次呼叫$/, (m) => t(m[0], `Call #${m[1]}`, `${m[1]}回目呼出`, `${m[1]}회 호출`)],
  [/^核銷碼[:：]\s*([A-Z0-9*]+)$/, (m) => t(m[0], `Code: ${m[1]}`, `認証コード: ${m[1]}`, `인증코드: ${m[1]}`)],
  [/^取餐號\s*#([A-Z0-9\-]+)\s*\(核銷碼\s*([A-Z0-9*]+)\)$/, (m) => t(m[0], `Pickup #${m[1]} (Code ${m[2]})`, `受取 #${m[1]} (認証 ${m[2]})`, `픽업 #${m[1]} (코드 ${m[2]})`)],
  [/^預覽單號\s*#([A-Z0-9\-]+)[（(]([^）)]+)[）)]$/, (m) => t(m[0], `Preview #${m[1]} (${translateSystemText(m[2])})`, `プレビュー #${m[1]} (${translateSystemText(m[2])})`, `미리보기 #${m[1]} (${translateSystemText(m[2])})`)],
  [/^預覽單號\s*#([A-Z0-9\-]+)[（(]([^）)]+)[）)]$/, (m) => t(m[0], `Preview #${m[1]} (${translateSystemText(m[2])})`, `プレビュー #${m[1]} (${translateSystemText(m[2])})`, `미리보기 #${m[1]} (${translateSystemText(m[2])})`)],
  [/^確認收款並立即出單\s*#([A-Z0-9\-]+)$/, (m) => t(m[0], `Confirm Payment & Print #${m[1]}`, `会計確定・発券 #${m[1]}`, `결제 확인 및 출식 #${m[1]}`)],
  [/^櫃檯點餐單\s*\(#([A-Z0-9\-]+)\)$/, (m) => t(m[0], `Counter Ticket (#${m[1]})`, `レジ注文票 (#${m[1]})`, `카운터 주문서 (#${m[1]})`)],
  [/^前往收銀確認\s*\(NT\$\s*([\d,]+)\)\s*[→➔]?$/, (m) => t(m[0], `Checkout (NT$ ${m[1]}) →`, `会計確認へ (NT$ ${m[1]}) →`, `결제 확인 (NT$ ${m[1]}) →`)],
  [/^前往收銀確認\s*\(NT\$\s*([\d,]+)\)\s*[→➔]?$/, (m) => t(m[0], `Checkout (NT$ ${m[1]}) →`, `会計確認へ (NT$ ${m[1]}) →`, `결제 확인 (NT$ ${m[1]}) →`)],
  [/^(.+?)\s*・\s*共\s*(\d+)\s*份餐點$/, (m) => t(m[0], `${trTerm(m[1])} • ${m[2]} items`, `${trTerm(m[1])}・計 ${m[2]}点`, `${trTerm(m[1])} • 총 ${m[2]}개`)],
  [/^目前\s*Session\s*憑證有效（範圍[:：]\s*(\S+)\s*・\s*剩餘約\s*(\d+)\s*分鐘）$/, (m) => t(m[0], `Session Active (Store: ${m[1]} • ~${m[2]}m left)`, `セッション有効 (店舗: ${m[1]}・残り約${m[2]}分)`, `세션 유효 (매장: ${m[1]} • 약 ${m[2]}분 남음)`)],
  [/^綁定「([^」]+)」專屬官方帳號$/, (m) => t(m[0], `Link "${trTerm(m[1])}" Custom LINE OA`, `「${trTerm(m[1])}」専用LINE公式アカウント連携`, `"${trTerm(m[1])}" 전용 LINE 공식계정 연동`)],
  [/^將此平板綁定為「([^」]+)」專用機$/, (m) => t(m[0], `Bind Tablet to "${trTerm(m[1])}"`, `この端末を「${trTerm(m[1])}」専用機に設定`, `이 태블릿을 "${trTerm(m[1])}" 전용기로 고정`)],
  [/^已綁定為「([^」]+)」專用機\s*\(點此解除\)$/, (m) => t(m[0], `Bound to "${trTerm(m[1])}" (Tap to Unbind)`, `「${trTerm(m[1])}」専用機に設定済 (解除)`, `"${trTerm(m[1])}" 전용기 고정됨 (해제)`)],
  [/^輸入「([^」]+)」目前舊店長\s*PIN\s*\(4~8碼\)\s*\*?$/, (m) => t(m[0], `Current Manager PIN for "${trTerm(m[1])}" (4-8 digits) *`, `「${trTerm(m[1])}」現在の店長PIN (4〜8桁) *`, `"${trTerm(m[1])}" 현재 점장 PIN (4~8자리) *`)],
  [/^設定「([^」]+)」新店長\s*PIN\s*\(4~8碼\)\s*\*?$/, (m) => t(m[0], `New Manager PIN for "${trTerm(m[1])}" (4-8 digits) *`, `「${trTerm(m[1])}」新店長PIN (4〜8桁) *`, `"${trTerm(m[1])}" 새 점장 PIN (4~8자리) *`)],
  [/^平均客單價[:：]\s*NT\$\s*([\d,]+)$/, (m) => t(m[0], `Avg Order Value: NT$ ${m[1]}`, `平均客単価: NT$ ${m[1]}`, `평균 객단가: NT$ ${m[1]}`)],
  [/^總折扣成本\s*-NT\$\s*([\d,]+)$/, (m) => t(m[0], `Total Discounts -NT$ ${m[1]}`, `割引コスト計 -NT$ ${m[1]}`, `총 할인 비용 -NT$ ${m[1]}`)],
  [/^餐具\(\+\$(\d+)\)$/, (m) => t(m[0], `Cutlery (+$${m[1]})`, `箸・スプーン (+$${m[1]})`, `수저 (+$${m[1]})`)],
  [/^餐具\(\$0\)$/, () => t('餐具($0)', 'Cutlery ($0)', 'カトラリー($0)', '수저 ($0)')],
  [/^含免洗餐具\+\$(\d+)$/, (m) => t(m[0], `Cutlery +$${m[1]}`, `カトラリー+$${m[1]}`, `일회용품 +$${m[1]}`)],
  [/^離峰折抵-\$(\d+)$/, (m) => t(m[0], `Promo -$${m[1]}`, `割引-$${m[1]}`, `할인 -$${m[1]}`)],
  [/^已過\s*(\d+)\s*分$/, (m) => t(m[0], `${m[1]}m elapsed`, `${m[1]}分経過`, `${m[1]}분 경과`)],
  [/^已選\s*(\d+)\s*項$/, (m) => t(m[0], `${m[1]} selected`, `${m[1]}件選択`, `${m[1]}개 선택`)],
  [/^滿\s*\$(\d+)$/, (m) => t(m[0], `Min $${m[1]}`, `$${m[1]}以上`, `$${m[1]} 이상`)],
  [/^[（(]滿\s*\$(\d+)[）)]$/, (m) => t(m[0], `(Min $${m[1]})`, `($${m[1]}以上)`, `($${m[1]} 이상)`)]
];

// 3. 完整長詞優先 UI 翻譯詞表（涵蓋所有頁面、POS、KDS、分析、日結、小票、設定四分頁、全部彈窗與提示）
const UI_PHRASE_TRANSLATIONS = [
  // ---- Portal 入口頁 ----
  ['ISO/IEC 18004 真實 QR 核銷 × 時段配額控管 × KDS 鏡頭掃碼 × 會計級交班日結單', 'ISO/IEC 18004 Verified QR × 15m Slot Quota × KDS Camera Scan × Shift Z-Report', 'ISO/IEC 18004 QR認証 × 時間枠制御 × KDSスキャン × シフト精算書', 'ISO/IEC 18004 QR 인증 × 시간대 정원 × KDS 스캔 × 마감 정산서'],
  ['ISO/IEC 18004 真實 QR 核銷 × 時段配額控管 × KDS 鏡頭掃碼 × 會計級交班日結', 'ISO/IEC 18004 Verified QR × 15m Slot Quota × KDS Camera Scan × Shift Z-Report', 'ISO/IEC 18004 QR認証 × 時間枠制御 × KDSスキャン × シフト精算', 'ISO/IEC 18004 QR 인증 × 시간대 정원 × KDS 스캔 × 마감 정산'],
  ['支援 15 分鐘時段配額預訂、動態產能候餐預估、多輪智慧選餐顧問與標準 ISO QR Code 防偽電子取餐單。', '15-min slot quota pre-orders, live wait estimates, AI advisor, and ISO QR pickup tickets.', '15分枠予約、リアルタイム待ち時間予測、AI案内、ISO QR電子チケット対応。', '15분 단위 예약 정원, 실시간 대기 예측, AI 추천, ISO QR 픽업 티켓 지원.'],
  ['具備 4 碼雲端 HMAC Session 保護、KDS 鏡頭掃碼核銷、未收款結單強制防呆攔截與完整錢箱交班日結單。', 'Cloud HMAC PIN security, KDS camera QR verification, unpaid checkout guard, and full Shift Z-Reports.', 'クラウドHMAC認証、KDSカメラQR検収、未会計防止ロック、完全シフト精算書対応。', '클라우드 HMAC PIN 보안, KDS 카메라 QR 확인, 미결제 방지, 완전 교대 정산서 지원.'],
  ['全螢幕平板 POS + KDS 鏡頭掃碼核銷 + 會計日結後台 (', 'Fullscreen Tablet POS + KDS QR Scanner + Accounting Backoffice (', 'フルスクリーンPOS + KDS QR検収 + 会計管理 (', '전체화면 POS + KDS QR 스캔 + 회계 관리 ('],
  ['標準可掃描防偽 QR 電子憑證', 'Scannable Anti-Fraud QR Tickets', 'スキャン可能な偽造防止QRチケット', '스캔 가능한 위조 방지 QR 티켓'],
  ['店家全螢幕收銀・KDS 鏡頭核銷・會計日結', 'Fullscreen POS • KDS Scanner • Shift Z-Report', '店頭POS・KDS検収・レジ締め精算', '매장 POS • KDS 스캔 • 마감 정산'],
  ['線上掃碼點餐 (', 'QR Mobile Ordering (', 'スマホQR注文 (', '모바일 QR 주문 ('],
  ['學生掃碼點餐入口', 'Student QR Ordering', '学生スマホ注文入口', '학생 QR 주문 입구'],
  ['學生掃碼點餐端', 'Student Mobile Ordering', '学生モバイル注文', '학생 모바일 주문'],
  ['進入學生掃碼點餐 ➔', 'Start Ordering ➔', '注文を開始 ➔', '주문 시작하기 ➔'],
  ['商用全螢幕平板收銀', 'Commercial Tablet POS', '業務用タブレットPOS', '상업용 태블릿 POS'],
  ['進入店家營運中心 ➔', 'Open Merchant POS ➔', '店舗管理センターへ ➔', '매장 운영 센터 열기 ➔'],
  ['，以及', ', and', '、および', ', 및'],
  ['整合', 'Unified', '統合型', '통합'],

  // ---- Header / Audio Banner / Cart / My Orders ----
  ['瀏覽器接單/叫號鈴聲尚未解鎖（重整頁面後需點擊一次畫面才能發出聲音）', 'Browser chime/voice locked (tap once after reload to enable audio)', 'ブラウザ音声がロック中（画面を1回タップして音声を有効化）', '브라우저 알림음이 잠겨 있습니다 (새로고침 후 한 번 탭하여 활성화)'],
  ['點此立即啟用音效', 'Tap to Enable Sound', 'タップして音声を有効化', '탭하여 알림음 켜기'],
  ['請輸入完整手機號碼，例如：0912345678', 'Enter full mobile number, e.g. 0912345678', '携帯番号を入力（例：0912345678）', '휴대폰 번호 입력 (예: 0912345678)'],
  ['跨裝置安全找回訂單（輸入「6 碼防偽核銷碼」，或「4 碼取餐號 + 手機末 3 碼」）', 'Find order across devices (6-char code OR Pickup # + last 3 phone digits)', '他端末から注文照会（6桁認証コード、または受取番号＋携帯下3桁）', '다른 기기 주문 찾기 (6자리 인증코드 또는 픽업번호+전화 뒤 3자리)'],
  ['6碼防偽碼 或 4碼取餐號', '6-char Code or Pickup #', '6桁コードまたは受取番号', '6자리 코드 또는 픽업번호'],
  ['手機末3碼 (若用取餐號)', 'Last 3 phone digits', '携帯下3桁(番号検索時)', '전화 뒤 3자리'],
  ['驗證找回', 'Verify & Find', '照会する', '조회하기'],
  ['展開', 'Expand', '開く', '펼치기'],
  ['收合', 'Collapse', '閉じる', '접기'],
  ['通知取餐', 'Call Pickup', '受取呼出', '픽업 호출'],
  ['確認金額・收款找零與出單', 'Confirm Amount, Change & Print', '金額確認・お釣り・発券', '금액 확인・거스름돈・출식'],
  ['返回修改', 'Back to Edit', '戻って修正', '돌아가기'],
  ['新單語音播報:', 'New Order Voice:', '新規注文音声:', '신규 주문 음성:'],
  ['新單語音播報：', 'New Order Voice: ', '新規注文音声：', '신규 주문 음성: '],
  ['廚房分站過濾:', 'Kitchen Station:', 'キッチン担当:', '주방 파트 필터:'],
  ['排序:', 'Sort:', '並び順:', '정렬:'],
  ['開', 'ON', 'ON', '켜짐'],
  ['關', 'OFF', 'OFF', '꺼짐'],
  ['」（售出', '" (sold', '」（販売数', '" (판매'],
  ['系統共有', 'System has', '現在合計', '현재 총'],
  ['總折扣成本', 'Total Discounts', '割引コスト計', '총 할인 비용'],
  ['總折讓成本', 'Total Discounts', '割引コスト計', '총 할인 비용'],
  ['本店目前營業狀態', 'Current Store Status', '現在の営業状態', '현재 매장 영업 상태'],
  ['暫停營業（全面停止現場點餐與預訂）', 'Paused (Stops ALL Ordering & Pre-orders)', '営業休止（注文・予約すべて停止）', '영업 중지 (모든 주문 및 예약 중단)'],
  ['一次性免洗餐具收費金額 (NT$)', 'Disposable Cutlery Fee (NT$)', 'カトラリー料金 (NT$)', '일회용 수저 요금 (NT$)'],
  ['空閒時基礎出餐時間 (分鐘)', 'Base Prep Time (min)', '基本調理時間 (分)', '기본 조리 시간 (분)'],
  ['每 15 分鐘產能與預訂配額上限 (份數)', 'Max Capacity per 15 Min (portions)', '15分あたりの上限 (食数)', '15분당 최대 생산량 (수량)'],
  ['預訂單提前自動推入廚房時間 (分鐘)', 'Pre-order Auto-Fire Lead Time (min)', '予約自動調理開始 (分前)', '예약 자동 조리 투입 (분 전)'],
  ['預設授權頻道編號', 'Default LINE Channel ID', '標準LINEチャネルID', '기본 LINE 채널 ID'],
  ['預設：2012260287', 'Default: 2012260287', '既定: 2012260287', '기본값: 2012260287'],
  ['預設授權頻道密鑰', 'Default LINE Channel Secret', '標準LINEチャネルシークレット', '기본 LINE 채널 시크릿'],
  ['由雲端伺服器安全託管', 'Securely managed on cloud server', 'クラウドサーバーで安全に管理', '클라우드 서버에서 안전하게 관리됨'],
  ['預設訊息推播存取權杖', 'Default Push Access Token', '標準プッシュアクセストークン', '기본 푸시 액세스 토큰'],
  ['本店 LINE Pay Channel ID (商家金流代號)', 'Store LINE Pay Channel ID', '店舗 LINE Pay Channel ID', '매장 LINE Pay Channel ID'],
  ['如：1657000123 (留空使用各店獨立沙盒)', 'e.g. 1657000123 (blank for sandbox)', '例：1657000123（空欄でサンドボックス）', '예: 1657000123 (비워두면 샌드박스)'],
  ['本店 LINE Pay Channel Secret Key', 'Store LINE Pay Channel Secret Key', '店舗 LINE Pay Channel Secret Key', '매장 LINE Pay Channel Secret Key'],
  ['收銀員專屬 PIN (4~8碼)', 'Cashier Staff PIN (4-8 digits)', 'レジ担当専用PIN (4〜8桁)', '캐셔 전용 PIN (4~8자리)'],
  ['例如：1234', 'e.g. 1234', '例：1234', '예: 1234'],
  ['王店長, 小明, 小美', 'Manager Wang, Alex, Amy', '山田店長, 佐藤, 鈴木', '김점장, 민수, 지영'],
  ['櫃檯收據與錢箱機', 'Counter Receipt & Drawer', 'レジレシート・ドロアー機', '카운터 영수증 & 현금서랍기'],
  ['廚房熱菜工單機', 'Kitchen Hot-Line Printer', 'キッチン調理伝票機', '주방 조리표 프린터'],
  ['飲料/貼紙機', 'Drink / Label Printer', 'ドリンク・ラベル機', '음료/라벨 프린터'],
  ['未配對（降級為瀏覽器列印）', 'Unpaired (Browser print fallback)', '未接続（ブラウザ印刷に切替）', '미연결 (브라우저 인쇄로 전환)'],
  ['未配對 (降級為瀏覽器列印)', 'Unpaired (Browser print fallback)', '未接続（ブラウザ印刷に切替）', '미연결 (브라우저 인쇄로 전환)'],
  ['事由 (如: 買冰塊、買塑膠袋)', 'Reason (e.g. ice, plastic bags)', '用途（例：氷、レジ袋購入）', '사유 (예: 얼음, 비닐봉투 구매)'],
  ['單價 ($) *', 'Price ($) *', '単価 ($) *', '단가 ($) *'],
  ['預設無色', 'Default (No color)', 'デフォルト（無色）', '기본 (색상 없음)'],
  ['英文 / 國際菜名 (選填，供外籍生切換英文/日韓介面顯示)', 'English / International Name (Optional, for EN/JA/KO UI)', '英語・国際メニュー名（任意・外国語表示用）', '영문 / 국제 메뉴명 (선택, 외국어 UI용)'],
  ['套用範本:', 'Presets:', 'テンプレート:', '템플릿 적용:'],

  // ---- Header / Cart / Ticket / My Orders / Lookup / LINE Bind / AI Advisor ----
  ['最後同步時間', 'Last synced', '最終同期', '마지막 동기화'],
  ['點擊立即同步雲端資料', 'Tap to sync cloud now', 'タップしてクラウド同期', '클라우드 즉시 동기화'],
  ['開啟今日錢箱交班日結單', 'Open daily shift Z-report', '本日のシフト精算書を開く', '오늘 교대 마감 정산서 열기'],
  ['立即銷毀時效憑證並鎖定後台', 'Revoke session and lock POS', '認証を破棄してロック', '세션 종료 및 POS 잠금'],
  ['安全鎖定並卸載店家後台節點', 'Lock and unload POS session', '安全にロックする', '안전하게 POS 잠금'],
  ['開啟顧客叫號大螢幕看板', 'Open Customer TV Call Board', '呼出大画面ボードを開く', '고객 호출 대형 전광판 열기'],
  ['確認購物車明細與預訂設定', 'Review Cart & Pickup Options', 'カート内容と受取設定の確認', '장바구니 내역 및 픽업 설정 확인'],
  ['查看購物車・選取餐與預訂時間', 'View Cart & Pickup Time', 'カートを見る・受取時間選択', '장바구니 보기・픽업 시간 선택'],
  ['櫃檯收銀數字鍵盤', 'POS Cash Numpad', 'レジ現金テンキー', 'POS 현금 숫자 키패드'],
  ['點選輸入顧客實收金額', 'Enter Cash Tendered', 'お預かり金額を入力', '고객 수령 금액 입력'],
  ['ISO/IEC 18004 光學條碼核銷', 'ISO/IEC 18004 Optical QR Verification', 'ISO/IEC 18004 QRコード検収', 'ISO/IEC 18004 QR 코드 인증'],
  ['掃描顧客電子取餐憑證 QR Code', 'Scan Customer Pickup QR Code', 'お客様の受取QRコードをスキャン', '고객 픽업 QR 코드 스캔'],
  ['廚房出單小票與日結單預覽', '80mm Ticket & Z-Report Preview', '80mm伝票・精算書プレビュー', '80mm 영수증・마감 정산 미리보기'],
  ['櫃檯掛單暫存佇列', 'Counter Held Orders Queue', '一時保留リスト', '카운터 보류 주문 목록'],
  ['暫存掛單清單（隨時取回結帳）', 'Held Orders (Resume Anytime)', '保留注文一覧（いつでも再開可）', '보류 주문 목록 (언제든 결제 재개)'],
  ['未完成訂單修改與單品作廢', 'Modify Active Order / Void Item', '注文内容の変更・単品取消', '진행 주문 수정 / 단품 취소'],
  ['改單 / 單品作廢', 'Edit Order / Void Item', '注文修正 / 単品取消', '주문 수정 / 단품 취소'],
  ['行動支付線上結帳收銀台', 'Online Mobile Payment Checkout', 'モバイル決済チェックアウト', '모바일 온라인 결제창'],
  ['LINE Pay 付款確認', 'LINE Pay Payment Confirmation', 'LINE Pay 決済確認', 'LINE Pay 결제 확인'],
  ['雲端 HMAC 時效簽章驗證 (4碼)', 'Cloud HMAC Session Auth (PIN)', 'クラウドHMAC認証 (PIN)', '클라우드 HMAC 세션 인증 (PIN)'],
  ['店家營運管理授權驗證', 'Merchant Operations Authorization', '店舗管理システム認証', '매장 운영 관리 권한 인증'],
  ['返回點餐頁', 'Back to Ordering', '注文ページへ戻る', '주문 화면으로 돌아가기'],
  ['MealFlow 系統確認', 'MealFlow Confirmation', 'MealFlow システム確認', 'MealFlow 시스템 확인'],
  ['請確認操作', 'Confirm Action', '操作の確認', '작업 확인'],
  ['應付總計金額', 'Total Due', 'お支払い合計', '총 결제 금액'],
  ['防偽動態電子取餐憑證', 'Verified Live Pickup Ticket', '偽造防止リアルタイム受取チケット', '위조 방지 실시간 픽업 티켓'],
  ['您的專屬取餐流水號', 'Your Pickup Number', 'お客様の受取番号', '고객님의 픽업 번호'],
  ['廚房正為您製作餐點中', 'Kitchen is preparing your order', 'ただいまキッチンで調理中です', '주방에서 메뉴를 조리 중입니다'],
  ['伺服器 HMAC 簽章防偽核銷碼', 'Server HMAC Verification Code', 'サーバー署名済み認証コード', '서버 HMAC 위조 방지 인증코드'],
  ['領餐時請供店員掃描下方 QR Code 或核對此 6 碼', 'Show QR below or this 6-char code at counter when picking up', '受取時に下のQRコードまたは6桁コードをご提示ください', '픽업 시 아래 QR 코드 또는 6자리 인증코드를 보여주세요'],
  ['ISO/IEC 18004 標準追蹤與核銷條碼', 'ISO/IEC 18004 Tracking & Verification QR', 'ISO/IEC 18004 追跡・認証QRコード', 'ISO/IEC 18004 추적 및 인증 QR'],
  ['顧客追蹤 & 櫃檯核銷 QR Code', 'Order Tracking & Counter Verify QR', '注文追跡 & 店頭認証QRコード', '주문 추적 & 카운터 확인 QR'],
  ['手機相機直接掃描即可', 'Scan with phone camera to ', 'スマホカメラでスキャンすると', '휴대폰 카메라로 스캔하면 '],
  ['開啟此訂單即時追蹤網頁', 'open live order tracking', 'この注文の追跡ページが開きます', '실시간 주문 추적 페이지가 열립니다'],
  ['；取餐時出示供店家平板鏡頭或掃碼槍掃描即可秒速核銷。', '; show at counter for instant QR scan pickup.', '。受取時に店頭で提示すると即座に検収されます。', '. 픽업 시 카운터에서 스캔하여 즉시 수령하세요.'],
  ['訂單狀態歷程時間軸', 'Order Status Timeline', '注文ステータス履歴', '주문 상태 타임라인'],
  ['訂單成立並送入廚房', 'Order confirmed & sent to kitchen', '注文確定・キッチンへ送信', '주문 접수 및 주방 전달'],
  ['綁定取餐推播通知', 'Link Pickup Push Alerts', '受取プッシュ通知連携', '픽업 알림 연동'],
  ['綁定取餐推播', 'Link Alerts', '通知連携', '알림 연동'],
  ['推播已綁定', 'Alerts Linked', '通知連携済', '알림 연동됨'],
  ['目前叫號', 'Now Calling', '呼出中', '현재 호출'],
  ['前方等候', 'Ahead of You', '待ち件数', '앞 대기'],
  ['預估剩餘', 'Est. Wait', '予想残り', '예상 대기'],
  ['已接單', 'Confirmed', '受付済', '접수됨'],
  ['排程候鍋', 'Scheduled', '予約待機', '예약 대기'],
  ['廚房製作', 'Preparing', '調理中', '조리 중'],
  ['叫號取餐', 'Pickup', '受取呼出', '호출 픽업'],
  ['訂單憑證：', 'Order ID: ', '注文ID: ', '주문번호: '],
  ['下單時間：', 'Ordered: ', '注文時刻: ', '주문시각: '],
  ['手機末碼：', 'Phone last 3: ', '携帯下3桁: ', '전화 뒤 3자리: '],
  ['總計金額', 'Total', '合計金額', '총 금액'],
  ['取餐時段：', 'Pickup Slot: ', '受取時間枠: ', '픽업 시간: '],
  ['支援雙重驗證跨裝置安全找回', 'Secure 2-factor cross-device lookup', '2要素認証で他端末から安全に照会', '2단계 인증으로 다른 기기 주문 찾기'],
  ['我的點餐紀錄與跨裝置訂單查詢', 'My Orders & Cross-Device Lookup', '注文履歴・他端末注文照会', '내 주문 내역 및 다른 기기 조회'],
  ['MealFlow 跨裝置查單', 'MealFlow Order Lookup', 'MealFlow 注文照会', 'MealFlow 주문 조회'],
  ['找回電子取餐憑證', 'Find Electronic Pickup Ticket', '電子受取チケットを照会', '전자 픽업 티켓 찾기'],
  ['LINE 官方帳號與電子信箱即時通知', 'LINE Official Account & Email Alerts', 'LINE公式アカウント・メール即時通知', 'LINE 공식 계정 및 이메일 실시간 알림'],
  ['一鍵透過 LINE 帳號授權綁定', '1-Tap LINE Account Link', 'LINEアカウントでワンタップ連携', 'LINE 계정 원클릭 연동'],
  ['點擊下方按鈕將跳轉至 LINE 官方授權畫面。當餐點製作完成或預訂需繳費時，雲端伺服器將自動推播通知卡給您！', 'Tap below to sign in with LINE. You will receive automatic push alerts when your meal is ready!', '下のボタンからLINE認証を行うと、出来上がり時に自動でプッシュ通知が届きます！', '아래 버튼으로 LINE 인증을 완료하면 음식이 준비될 때 자동으로 푸시 알림을 보내드립니다!'],
  ['使用 LINE 帳號一鍵授權綁定', 'Link with LINE Account', 'LINEアカウントで連携する', 'LINE 계정으로 연동하기'],
  ['綁定電子信箱免費取餐通知 / 或手動填入識別碼', 'Link Email for Free Alerts / Manual ID', 'メール通知登録 / 手動ID入力', '이메일 무료 알림 등록 / 수동 ID 입력'],
  ['電子信箱 (推薦綁定)', 'Email Address (Recommended)', 'メールアドレス（推奨）', '이메일 주소 (권장)'],
  ['LINE 識別碼 (選填，若已用上方按鈕授權會自動帶入)', 'LINE User ID (Optional, auto-filled after login)', 'LINEユーザーID（任意・認証後自動入力）', 'LINE ID (선택, 위 인증 시 자동 입력)'],
  ['U開頭之 33 碼識別碼', '33-char ID starting with U', 'Uで始まる33文字のID', 'U로 시작하는 33자리 ID'],
  ['儲存通知設定', 'Save Notification Settings', '通知設定を保存', '알림 설정 저장'],
  ['開啟網頁震動響鈴', 'Enable Browser Chime & Vibrate', 'ブラウザ通知・バイブを有効化', '브라우저 진동・알림음 켜기'],
  ['最近推播紀錄匣', 'Recent Notification Log', '最近の通知履歴', '최근 알림 기록'],
  ['顯示名稱', 'Display Name', '表示名', '표시 이름'],
  ['例如：王小明', 'e.g. Alex Chen', '例：山田太郎', '예: 김민수'],
  ['MealFlow 智慧選餐與免排隊助手', 'MealFlow Smart Meal & Fast-Lane Advisor', 'MealFlow AIメニュー・時短アシスタント', 'MealFlow 스마트 메뉴・빠른 픽업 도우미'],
  ['依即時排隊狀況幫你快速選餐', 'Smart meal picks based on live wait times', 'リアルタイムの混雑状況から最適な一品を提案', '실시간 대기 현황 기반 빠른 메뉴 추천'],
  ['10分鐘內快取', 'Under 10 min', '10分以内受取', '10분 내 빠른 픽업'],
  ['100元內超值', 'Under NT$100', 'NT$100以下', 'NT$100 이하 가성비'],
  ['高蛋白大份量', 'High Protein', '高タンパク満腹', '고단백 푸짐한 양'],
  ['辣味免排隊', 'Spicy & Fast', '旨辛・待ちなし', '매콤 & 빠른 픽업'],
  ['輸入想吃的口味、預算或「哪家最快？」...', 'Ask cravings, budget, or "Which is fastest?"...', '食べたい味・予算や「一番早い店は？」を入力...', '원하는 맛, 예산 또는 "어디가 가장 빨라?" 입력...'],

  // ---- Merchant POS & Two-Step Checkout ----
  ['送出 ESC/POS 開錢箱指令', 'Send ESC/POS open cash drawer command', 'ESC/POSドロアー開放コマンド送信', 'ESC/POS 현금 서랍 열기 명령'],
  ['一鍵切換售罄或上架狀態', '1-tap toggle Sold Out / Available', 'ワンタップで売切れ・販売中切替', '원클릭 품절/판매 전환'],
  ['櫃檯點餐單', 'Counter Ticket', 'レジ注文票', '카운터 주문서'],
  ['進階選項（預訂 / 折讓 / 備註 / 電話 / 統編）', 'More Options (Pre-order / Discount / Note / Phone)', '詳細オプション（予約・割引・メモ・電話）', '추가 옵션 (예약 / 할인 / 메모 / 전화)'],
  ['櫃檯收銀確認・多元付款找零', 'Counter Checkout & Multi-Pay Change', 'レジ会計確認・お釣り計算', '카운터 결제 확인 및 거스름돈'],
  ['選擇收款方式（支援現金、行動支付與複合付款）', 'Payment Method (Cash, LINE Pay & Split Pay)', 'お支払い方法（現金・LINE Pay・併用払い）', '결제 수단 (현금・LINE Pay・복합 결제)'],
  ['確認收款並立即出單', 'Confirm Payment & Print', '会計確定・発券', '결제 확인 및 출식'],
  ['顧客實收現金', 'Cash Tendered', 'お預かり現金', '받은 현금'],
  ['應找零錢', 'Change Due', 'お釣り', '거스름돈'],
  ['應收總計', 'Total Due', '合計金額', '총 결제 금액'],
  ['現場立即製作', 'Make Immediately', '即時調理', '즉시 조리'],

  // ---- Merchant KDS Orders ----
  ['即時廚房爐上備料與規格拆解看板 (All-Day Batch View)', 'Live Kitchen Batch Prep & Spec Breakdown', 'リアルタイム厨房調理集計ボード', '실시간 주방 조리 합계 및 옵션 분류'],
  ['同時顯示主餐總數與飯量/辣度/內外帶拆解，方便師傅批次下鍋盛飯', 'Aggregates total counts with portion/spice/takeout breakdown for fast batch cooking', '主菜数とご飯量・辛さ・店内/持帰内訳を一括表示しバッチ調理を支援', '메인 수량과 밥 양/맵기/포장 내역을 한눈에 집계하여 빠른 조리 지원'],
  ['櫃檯快速核銷取餐：', 'Quick Counter Pickup Verify: ', '店頭スピード検収：', '카운터 빠른 픽업 확인: '],
  ['支援鏡頭掃描顧客 QR 憑證，或輸入 6 碼防偽核銷碼（未收款將自動彈出收銀視窗）', 'Scan customer QR or enter 6-char code (unpaid orders auto-open payment modal)', '顧客QRスキャンまたは6桁認証コード入力（未会計は自動でレジ画面を表示）', '고객 QR 스캔 또는 6자리 코드 입력 (미결제 시 자동으로 수금 창 표시)'],
  ['開啟鏡頭掃碼', 'Scan QR Camera', 'カメラQRスキャン', '카메라 QR 스캔'],
  ['輸入6碼防偽碼或取餐號', 'Enter 6-char code or Pickup #', '6桁認証コードまたは受取番号', '6자리 코드 또는 픽업번호 입력'],
  ['核銷取餐', 'Verify & Complete', '検収完了', '픽업 확인'],
  ['新單語音播報：開', 'New Order Voice: ON', '新規注文音声：ON', '신규 주문 음성: 켜짐'],
  ['新單語音播報：關', 'New Order Voice: OFF', '新規注文音声：OFF', '신규 주문 음성: 꺼짐'],
  ['搜尋電話、核銷碼或單號...', 'Search phone, verify code, or order #...', '電話番号・認証コード・注文番号で検索...', '전화번호, 인증코드, 주문번호 검색...'],
  ['預訂待發送', 'Scheduled', '予約待機', '예약 대기'],
  ['待收款確認', 'Unpaid', '未会計', '미결제'],
  ['已通知待取餐', 'Ready for Pickup', '呼出済・受取待', '호출됨・픽업 대기'],
  ['已完成/已退單', 'Completed / Void', '完了・取消', '완료 / 취소'],
  ['廚房分站過濾：', 'Kitchen Station: ', 'キッチン担当：', '주방 파트 필터: '],
  ['全部站點', 'All Stations', '全ステーション', '전체 파트'],
  ['主食飯麵 (MAIN)', 'Mains (MAIN)', '主食 (MAIN)', '메인 (MAIN)'],
  ['炸物小菜 (SIDE)', 'Sides (SIDE)', 'サイド (SIDE)', '사이드 (SIDE)'],
  ['湯品飲品 (DRINK)', 'Drinks (DRINK)', 'ドリンク (DRINK)', '음료 (DRINK)'],
  ['主食飯麵', 'Mains', '主食', '메인'],
  ['炸物小菜', 'Sides', 'サイド', '사이드'],
  ['湯品飲品', 'Drinks', 'ドリンク', '음료'],
  ['自動偵測 (AUTO)', 'Auto Detect (AUTO)', '自動判定 (AUTO)', '자동 감지 (AUTO)'],
  ['排序：', 'Sort: ', '並び順：', '정렬: '],
  ['最緊急優先 (FIFO)', 'Most Urgent (FIFO)', '緊急度順 (FIFO)', '긴급 우선 (FIFO)'],
  ['最新下單優先', 'Newest First', '新着順', '최신 주문순'],
  ['線上單', 'Online', 'オンライン', '온라인'],
  ['點擊單品逐項劃單出餐', 'Tap items to check off as prepared', '品目をタップして調理済チェック', '메뉴를 탭하여 조리 완료 체크'],
  ['小票/工單', 'Receipt / Ticket', 'レシート・伝票', '영수증/주방표'],
  ['#12 改單或單品作廢', 'Modify order or void single item', '注文変更・単品取消', '주문 수정 또는 단품 취소'],
  ['#37 傳送即時留言至顧客取餐單', 'Send live message to customer ticket', '顧客チケットへメッセージ送信', '고객 티켓에 실시간 메시지 전송'],
  ['收款並結單', 'Collect & Complete', '会計して完了', '수금 및 완료'],
  ['櫃檯訂單收款與防呆結帳', 'Counter Order Payment & Change', '店頭注文会計・お釣り計算', '카운터 주문 수금 및 결제'],
  ['訂單收款與觸控找零', 'Order Payment & Change Calculator', '注文会計・お釣り計算', '주문 결제 및 거스름돈 계산'],
  ['應收金額', 'Amount Due', '請求金額', '결제 금액'],
  ['實收現金', 'Cash Tendered', 'お預かり現金', '받은 현금'],

  // ---- Merchant Analytics ----
  ['商業會計損益與真實訂單分析', 'Accounting P&L & Real Order Analytics', '会計損益・リアルタイム売上分析', '회계 손익 및 실시간 주문 분석'],
  ['嚴格區分「今日逐時」、「過去 7 日趨勢」與「應收/實收帳款」，絕不混入未來預訂單造成帳務失真。', 'Strictly separates Today Hourly, 7-Day Trend, and Paid vs Receivable without mixing future pre-orders.', '「本日時間帯別」「過去7日推移」「実収・未収」を厳格に分離し、未来予約による売上誤差を防止します。', '오늘 시간별, 최근 7일 추이, 실수금/미수금을 엄격히 구분하여 향후 예약으로 인한 왜곡을 방지합니다.'],
  ['過去7日趨勢', 'Past 7 Days', '過去7日推移', '최근 7일 추이'],
  ['匯出 CSV', 'Export CSV', 'CSV出力', 'CSV 내보내기'],
  ['實收淨營業額 (Net Paid)', 'Net Paid Revenue', '実収純売上 (Net Paid)', '실수금 순매출 (Net Paid)'],
  ['毛銷售額 vs 折扣讓利成本', 'Gross Sales vs Discount Cost', '総売上 vs 割引コスト', '총매출 vs 할인 비용'],
  ['未收應收帳款 & 未來預訂', 'Receivables & Future Pre-orders', '未収売掛金・未来予約', '미수금 및 향후 예약'],
  ['目前即時出餐等候 / 產能負載', 'Live Prep Wait / Capacity Load', '現在の待ち時間・稼働率', '현재 대기 시간 / 생산 부하'],
  ['今日各時段真實實收營收', "Today's Hourly Paid Revenue", '本日の時間帯別実収売上', '오늘 시간대별 실수금 매출'],
  ['點擊柱狀圖篩選明細', 'Click bar to filter orders', '棒グラフをクリックして絞り込み', '막대 클릭 시 내역 필터'],
  ['結構化單品營收佔比 (正規化 baseName)', 'Item Revenue Share Breakdown', '商品別売上構成比', '메뉴별 매출 점유율'],
  ['各時段 15 分鐘尖峰密度與候餐時間曲線', '15-Min Peak Load & Wait Curve', '時間帯別15分ピーク密度・待ち時間曲線', '시간대별 15분 피크 밀도 및 대기 곡선'],
  ['紅虛線：15分鐘警戒', 'Red dashed: 15m alert', '赤破線：15分警戒ライン', '빨간 점선: 15분 경고'],
  ['商業財務與廚房排程診斷', 'Finance & Kitchen Schedule Insights', '財務・キッチン稼働診断', '재무 및 주방 스케줄 진단'],
  ['本區間人氣王備料建議：', 'Top Seller Prep Insight:', '期間内トップセラー仕込み提案：', '기간 인기 1위 준비 제안:'],
  ['銷量第一名為「', 'Best seller is "', '売上1位は「', '판매 1위 메뉴는 "'],
  ['」（售出 ', '" (sold ', '」（販売数 ', '" (판매 '],
  ['未來預訂排程與配額隔離保護：', 'Future Pre-Order & Quota Isolation:', '未来予約スケジュール・枠分離保護：', '향후 예약 스케줄 및 정원 격리 보호:'],
  ['系統共有 ', 'There are ', '現在 ', '현재 '],
  ['，已全數納入 15 分鐘時段配額控管並置於「已接單待排程」狀態，不會提前擠佔今日廚房佇列或污染今日營收。', ', protected by 15m slot quotas in Scheduled state so they never crowd today\'s kitchen or revenue.', ' あり、15分枠で管理され本日のキッチンや売上には混入しません。', '이 15분 정원으로 격리되어 오늘 주방이나 매출에 혼입되지 않습니다.'],
  ['區間真實訂單明細', 'Period Order Details', '期間内注文明細', '기간 주문 상세 내역'],
  ['本區間共 ', 'Total ', '期間合計 ', '기간 총 '],
  [' 筆訂單', ' orders', ' 件の注文', '건의 주문'],

  // ---- Shift Z-Report & Receipt Print ----
  ['80mm 熱感應出單機格式', '80mm Thermal Receipt Format', '80mm サーマルレシート形式', '80mm 감열 영수증 형식'],
  ['櫃檯錢箱交班日結單 (全日總結)', 'Counter Cash Drawer Z-Report (Full Day)', 'レジ精算書 (終日集計)', '카운터 교대 마감 정산서 (종일)'],
  ['櫃檯錢箱交班日結單 (預覽)', 'Cash Drawer Z-Report (Preview)', 'レジ精算書 (プレビュー)', '교대 마감 정산서 (미리보기)'],
  ['多班別錢箱清點・中途零用金收支與關班鎖定', 'Multi-Shift Drawer Count, Petty Cash & Shift Lock', 'マルチシフト精算・小口現金・締めロック', '다중 교대 시재 점검・소액 현금 및 마감 잠금'],
  ['開店找零零用金 ($)', 'Opening Float ($)', '開店釣銭準備金 ($)', '개시 시재금 ($)'],
  ['開店找零準備金 (零用金)', 'Opening Float (Petty Cash)', '開店釣銭準備金', '개시 시재 준비금'],
  ['櫃檯實際清點現金 ($)', 'Actual Cash Counted ($)', '実査現金合計 ($)', '실제 시재 현금 ($)'],
  ['櫃檯實際清點現金', 'Actual Cash Counted', '実査現金合計', '실제 시재 현금'],
  ['交班收銀員姓名', 'Cashier Name', '担当レジ氏名', '교대 캐셔 이름'],
  ['如：王店長 / 早班', 'e.g. Alex / Morning Shift', '例：山田店長 / 早番', '예: 김점장 / 오전 근무'],
  ['中途零用金收支登記（如：買冰塊、買免洗袋、採買食材或臨時補零錢，自動計入錢箱應有現金）', 'Mid-Shift Petty Cash Log (e.g. ice, bags, supplies or float top-up; auto-adjusted in expected cash)', '途中入出金記録（氷・袋・食材購入や釣銭補充など、理論現金に自動反映）', '근무 중 소액 현금 입출금 (얼음, 봉투, 재료 구매 등 예상 현금 자동 반영)'],
  ['事由 (如：買冰塊、買塑膠袋)', 'Reason (e.g. ice, plastic bags)', '用途（例：氷、レジ袋購入）', '사유 (예: 얼음, 비닐봉투 구매)'],
  ['錢箱支出 (-$)', 'Cash Out (-$)', '出金 (-$)', '현금 지출 (-$)'],
  ['錢箱補入 (+$)', 'Cash In (+$)', '入金 (+$)', '현금 입금 (+$)'],
  ['金額 ($)', 'Amount ($)', '金額 ($)', '금액 ($)'],
  ['＋ 登記', '+ Record', '＋ 記録', '＋ 등록'],
  ['今日尚無中途零用金支出或補入紀錄', 'No mid-shift petty cash entries today', '本日の途中入出金記録はありません', '오늘 소액 현금 입출금 기록이 없습니다'],
  ['確認完成本班日結並鎖定當日帳務 (防篡改)', 'Confirm & Lock Shift Z-Report (Tamper-Proof)', 'シフト精算を確定してロックする', '교대 정산 확정 및 당일 장부 잠금'],
  ['營業收款日：', 'Business Date: ', '営業日：', '영업 정산일: '],
  ['出表時間：', 'Generated: ', '作成時刻：', '발행 시각: '],
  ['當日收款單數：', 'Paid Orders Today: ', '当日会計件数：', '당일 결제 건수: '],
  ['【一、當日收款損益與代收費用拆解】', '[1. Daily Paid Revenue & Fee Breakdown]', '【1. 当日売上・手数料内訳】', '[1. 당일 결제 손익 및 수수료 내역]'],
  ['餐點商品毛銷售額', 'Gross Item Sales', '商品総売上', '메뉴 총매출'],
  ['一次性環保餐具費', 'Disposable Cutlery Fee', 'カトラリー料金', '일회용 수저 요금'],
  ['離峰分流折扣讓利', 'Off-Peak Promo Discounts', 'オフピーク割引額', '할인 프로모션 비용'],
  ['櫃檯手動折讓/招待', 'Counter Discounts / Comps', '店頭割引・サービス', '카운터 수동 할인/무료'],
  ['當日實收淨營業額', 'Daily Net Paid Revenue', '当日実収純売上', '당일 실수금 순매출'],
  ['【二、錢箱現金收付與盤點核對】', '[2. Cash Drawer Reconciliation]', '【2. 現金ドロアー精査・照合】', '[2. 현금 시재 수불 및 점검]'],
  ['現金交易顧客實收總額', 'Total Cash Tendered', '現金お預かり合計', '현금 거래 받은 총액'],
  ['現金交易找零總額', 'Total Change Given', '現金お釣り合計', '현금 거래 거스름돈 총액'],
  ['現金已收後退單退款', 'Cash Refunds (Post-Pay Void)', '現金返金額', '현금 결제 후 환불'],
  ['現金營業淨入帳', 'Net Cash Sales', '現金純売上', '현금 영업 순입금'],
  ['錢箱應有現金總額 (含零用金收支)', 'Expected Drawer Cash (incl. Petty Cash)', '理論ドロアー現金（入出金込）', '예상 시재 총액 (소액현금 포함)'],
  ['盤點差額 (短溢)', 'Drawer Variance (Over/Short)', '過不足差額', '시재 차액 (과부족)'],
  ['【三、行動支付與無現金清點】', '[3. Digital & Cashless Payments]', '【3. キャッシュレス決済集計】', '[3. 모바일 및 비현금 결제]'],
  ['LINE Pay 當日入帳', 'LINE Pay Settled Today', 'LINE Pay 当日入金', 'LINE Pay 당일 입금'],
  ['非現金支付小計', 'Cashless Subtotal', 'キャッシュレス小計', '비현금 결제 소계'],
  ['【四、退款、作廢與跨日預收履約對帳】', '[4. Refunds, Voids & Cross-Day Reconciliation]', '【4. 返金・取消・日跨ぎ予約照合】', '[4. 환불・취소 및 타일 예약 대조]'],
  ['今日待收款訂單', 'Unpaid Orders Today', '本日未会計注文', '오늘 미결제 주문'],
  ['已付款後退單退款', 'Refunded Paid Orders', '支払済キャンセル返金', '결제 후 취소 환불'],
  ['未收款取消作廢', 'Unpaid Voided Orders', '未会計キャンセル', '미결제 취소 무효'],
  ['跨日預收今日取餐', 'Prior-Day Prepaid Pickups Today', '前日以前支払・本日受取', '전일 선결제 오늘 픽업'],
  ['不重複入錢箱', 'Not re-counted in drawer', 'ドロアー重複計上なし', '시재 중복 미포함'],
  ['值班收銀員簽名：', 'Cashier Signature: ', 'レジ担当署名：', '근무 캐셔 서명: '],
  ['店長覆核簽名：', 'Manager Sign-off: ', '店長承認署名：', '점장 확인 서명: '],
  ['立即列印 80mm 單據', 'Print 80mm Receipt Now', '80mm レシートを印刷', '80mm 영수증 즉시 인쇄'],
  ['顧客收據與追蹤 QR 憑證聯 (80mm)', 'Customer Receipt & Tracking QR (80mm)', '顧客レシート・追跡QR伝票 (80mm)', '고객 영수증 및 추적 QR (80mm)'],
  ['顧客收據聯', 'Customer Receipt', '顧客レシート', '고객 영수증'],
  ['廚房大字工單', 'Kitchen Work Ticket', 'キッチン大文字伝票', '주방 대형 조리표'],
  ['餐盒貼紙聯', 'Box Sticker Labels', '弁当ラベルシール', '포장 스티커 라벨'],
  ['80mm 顧客收據聯', '80mm Customer Receipt', '80mm 顧客レシート', '80mm 고객 영수증'],
  ['餐具：自備環保餐具 ($0)', 'Cutlery: Eco / No Cutlery ($0)', 'カトラリー：不要 ($0)', '수저: 미필요 ($0)'],
  ['聯絡電話：', 'Phone: ', '電話番号：', '연락처: '],
  ['取餐：', 'Pickup: ', '受取：', '픽업: '],
  ['實收總計', 'Total Paid', '合計金額', '총 결제액'],
  ['手機掃碼即時看叫號進度 & 取餐通知', 'Scan QR for Live Status & Pickup Alerts', 'スマホでスキャンして進行状況・呼出通知を確認', 'QR 스캔으로 실시간 진행 및 픽업 알림 확인'],
  ['免站櫃檯久候！相機掃描上方 QR 即可在手機追蹤製作進度與綁定 LINE 響鈴通知', 'Skip waiting at the counter! Scan QR above to track prep status & get alerts on your phone.', '店頭で待つ必要なし！上のQRをスキャンしてスマホで調理状況や通知を確認できます。', '카운터 앞에서 기다리지 마세요! 위 QR을 스캔해 휴대폰으로 조리 현황과 알림을 받으세요.'],
  ['列印時間：', 'Printed: ', '印刷時刻：', '인쇄 시각: '],
  ['謝謝光臨，請憑號碼牌與防偽碼至櫃檯取餐！', 'Thank you! Please show your number & code at counter.', 'ありがとうございます！番号と認証コードで店頭にてお受け取りください。', '감사합니다! 번호와 인증코드를 지참해 카운터에서 픽업하세요.'],

  // ---- Merchant Settings (All 4 Sub-tabs + Menu Edit Modal) ----
  ['菜單管理與智慧照片辨識', 'Menu & AI Photo Scanner', 'メニュー管理・AI読取', '메뉴 관리 및 AI 사진 인식'],
  ['營業狀態・餐具收費與離峰優惠', 'Status, Cutlery & Promos', '営業状態・カトラリー・割引', '영업상태・수저・할인'],
  ['餐廳與校區管理', 'Store Profile & Hours', '店舗情報・営業時間', '매장 정보 및 영업시간'],
  ['推播設定・安全鎖與稽核紀錄', 'Notifications, Security & Logs', '通知・セキュリティ・機器・監査', '알림・보안・장비・감사로그'],
  ['智慧視覺菜單辨識（支援拍照上傳與穩定品項 ID 匯入）', 'AI Visual Menu Scanner (Photo Upload & Stable ID Import)', 'AIビジュアルメニュー読取（写真・安定IDインポート）', 'AI 비주얼 메뉴 인식 (사진 업로드 및 안정 ID 가져오기)'],
  ['上傳紙本菜單照片或貼上文字，系統將自動進行結構化解析並綁定確定性品項 ID，絕不破壞進行中訂單關聯！', 'Upload a menu photo or paste text to auto-parse dishes with stable IDs without breaking active orders.', '紙メニュー写真やテキストから自動解析し、進行中注文に影響しない安定IDで登録します。', '메뉴 사진 업로드 또는 텍스트 붙여넣기로 진행 중 주문에 영향 없이 자동 등록합니다.'],
  ['拍照 / 上傳菜單圖片', 'Take Photo / Upload Menu', 'メニュー写真を撮影・選択', '메뉴 사진 촬영 / 업로드'],
  ['或在此直接貼上菜單文字（例如：招牌牛肉麵 120 (加麵+15/小辣)、紅油抄手 65、燙青菜 40）...', 'Or paste menu text here (e.g. Beef Noodle 120, Dumplings 70)...', 'またはメニュー文字を貼り付け（例：牛肉麺 120、餃子 70）...', '또는 여기에 메뉴 텍스트 붙여넣기 (예: 우육면 120, 만두 70)...'],
  ['執行結構化解析與預覽', 'Parse & Preview Menu', '構造解析・プレビュー実行', '구조화 분석 및 미리보기'],
  ['載入範例新菜單測試', 'Load Sample Menu', 'サンプル読込', '샘플 메뉴 불러오기'],
  ['手動新增單一品項至「', 'Add Single Menu Item to "', '単品メニューを追加：「', '단일 메뉴 추가: "'],
  ['」（自動產生穩定品項 ID・支援每日限量）', '" (Auto Stable ID • Supports Daily Limits)', '」（安定ID自動生成・日次数量限定対応）', '" (안정 ID 자동 생성・일일 한정 지원)'],
  ['如：主廚推薦', "e.g. Chef's Pick", '例：おすすめ', '예: 셰프 추천'],
  ['如：香煎雞腿便當', 'e.g. Crispy Chicken Bento', '例：チキン弁当', '예: 치킨 도시락'],
  ['如：招牌必點', 'e.g. Popular', '例：看板メニュー', '예: 인기 메뉴'],
  ['如：店長推薦', "e.g. Manager's Pick", '例：店長おすすめ', '예: 점장 추천'],
  ['價格 *', 'Price *', '価格 *', '가격 *'],
  ['每日限量 (0=不限)', 'Daily Limit (0=Unlimited)', '1日限定数 (0=無制限)', '일일 한정 (0=무제한)'],
  ['每日限量', 'Daily Limit', '1日限定数', '일일 한정'],
  ['0=不限', '0=Unlimited', '0=無制限', '0=무제한'],
  ['推薦標籤', 'Tag Badge', 'おすすめタグ', '추천 태그'],
  ['客製選項 (逗號分隔)', 'Options (comma-separated)', 'オプション（カンマ区切り）', '커스텀 옵션 (쉼표 구분)'],
  ['正常, 飯少', 'Regular, Less rice', '普通, ご飯少なめ', '보통, 밥 적게'],
  ['＋ 新增', '+ Add', '＋ 追加', '＋ 추가'],
  ['批次加料售罄開關（點擊一次即同步全店所有含該加料的主餐）', 'Bulk Modifier Sold-Out Toggle (syncs across all dishes using that add-on)', 'トッピング一括売切れ切替（全メニューへ即時反映）', '토핑 일괄 품절 전환 (해당 토핑 포함 전체 메뉴 동기화)'],
  ['營業狀態・基礎出餐時間・預訂備餐前置・餐具與離峰優惠設定', 'Store Status, Prep Time, Auto-Fire Lead, Cutlery & Promos', '営業状態・調理時間・予約自動開始・カトラリー・割引設定', '영업상태・조리시간・예약 투입・수저 및 할인 설정'],
  ['可在此調整每 15 分鐘餐點份數產能上限、預訂單自動推入廚房前置時間與離峰折抵/招待優惠。', 'Configure 15-min portion capacity, pre-order auto-fire lead time, and store promotions.', '15分上限食数、予約自動調理開始時間、各種割引キャンペーンを設定できます。', '15분당 최대 수량, 예약 자동 조리 투입 시간 및 매장 할인 혜택을 설정합니다.'],
  ['正常營業中 (營業時間開放立即製作，打烊後自動開放預訂)', 'Open (Immediate during hours; auto Pre-order when closed)', '営業中（営業時間内は即時・閉店後は自動予約受付）', '정상 영업 중 (영업시간 즉시 조리, 마감 후 자동 예약)'],
  ['「已打烊」會依營業時間自動切換並開放預訂；「暫停營業」則會完全關閉點餐與預訂。', '"Closed" follows store hours & allows pre-orders; "Paused" stops ALL ordering & pre-orders.', '「営業終了」は営業時間に基づき予約受付可、「営業休止」は全注文・予約を停止します。', '"영업 종료"는 영업시간에 따라 예약 가능, "영업 중지"는 모든 주문 및 예약을 중단합니다.'],
  ['行銷優惠模式（三-2 彈性設定）', 'Promotion Mode (Flexible)', 'プロモーション設定', '프로모션 모드 (유연 설정)'],
  ['關閉優惠', 'No Promotion', '割引なし', '할인 끄기'],
  ['滿額贈送指定餐點 / 飲品', 'Free Gift Item on Min Spend', '条件達成で指定品を無料進呈', '최소 금액 달성 시 무료 증정'],
  ['滿額現金現折', 'Instant Cash Discount on Min Spend', '条件達成で現金割引', '최소 금액 달성 시 현금 할인'],
  ['第二件折價 (每 2 件折抵)', '2nd Item Discount (Every 2 items)', '2品目割引（2品ごと）', '2번째 메뉴 할인 (2개당 할인)'],
  ['優惠適用時段', 'Promo Active Hours', '割引適用時間帯', '할인 적용 시간대'],
  ['僅離峰順暢時段適用 (分流專用)', 'Off-Peak / Low-Traffic Only', 'オフピーク時間帯のみ適用', '비혼잡 시간대 전용'],
  ['全天候營業時段皆適用', 'All Open Hours', '全営業時間で適用', '전 영업시간 적용'],
  ['優惠最低消費門檻 (NT$)', 'Promo Min Spend (NT$)', '割引最低利用額 (NT$)', '할인 최소 주문 금액 (NT$)'],
  ['優惠顯示文案', 'Promo Display Banner Text', '割引表示テキスト', '할인 안내 문구'],
  ['例：滿百贈招牌紅茶', 'e.g. Free Iced Tea over $100', '例：$100以上で紅茶無料', '예: $100 이상 아이스티 증정'],
  ['現金折抵 / 第二件折抵金額 (NT$)', 'Discount Amount (NT$)', '割引金額 (NT$)', '할인 금액 (NT$)'],
  ['指定贈品品項（滿額贈送專用・售罄自動停贈）', 'Designated Freebie Item (Auto-pauses if sold out)', '無料進呈品目（売切れ時は自動停止）', '지정 증정 메뉴 (품절 시 자동 중단)'],
  ['（不指定特定品項，依文案顯示）', '(No specific item — display banner text only)', '（指定なし・テキストのみ表示）', '(특정 메뉴 미지정 — 문구만 표시)'],
  ['內用掃碼「餐後結帳」模式（三-3）', 'Dine-in QR "Pay After Meal" Mode', '店内QR「食後会計」モード', '매장 식사 QR "식후 결제" 모드'],
  ['關閉（學生須先付或取餐付現）', 'Off (Prepay or cash at pickup)', 'オフ（事前決済または受取時払い）', '끄기 (선결제 또는 픽업 시 현금)'],
  ['開啟內用餐後至櫃檯結帳', 'Enabled (Dine-in pay at counter after meal)', 'オン（食後カウンター会計を許可）', '켜기 (식사 후 카운터 결제 허용)'],
  ['本店專屬優惠券 / 折扣碼管理（學生於購物車輸入立即核實折抵）', 'Store Coupon & Promo Code Manager (Verified at Checkout)', '店舗クーポン・割引コード管理（会計時自動適用）', '매장 전용 쿠폰 / 할인 코드 관리 (장바구니 즉시 적용)'],
  ['目前尚未建立優惠券（新增後請點下方「儲存設定」）', 'No coupons created yet (Add & click Save below)', 'クーポン未登録（追加後に下の保存を押してください）', '등록된 쿠폰이 없습니다 (추가 후 아래 저장 클릭)'],
  ['儲存營業狀態、行銷優惠與優惠券設定', 'Save Status, Promos & Coupons', '営業状態・割引・クーポン設定を保存', '영업상태・할인・쿠폰 설정 저장'],
  ['折扣碼 *', 'Code *', 'コード *', '할인코드 *'],
  ['如 SCU15', 'e.g. SCU15', '例 SCU15', '예: SCU15'],
  ['類型', 'Type', '種類', '유형'],
  ['折現金 ($)', 'Fixed ($)', '定額割引 ($)', '금액 할인 ($)'],
  ['打折 (% off)', 'Percent (% off)', '割合割引 (% off)', '퍼센트 (% off)'],
  ['面額/折數', 'Value', '割引額/率', '할인액/율'],
  ['低消 ($)', 'Min ($)', '最低額 ($)', '최소금액 ($)'],

  // ---- Settings: storeProfile & line ----
  ['編輯餐廳基本資料・代表圖示・營業時間與公休日', 'Edit Store Profile, Icon, Hours & Closed Days', '店舗基本情報・アイコン・営業時間・定休日設定', '매장 기본정보・아이콘・영업시간 및 휴무일 편집'],
  ['支援動態修改店名、所屬校區、營業時間、午休時段與每週公休日，免改程式碼即可即時更新全站預訂時段！', 'Dynamically update store name, campus, hours, break time, and weekly closed days live!', '店名・キャンパス・営業時間・休憩・定休日を即時更新できます！', '매장명, 캠퍼스, 영업시간, 휴식시간, 정기 휴무일을 실시간으로 변경할 수 있습니다!'],
  ['刪除此餐廳櫃位', 'Delete Store', 'この店舗を削除', '이 매장 삭제'],
  ['所屬校區 (可自由輸入新校區)', 'Campus (custom allowed)', '所属キャンパス', '소속 캠퍼스'],
  ['如：雙溪校區、城中校區', 'e.g. Waishuangxi, Downtown', '例：双渓、城中', '예: 솽시, 청중'],
  ['餐廳名稱 *', 'Store Name *', '店舗名 *', '매장명 *'],
  ['如：趙班長海苔飯捲', "e.g. Capt. Zhao's Kimbap", '例：趙班長キンパ', '예: 조반장 김밥'],
  ['餐點類型標語', 'Cuisine Category', '料理ジャンル', '음식 카테고리'],
  ['如：人氣韓式・飯捲', 'e.g. Korean Kimbap', '例：韓国キンパ', '예: 한식・김밥'],
  ['餐廳代表圖示 (Emoji 或圖片網址)', 'Store Icon (Emoji or Image URL)', '店舗アイコン（絵文字または画像URL）', '매장 아이콘 (이모지 또는 이미지 URL)'],
  ['如：、或 https://...', 'e.g. , or https://...', '例：・または https://...', '예: , 또는 https://...'],
  ['每日開始營業時間', 'Daily Opening Time', '開店時刻', '매일 영업 시작 시각'],
  ['每日結束營業時間', 'Daily Closing Time', '閉店時刻', '매일 영업 종료 시각'],
  ['午休開始時間 (選填，無午休留空)', 'Break Start (Optional)', '休憩開始（任意）', '브레이크 시작 (선택)'],
  ['午休結束時間 (選填)', 'Break End (Optional)', '休憩終了（任意）', '브레이크 종료 (선택)'],
  ['每週固定公休日 (0=日,6=六，逗號分隔)', 'Weekly Closed Days (0=Sun, 6=Sat)', '毎週定休日 (0=日, 6=土)', '매주 정기 휴무일 (0=일, 6=토)'],
  ['如：0,6 代表週六日公休', 'e.g. 0,6 for Sat & Sun off', '例：0,6 で土日定休', '예: 0,6 (토・일 휴무)'],
  ['儲存餐廳資料與營業時段設定', 'Save Store Profile & Hours', '店舗情報・営業時間を保存', '매장 정보 및 영업시간 저장'],
  ['新增學餐合作餐廳櫃位（須設定獨立店務 PIN 碼）', 'Add New Partner Store (Unique Store PIN Required)', '新規店舗を追加（専用PIN必須）', '신규 제휴 매장 추가 (전용 PIN 필수)'],
  ['所屬校區 *', 'Campus *', 'キャンパス *', '캠퍼스 *'],
  ['新餐廳名稱 *', 'New Store Name *', '新規店舗名 *', '신규 매장명 *'],
  ['如：阿宏鐵板燒', 'e.g. Hong Teppanyaki', '例：鉄板焼き食堂', '예: 철판구이 식당'],
  ['分類說明', 'Category', 'カテゴリ', '카테고리'],
  ['現炒鐵板・簡餐', 'Teppanyaki & Sets', '鉄板焼き・定食', '철판구이・정식'],
  ['圖示', 'Icon', 'アイコン', '아이콘'],
  ['專屬管理 PIN (4~8碼) *', 'Store Manager PIN (4-8 digits) *', '店舗専用PIN (4〜8桁) *', '매장 전용 PIN (4~8자리) *'],
  ['請設定4~8位數字', '4-8 digits', '4〜8桁の数字', '4~8자리 숫자 입력'],
  ['＋ 建立新餐廳', '+ Create Store', '＋ 店舗作成', '＋ 매장 생성'],
  ['官方帳號 + 電子信箱雙軌推播設定', 'LINE OA + Email Dual Push Settings', 'LINE公式 + メール通知設定', 'LINE 공식 + 이메일 알림 설정'],
  ['各店獨立計算每月免費推播額度', 'Separate monthly push quota per store', '店舗ごとに月間無料配信枠を管理', '매장별 월간 무료 알림 할당량 관리'],
  ['使用平台預設官方帳號 (2012260287)', 'Use Platform Default LINE OA (2012260287)', 'プラットフォーム標準LINEを使用', '플랫폼 기본 LINE 계정 사용'],
  ['免設定即可推播，並自動啟用電子信箱備援通知', 'Zero setup needed + automatic email backup alerts', '設定不要で配信可能・メール予備通知も自動有効', '설정 없이 알림 발송 + 이메일 백업 자동 활성화'],
  ['各店獨立 LINE Pay 商家金流串接設定', 'Store-Specific LINE Pay Payment Gateway', '店舗別 LINE Pay 決済設定', '매장별 LINE Pay 결제 연동 설정'],
  ['款項直接入', 'Funds settle directly to ', '売上は直接 ', '결제 대금은 직접 '],
  ['商店帳戶', ' merchant account', ' 店舗口座へ入金', ' 매장 계좌로 입금'],
  ['預設學餐專屬沙盒收銀台', 'Default Sandbox Checkout', '標準サンドボックス決済', '기본 샌드박스 결제'],
  ['已於雲端加密託管 (輸入可更新)', 'Encrypted in cloud (enter to update)', 'クラウド暗号化保存済（入力で更新）', '클라우드 암호화 보관 중 (입력 시 갱신)'],
  ['貼上商家金流 Secret Key', 'Paste LINE Pay Secret Key', 'LINE Pay Secret Keyを貼り付け', 'LINE Pay Secret Key 붙여넣기'],
  ['金流環境模式 (Request ➔ Confirm)', 'Gateway Mode (Request ➔ Confirm)', '決済環境モード', '결제 환경 모드'],
  ['Sandbox 測試環境 / 學餐模擬授權', 'Sandbox Testing Mode', 'Sandbox テスト環境', 'Sandbox 테스트 환경'],
  ['Production 正式環境 (真實扣款 API V3)', 'Production Live Mode (Real API V3)', 'Production 本番環境 (API V3)', 'Production 실제 결제 (API V3)'],
  ['儲存本店 LINE Pay 商家金流與官方帳號推播設定', 'Save LINE Pay & Notification Settings', 'LINE Pay・通知設定を保存', 'LINE Pay 및 알림 설정 저장'],
  ['店務 4 碼安全鎖・平板專屬店鋪綁定與閒置自動上鎖設定', 'Store PIN Lock, Tablet Binding & Auto-Lock', '店舗PIN・端末ロック・自動施錠設定', '매장 PIN 보안・태블릿 고정 및 자동 잠금'],
  ['POS 閒置自動上鎖時間', 'POS Idle Auto-Lock Timeout', 'POS自動ロック時間', 'POS 미사용 자동 잠금 시간'],
  ['閒置 5 分鐘自動上鎖 (高安全性)', 'Auto-lock after 5 min (High Security)', '5分間無操作で自動ロック', '5분 미사용 시 자동 잠금 (고보안)'],
  ['閒置 15 分鐘自動上鎖 (推薦標準)', 'Auto-lock after 15 min (Recommended)', '15分間無操作で自動ロック（推奨）', '15분 미사용 시 자동 잠금 (권장)'],
  ['閒置 30 分鐘自動上鎖', 'Auto-lock after 30 min', '30分間無操作で自動ロック', '30분 미사용 시 자동 잠금'],
  ['閒置 60 分鐘自動上鎖', 'Auto-lock after 60 min', '60分間無操作で自動ロック', '60분 미사용 시 자동 잠금'],
  ['此平板專屬店鋪鎖定模式', 'Bind Tablet to This Store', 'この端末を店舗専用機に設定', '이 태블릿 전용 매장 고정 모드'],
  ['驗證本店舊密碼', 'Verify current PIN', '現在のPINを入力', '현재 PIN 확인'],
  ['輸入新 4~8 位數字 (更新後預設 8888 立即失效)', 'New 4-8 digits (disables default 8888)', '新PIN 4〜8桁（更新後8888は無効化）', '새 4~8자리 숫자 (변경 후 8888 무효)'],
  ['驗證並更新店長密碼', 'Update Manager PIN', '店長PINを更新', '점장 PIN 변경'],
  ['立即上鎖', 'Lock Now', '今すぐロック', '즉시 잠금'],
  ['員工分級權限設定（二-1：收銀員獨立 PIN 與具名打卡名單）', 'Staff Role Permissions (Cashier PIN & Named Roster)', 'スタッフ権限設定（レジ担当PIN・名簿）', '직원 등급 권한 설정 (캐셔 PIN 및 명단)'],
  ['以「收銀員 PIN」登入時僅能收銀點餐與廚房出餐；執行退單退款、大額折讓、查看財務損益或解鎖日結時，將自動彈出「店長 PIN 覆核視窗」。', 'Staff PIN allows POS & KDS only; refunds, high discounts, P&L, and Z-report unlocks require Manager PIN override.', 'レジ担当PINは注文・調理のみ可能。返金・大幅割引・損益閲覧・精算ロック解除時は店長PINが必要です。', '캐셔 PIN은 주문/조리만 가능하며 환불, 고액 할인, 손익 조회, 마감 잠금 해제는 점장 PIN 승인이 필요합니다.'],
  ['具名員工清單（逗號分隔，登入時下拉選取）', 'Named Staff Roster (comma-separated)', 'スタッフ名簿（カンマ区切り）', '직원 명단 (쉼표로 구분)'],
  ['儲存員工權限', 'Save Staff Security', 'スタッフ権限を保存', '직원 권한 저장'],
  ['ESC/POS 熱感應出單機靜默直印 & 錢箱分站派單設定（二-2）', 'ESC/POS Thermal Printer Direct Print & Cash Drawer Routing', 'ESC/POS レシート直印・ドロアー連携設定', 'ESC/POS 영수증 직인쇄 및 현금 서랍 설정'],
  ['支援透過瀏覽器 WebUSB 或 WebSerial 直接連線 80mm / 58mm 熱感印表機，結帳完成自動靜默切紙出單、依廚房站點分流派單並彈開 RJ-11 現金錢箱！', 'Connect 80mm/58mm thermal printers via WebUSB or WebSerial for auto-cut silent printing, station routing & RJ-11 drawer kick!', 'WebUSB/WebSerialで80mm・58mmプリンターに直接接続し、自動カット印刷・分站出力・ドロアー開放に対応！', 'WebUSB/WebSerial로 80mm/58mm 프린터를 직접 연결해 자동 컷 인쇄 및 RJ-11 서랍 열기를 지원합니다!'],
  ['測試出單', 'Test Print', 'テスト印字', '테스트 인쇄'],
  ['店務敏感操作稽核紀錄（雲端 AuditLogs 工作表持久化・含具名人員與店長覆核紀錄）', 'Sensitive Action Audit Logs (Persisted in Cloud AuditLogs Sheet)', '店舗監査ログ（クラウドAuditLogsシート永続保存）', '매장 민감 작업 감사 로그 (클라우드 AuditLogs 영구 저장)'],
  ['尚無敏感操作稽核紀錄', 'No audit log entries yet', '監査ログはまだありません', '감사 로그 기록이 없습니다'],
  ['櫃檯收據與開錢箱', 'Counter Receipt & Cash Drawer', 'レジレシート・ドロアー', '카운터 영수증 & 현금서랍'],
  ['廚房主餐工單機', 'Kitchen Main Printer', 'キッチンメイン印刷機', '주방 메인 프린터'],
  ['飲料吧台標籤機', 'Drink Bar Printer', 'ドリンクバー印刷機', '음료 바 프린터'],
  ['瀏覽器列印', 'Browser Print', 'ブラウザ印刷', '브라우저 인쇄'],
  ['已連線', 'Connected', '接続済', '연결됨'],
  ['未連線', 'Not Connected', '未接続', '미연결'],

  // ---- Menu Edit Modal ----
  ['餐點規格與選項設定', 'Dish Options & Settings', 'メニュー規格・オプション設定', '메뉴 규격 및 옵션 설정'],
  ['編輯餐點與客製化選項', 'Edit Dish & Custom Modifiers', 'メニュー・オプション編集', '메뉴 및 커스텀 옵션 편집'],
  ['人氣/推薦標籤 (選填)', 'Badge Tag (Optional)', 'おすすめタグ（任意）', '추천 태그 (선택)'],
  ['廚房出餐站點（二-3）', 'Kitchen Station', 'キッチン担当ステーション', '주방 조리 파트'],
  ['POS 排序權重', 'POS Sort Order', 'POS表示順', 'POS 정렬 순서'],
  ['越小越前面', 'Lower = First', '小さいほど先頭', '낮을수록 앞배치'],
  ['POS 色塊標記（二-4）', 'POS Tile Color Tag', 'POSカラータグ', 'POS 색상 태그'],
  ['英文 / 國際菜名（選填，供外籍生切換英文/日韓介面顯示）', 'English / International Name (Optional, shown in EN/JA/KO UI)', '英語・国際メニュー名（任意・外国語表示用）', '영문 / 국제 메뉴명 (선택, 외국어 UI 표시용)'],
  ['如：Spicy Kimchi Pork Kimbap', 'e.g. Spicy Kimchi Pork Kimbap', '例：Spicy Kimchi Pork Kimbap', '예: Spicy Kimchi Pork Kimbap'],
  ['餐點實拍照片（支援直接上傳壓縮或貼上圖片網址）', 'Dish Photo (Upload Auto-Compressed or Paste URL)', '料理写真（アップロード自動圧縮またはURL）', '메뉴 사진 (업로드 자동 압축 또는 URL)'],
  ['貼上 https:// 圖片網址或點擊下方上傳', 'Paste https:// image URL or upload below', 'https:// 画像URLを貼り付けまたは下から選択', 'https:// 이미지 URL 붙여넣기 또는 아래 업로드'],
  ['上傳照片 (自動壓縮)', 'Upload Photo (Auto-Compress)', '写真をアップロード', '사진 업로드 (자동 압축)'],
  ['移除照片', 'Remove Photo', '写真を削除', '사진 삭제'],
  ['客製化選項群組設定', 'Custom Modifier Groups', 'カスタムオプション設定', '커스텀 옵션 그룹 설정'],
  ['選項後加 [售罄] 可單獨停售加料', 'Append [Sold Out] to pause a modifier', '選択肢に[売切れ]で個別停止可', '옵션 뒤 [품절] 입력 시 개별 품절'],
  ['＋ 新增選項群組', '+ Add Option Group', '＋ オプショングループ追加', '＋ 옵션 그룹 추가'],
  ['套用範本：', 'Presets: ', 'テンプレート：', '템플릿 적용: '],
  ['飯類標準', 'Rice Std', 'ご飯標準', '밥 기본'],
  ['麵類標準', 'Noodle Std', '麺標準', '면 기본'],
  ['飲品甜冰', 'Drink Ice/Sugar', 'ドリンク甘さ氷', '음료 당도/얼음'],
  ['鍋貼水餃', 'Dumplings', '餃子セット', '만두 세트'],
  ['套餐飲料(巢狀甜冰)', 'Combo Drink (Nested)', 'セット飲物(階層)', '세트 음료(중첩)'],
  ['多數量加料(×N)', 'Multi-Qty Add-on (×N)', '数量指定トッピング(×N)', '다수량 토핑(×N)'],
  ['群組名稱 (如: 主食份量)', 'Group Name (e.g. Rice Portion)', 'グループ名（例：ご飯の量）', '그룹명 (예: 밥 양)'],
  ['必選單選', 'Required Single', '必須単一選択', '필수 단일선택'],
  ['可多選加料', 'Optional Multi-Select', '複数選択可', '다중선택 가능'],
  ['多數量加購 (×N)', 'Multi-Qty Counter (×N)', '数量指定追加 (×N)', '수량 선택 추가 (×N)'],
  ['逗號分隔，加價寫+數字、單品售罄加[售罄]（例：加起司+15, 加溫泉蛋+15[售罄]）', 'Comma-separated, +price, [Sold Out] (e.g. Cheese+15, Egg+15[Sold Out])', 'カンマ区切り、+価格、[売切れ]（例：チーズ+15, 卵+15）', '쉼표 구분, +금액, [품절] (예: 치즈+15, 계란+15)'],
  ['最少必選數 (0=選填)', 'Min Required (0=Optional)', '最小選択数 (0=任意)', '최소 필수 (0=선택)'],
  ['最多可選數 (0=不限)', 'Max Allowed (0=Unlimited)', '最大選択数 (0=無制限)', '최대 선택 (0=무제한)'],
  ['儲存餐點設定並同步雲端', 'Save Dish & Sync Cloud', 'メニューを保存して同期', '메뉴 저장 및 클라우드 동기화'],

  // ---- 安全鎖定畫面 & 常見短語（放於最後作為兜底） ----
  ['店務營運後台受雲端時效憑證保護中', 'Merchant Backoffice Protected by Cloud Session', '店舗管理画面はクラウド認証で保護されています', '매장 백오피스가 클라우드 보안 세션으로 보호 중입니다'],
  ['未持有該店有效 HMAC Session Token 前，系統禁止渲染收銀、退單與營業報表節點。', 'A valid store HMAC session token is required before accessing POS, refunds, or financial reports.', '有効なHMACセッショントークンがない場合、POS・返金・売上帳票は表示されません。', '유효한 HMAC 세션 토큰이 없으면 POS, 환불 및 매출 리포트에 접근할 수 없습니다.'],
  ['輸入店務授權碼驗證', 'Enter Store PIN to Unlock', '店舗PINコードを入力して解除', '매장 PIN 입력 후 잠금 해제'],
  ['目前無準備中單號', 'No orders preparing', '現在調理中の注文はありません', '현재 준비 중인 주문이 없습니다'],
  ['請稍候，餐點完成將立即顯示並語音叫號', 'Ready numbers will appear and be announced here', '出来上がり次第こちらに表示・音声案内されます', '준비가 완료되면 여기에 표시되며 음성 안내됩니다'],
  ['已與雲端資料庫完成同步', 'Synced with cloud database', 'クラウドと同期しました', '클라우드와 동기화되었습니다'],
  ['已恢復正常營業', 'is now OPEN', '営業を再開しました', '정상 영업을 재개했습니다'],
  ['已設為暫停營業', 'is now PAUSED', '営業休止に設定しました', '영업 중지로 설정되었습니다'],
  ['已加入購物車', 'Added to cart', 'カートに追加しました', '장바구니에 담았습니다'],
  ['查看憑證', 'View Ticket', 'チケット表示', '티켓 보기'],
  ['取餐號碼', 'Pickup #', '受取番号', '픽업 번호'],
  ['防偽核銷碼', 'Verify Code', '認証コード', '인증 코드'],
  ['取餐時間', 'Pickup Time', '受取時間', '픽업 시간'],
  ['付款狀態', 'Payment Status', '支払状況', '결제 상태'],
  ['免洗餐具', 'Cutlery', 'カトラリー', '일회용품'],
  ['優惠折抵', 'Discount', '割引', '할인'],
  ['營業時間', 'Hours', '営業時間', '영업시간'],
  ['桌號', 'Table', 'テーブル', '테이블'],
  ['備註', 'Note', 'メモ', '메모'],
  ['折讓', 'Discount', '割引', '할인'],
  ['小計', 'Subtotal', '小計', '소계'],
  ['總計', 'Total', '合計', '합계'],
  ['名稱', 'Name', '名称', '이름'],
  ['分類', 'Category', 'カテゴリ', '카테고리'],
  ['狀態', 'Status', '状態', '상태'],
  ['時間', 'Time', '時間', '시간'],
  ['日期', 'Date', '日付', '날짜'],
  ['校區', 'Campus', 'キャンパス', '캠퍼스'],
  ['店鋪', 'Store', '店舗', '매장'],
  ['店家', 'Store', '店舗', '매장'],
  ['餐廳', 'Store', '店舗', '매장'],
  ['菜單', 'Menu', 'メニュー', '메뉴'],
  ['餐點', 'Items', 'メニュー', '메뉴'],
  ['預訂', 'Pre-order', '予約', '예약'],
  ['櫃檯', 'Counter', 'カウンター', '카운터'],
  ['廚房', 'Kitchen', 'キッチン', '주방'],
  ['現金', 'Cash', '現金', '현금'],
  ['收據', 'Receipt', 'レシート', '영수증'],
  ['憑證', 'Ticket', 'チケット', '티켓'],
  ['單號', 'Order #', '番号', '번호'],
  ['取餐', 'Pickup', '受取', '픽업'],
  ['免費', 'Free', '無料', '무료'],
  ['分鐘', 'min', '分', '분'],
  ['確定', 'OK', '確定', '확인'],
  ['返回', 'Back', '戻る', '뒤로'],
  ['搜尋', 'Search', '検索', '검색'],
  ['篩選', 'Filter', '絞り込み', '필터'],
  ['立即', 'Now', '今すぐ', '즉시']
];

// 精確整句對應表（v25.0 徹底廢除貪婪子字串切碎，杜絕任何「葱Scallion Pancakes」或「Morning Shift收銀」中英夾雜！）
const UI_PHRASE_EXACT_MAP = (() => {
  const map = new Map();
  UI_PHRASE_TRANSLATIONS.forEach(row => {
    if (!row || !row[0]) return;
    const key = String(row[0]).trim();
    if (!key) return;
    map.set(key, row);
  });
  return map;
})();

function translateServerError(rawMsg) {
  const s = String(rawMsg || '').trim();
  const lang = getCurrentAppLang();
  if (!s || lang === 'zh-TW') return s;
  for (let i = 0; i < SERVER_ERROR_PATTERNS.length; i++) {
    const [re, fn] = SERVER_ERROR_PATTERNS[i];
    const m = s.match(re);
    if (m) return fn(m);
  }
  return translateSystemText(s);
}

function translateSystemText(rawText) {
  if (rawText === null || rawText === undefined) return '';
  const orig = String(rawText);
  const lang = getCurrentAppLang();
  if (!orig || lang === 'zh-TW') return orig;
  if (!/[\u4E00-\u9FFF]/.test(orig)) return orig;

  const trimmed = orig.trim();
  const startIdx = orig.indexOf(trimmed);
  const leadingWs = orig.slice(0, startIdx);
  const trailingWs = orig.slice(startIdx + trimmed.length);
  const langIdx = lang === 'ja' ? 2 : (lang === 'ko' ? 3 : 1);

  // 1. 優先查詢統一 8 語系擴充表、新增語系表與完整精確詞典比對
  const unifiedOrExtra = lookupExtraLocaleText(trimmed, lang);
  if (unifiedOrExtra !== null) {
    return `${leadingWs}${unifiedOrExtra}${trailingWs}`;
  }
  const exactDict = I18N_DICTIONARY[trimmed];
  if (exactDict) {
    const tr = typeof exactDict === 'string' ? exactDict : (exactDict[lang] || exactDict.en || trimmed);
    return `${leadingWs}${tr}${trailingWs}`;
  }
  const exactPhrase = UI_PHRASE_EXACT_MAP.get(trimmed);
  if (exactPhrase) {
    return `${leadingWs}${exactPhrase[langIdx] || exactPhrase[1] || trimmed}${trailingWs}`;
  }

  const emojiPrefixMatch = trimmed.match(/^([^\u4E00-\u9FFFA-Za-z0-9(\[（【]+)\s*(.+)$/);
  if (emojiPrefixMatch) {
    const prefix = emojiPrefixMatch[1].trim();
    const body = emojiPrefixMatch[2].trim();
    const extraBody = lookupExtraLocaleText(body, lang);
    if (extraBody !== null) {
      return `${leadingWs}${prefix} ${extraBody}${trailingWs}`;
    }
    const exactBodyDict = I18N_DICTIONARY[body];
    if (exactBodyDict) {
      const tr = typeof exactBodyDict === 'string' ? exactBodyDict : (exactBodyDict[lang] || exactBodyDict.en || body);
      return `${leadingWs}${prefix} ${tr}${trailingWs}`;
    }
    const exactBodyPhrase = UI_PHRASE_EXACT_MAP.get(body);
    if (exactBodyPhrase) {
      return `${leadingWs}${prefix} ${exactBodyPhrase[langIdx] || exactBodyPhrase[1] || body}${trailingWs}`;
    }
  }

  // 2. 完整結構化動態樣式比對（整句錨定，絕不做局部切碎）
  for (let i = 0; i < UI_DYNAMIC_PATTERNS.length; i++) {
    const [re, fn] = UI_DYNAMIC_PATTERNS[i];
    const m = trimmed.match(re);
    if (m) return `${leadingWs}${fn(m)}${trailingWs}`;
  }
  for (let i = 0; i < SERVER_ERROR_PATTERNS.length; i++) {
    const [re, fn] = SERVER_ERROR_PATTERNS[i];
    const m = trimmed.match(re);
    if (m) return `${leadingWs}${fn(m)}${trailingWs}`;
  }

  // 3. 未命中完整詞條時原樣保留（嚴格保護商家自訂菜名、分類與人名，絕不產生中英夾雜！）
  return orig;
}

function getActiveStoreI18nDict() {
  if (typeof state === 'undefined' || !state || !Array.isArray(state.stores) || state.stores.length === 0) {
    return null;
  }
  const targetId = state.routeMode === 'store'
    ? (state.merchantStoreId || state.selectedStoreId)
    : (state.selectedStoreId || state.merchantStoreId);
  const activeStore = targetId
    ? state.stores.find(st => st && String(st.id) === String(targetId))
    : (state.stores.length === 1 ? state.stores[0] : null);
  if (activeStore && activeStore.i18nDict && typeof activeStore.i18nDict === 'object' && !Array.isArray(activeStore.i18nDict)) {
    return activeStore.i18nDict;
  }
  return null;
}

function lookupSingleTermTranslation(term, lang, storeDict) {
  if (!term) return null;
  // 1. 優先查詢當前店鋪專屬 AI 翻譯詞庫 (store.i18nDict[term][lang])
  if (storeDict && storeDict[term] && typeof storeDict[term] === 'object') {
    const storeHit = storeDict[term];
    const directLangVal = String(storeHit[lang] || '').trim();
    if (directLangVal) return directLangVal;
  }
  // 2. 新增語系 (fr/ms/vi/id) 查詢靜態 EXTRA_UI_LOCALES
  if (EXTRA_UI_LOCALES[lang] && EXTRA_UI_LOCALES[lang][term]) {
    return EXTRA_UI_LOCALES[lang][term];
  }
  // 3. 查詢系統靜態詞庫 I18N_DICTIONARY
  const exact = I18N_DICTIONARY[term];
  if (exact) {
    if (typeof exact === 'string') return exact;
    if (exact[lang]) return exact[lang];
  }
  // 4. 若當前店鋪有該詞條的英文備援，優於空白
  if (storeDict && storeDict[term] && typeof storeDict[term] === 'object' && storeDict[term].en) {
    return String(storeDict[term].en).trim();
  }
  if (exact && typeof exact === 'object' && exact.en) {
    return exact.en;
  }
  // 5. 退回系統短語表 UI_PHRASE_EXACT_MAP
  const exactPhrase = UI_PHRASE_EXACT_MAP.get(term);
  if (exactPhrase) {
    const langIdx = lang === 'ja' ? 2 : (lang === 'ko' ? 3 : 1);
    return exactPhrase[langIdx] || exactPhrase[1] || term;
  }
  return null;
}

function trTerm(rawStr) {
  const s = typeof stripEmoji === 'function' ? stripEmoji(rawStr) : String(rawStr || '').trim();
  const lang = getCurrentAppLang();
  if (!s || lang === 'zh-TW') return s;
  const storeDict = getActiveStoreI18nDict();

  const direct = lookupSingleTermTranslation(s, lang, storeDict);
  if (direct) return direct;

  const qtyMatch = s.match(/^(.+?)\s*([×x]\s*\d+)$/i);
  if (qtyMatch) {
    const baseTranslated = lookupSingleTermTranslation(qtyMatch[1].trim(), lang, storeDict);
    if (baseTranslated) return `${baseTranslated} ${qtyMatch[2].replace(/\s+/g, '')}`;
  }

  // 逗號或頓號分隔的多重詞條（如「加蛋、不沙拉、不玉米」）：優先查 store.i18nDict，未命中再退回靜態詞庫
  if (/[、,]/.test(s)) {
    const parts = s.split(/[、,]/).map(p => p.trim()).filter(Boolean);
    if (parts.length > 1) {
      const translatedParts = parts.map(p => {
        const hit = lookupSingleTermTranslation(p, lang, storeDict);
        if (hit) return hit;
        const qm = p.match(/^(.+?)\s*([×x]\s*\d+)$/i);
        if (qm) {
          const bt = lookupSingleTermTranslation(qm[1].trim(), lang, storeDict);
          if (bt) return `${bt} ${qm[2].replace(/\s+/g, '')}`;
        }
        return null;
      });
      if (translatedParts.every(Boolean)) return translatedParts.join(', ');
    }
  }
  return s;
}

function trDishName(item) {
  if (!item) return '';
  const lang = getCurrentAppLang();
  const baseName = String(item.baseName || item.name || '').trim();
  if (lang !== 'zh-TW') {
    // 1. 優先讀取可擴充多語物件 item.nameI18n[lang]（支援 en/ja/ko/fr/ms/vi/id）
    const i18nMap = item.nameI18n && typeof item.nameI18n === 'object' ? item.nameI18n : null;
    if (i18nMap && i18nMap[lang]) {
      const mapped = String(i18nMap[lang]).trim();
      if (mapped) return mapped;
    }
    // 2. 向下相容舊欄位 nameEn / nameJa / nameKo
    if (lang === 'en') {
      const enVal = String(item.nameEn || item.name_en || '').trim();
      if (enVal) return enVal;
    } else if (lang === 'ja') {
      const jaVal = String(item.nameJa || item.name_ja || '').trim();
      if (jaVal) return jaVal;
    } else if (lang === 'ko') {
      const koVal = String(item.nameKo || item.name_ko || '').trim();
      if (koVal) return koVal;
    }
    // 3. 退回靜態詞典或新增語系查表
    if (EXTRA_UI_LOCALES[lang] && EXTRA_UI_LOCALES[lang][baseName]) {
      return EXTRA_UI_LOCALES[lang][baseName];
    }
    const exact = I18N_DICTIONARY[baseName];
    if (exact) {
      if (typeof exact === 'string') return exact;
      if (exact[lang]) return exact[lang];
    }
    // 4. 最後退回英文譯名
    const fallbackEn = String((i18nMap && i18nMap.en) || item.nameEn || item.name_en || (exact && exact.en) || '').trim();
    if (fallbackEn) return fallbackEn;
  }
  return baseName;
}

// WeakMap 保存原文，確保切換語系 100% 可逆無損，且完全不使用 MutationObserver
const __mfOrigTextNodeMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
const __mfOrigAttrMap = typeof WeakMap !== 'undefined' ? new WeakMap() : null;

function isProtectedFromAutoI18n(el) {
  if (!el || el.nodeType !== 1) return false;
  const tag = (el.tagName || '').toUpperCase();
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'CODE' || tag === 'PRE') {
    return true;
  }
  if (el.id === 'headerLangSelect') return true;
  if (el.getAttribute && (el.getAttribute('data-no-i18n') === '1' || el.getAttribute('data-dish-name') === '1')) {
    return true;
  }
  if (typeof el.closest === 'function' && el.closest('[data-no-i18n="1"], [data-dish-name="1"]')) {
    return true;
  }
  return false;
}

function translateRenderedSubtree(rootEl) {
  if (typeof document === 'undefined') return;
  const root = rootEl || document.body;
  if (!root) return;
  const lang = getCurrentAppLang();

  const walkNodes = (node) => {
    if (!node) return;
    if (node.nodeType === 1) {
      if (isProtectedFromAutoI18n(node)) return;
      if (node.getAttribute) {
        ['placeholder', 'title'].forEach(attrName => {
          const curVal = node.getAttribute(attrName);
          if (!curVal) return;
          let rec = __mfOrigAttrMap ? __mfOrigAttrMap.get(node) : null;
          if (!rec) {
            rec = {};
            if (__mfOrigAttrMap) __mfOrigAttrMap.set(node, rec);
          }
          if (rec[attrName] === undefined) {
            rec[attrName] = curVal;
          }
          const origAttr = rec[attrName];
          const nextAttr = lang === 'zh-TW' ? origAttr : translateSystemText(origAttr);
          if (nextAttr !== curVal) node.setAttribute(attrName, nextAttr);
        });
      }
      const children = node.childNodes || [];
      for (let i = 0; i < children.length; i++) {
        walkNodes(children[i]);
      }
    } else if (node.nodeType === 3) {
      const parent = node.parentNode;
      if (parent && isProtectedFromAutoI18n(parent)) return;
      const cur = node.nodeValue || '';
      if (!cur.trim()) return;
      let orig = __mfOrigTextNodeMap ? __mfOrigTextNodeMap.get(node) : null;
      if (orig === null || orig === undefined) {
        orig = cur;
        if (__mfOrigTextNodeMap) __mfOrigTextNodeMap.set(node, orig);
      }
      const nextVal = lang === 'zh-TW' ? orig : translateSystemText(orig);
      if (nextVal !== cur) node.nodeValue = nextVal;
    }
  };
  walkNodes(root);
}

// 結構化更新頂部導覽與靜態 HTML 標籤
function syncHeaderLanguageControls() {
  if (typeof document === 'undefined') return;
  const lang = getCurrentAppLang();
  try { document.documentElement.lang = lang; } catch (e) {}

  const sel = document.getElementById('headerLangSelect');
  if (sel) {
    if (sel.value !== lang) sel.value = lang;
    const selectedOpt = sel.options && sel.selectedIndex >= 0 ? sel.options[sel.selectedIndex] : null;
    if (selectedOpt) sel.setAttribute('title', selectedOpt.text);
  }
  const legacyBtn = document.getElementById('headerLangToggleBtn');
  if (legacyBtn) {
    const labelMap = { 'zh-TW': '繁中', 'en': 'EN', 'ja': '日本語', 'ko': '한국어', 'fr': 'FR', 'ms': 'BM', 'vi': 'VI', 'id': 'ID' };
    const globeSvg = typeof window.mfIcon === 'function' ? window.mfIcon('globe', 'header-lang-globe') + ' ' : '';
    legacyBtn.innerHTML = globeSvg + (labelMap[lang] || '繁中');
  }

  const staticTextMap = {
    'filter-ALL': t('全部櫃位', 'All', 'すべて', '전체'),
    'filter-FAST': t('免排隊', 'Fast', '待ちなし', '빠른 픽업'),
    'filter-PROMO': t('離峰優惠', 'Deals', '割引', '할인'),
    'btnCampus-雙溪校區': t('雙溪校區', 'Waishuangxi', '双渓', '솽시'),
    'btnCampus-城中校區': t('城中校區', 'Downtown', '城中', '청중'),
    'campusBtn-雙溪校區': t('雙溪校區', 'Waishuangxi', '双渓', '솽시'),
    'campusBtn-城中校區': t('城中校區', 'Downtown', '城中', '청중'),
    'headerLineNotifyBtnText': t('綁定通知', 'Alerts', '通知連携', '알림 연동'),
    'cartSubmitBtn': t('確認送出訂單', 'Place Order', '注文を確定', '주문하기')
  };
  Object.entries(staticTextMap).forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.innerText = txt;
  });

  const iconHtml = (name) => (typeof window.mfIcon === 'function' ? window.mfIcon(name) + ' ' : '');
  const groupBtn = document.getElementById('btnOpenGroupOrder');
  if (groupBtn) groupBtn.innerHTML = iconHtml('users') + t('揪團訂', 'Group Order', 'グループ注文', '함께 주문');
  const lookupBtn = document.getElementById('btnOpenOrderLookup');
  if (lookupBtn) lookupBtn.innerHTML = iconHtml('search') + t('查單', 'Lookup', '照会', '조회');
  const advisorBtn = document.getElementById('btnOpenAiAdvisor');
  if (advisorBtn) {
    const fallbackRoot = (typeof window !== 'undefined' && window.location && /\/(order|store)(\/|$)/i.test(window.location.pathname || '')) ? '../' : './';
    const mimiSrc = typeof window.getMimiAvatarUrl === 'function' ? window.getMimiAvatarUrl() : `${fallbackRoot}mimi-avatar.jpg`;
    advisorBtn.innerHTML = `<img src="${mimiSrc}" alt="小咪" class="mimi-btn-avatar"> ` + t('問問小咪', 'Ask Mimi', 'ミミに聞く', '미미에게 묻기');
  }
  const boardBtn = document.getElementById('headerPickupBoardBtn');
  if (boardBtn) boardBtn.innerHTML = iconHtml('tv') + t('叫號看板', 'Call Board', '呼出ボード', '호출 전광판');

  const lineBtnText = document.getElementById('headerLineBtnText');
  if (lineBtnText && typeof state !== 'undefined' && state && state.lineProfile) {
    const safeLineName = String(state.lineProfile.lineDisplayName || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    lineBtnText.innerHTML = state.lineProfile.isBound
      ? iconHtml('check') + t(`已綁定 (${safeLineName})`, `Alerts On`, `通知ON`, `알림ON`)
      : iconHtml('bell') + t('綁定取餐通知', 'Pickup Alerts', '受取通知連携', '픽업 알림');
  }

  const myOrdersBtn = document.getElementById('headerMyOrdersBtn');
  if (myOrdersBtn) {
    const labelSpan = myOrdersBtn.querySelector ? myOrdersBtn.querySelector('span:first-child') : null;
    if (labelSpan) labelSpan.innerHTML = iconHtml('receipt') + t('我的訂單 / 查單', 'My Orders', '注文履歴', '주문내역');
  }

  const railLabels = {
    'railBtn-pos': t('點餐', 'POS', 'レジ', '포스'),
    'railBtn-kds': t('訂單', 'Orders', '注文', '주문'),
    'railBtn-analytics': t('分析', 'Stats', '分析', '분석'),
    'railBtn-settings': t('設定', 'Settings', '設定', '설정')
  };
  Object.entries(railLabels).forEach(([id, lbl]) => {
    const btn = document.getElementById(id);
    if (btn && btn.querySelectorAll) {
      const spans = btn.querySelectorAll('span');
      if (spans[1]) spans[1].innerText = lbl;
    }
  });

  const headerEl = document.querySelector ? document.querySelector('header.app-header') : null;
  if (headerEl) translateRenderedSubtree(headerEl);

  if (document.querySelectorAll) {
    document.querySelectorAll('[data-i18n-zh]').forEach((el) => {
      const zh = el.getAttribute('data-i18n-zh') || '';
      const en = el.getAttribute('data-i18n-en') || zh;
      const ja = el.getAttribute('data-i18n-ja') || en;
      const ko = el.getAttribute('data-i18n-ko') || en;
      el.innerText = t(zh, en, ja, ko);
    });
  }
}

// 顯式子樹翻譯入口（在每次畫面/彈窗渲染後執行，無 MutationObserver）
function applyDomSystemTranslation(rootEl) {
  syncHeaderLanguageControls();
  if (rootEl) {
    translateRenderedSubtree(rootEl);
  } else if (typeof document !== 'undefined' && document.body) {
    translateRenderedSubtree(document.body);
  }
}

function setAppLanguage(nextLang) {
  const allowed = SUPPORTED_APP_LANGS;
  const cleanLang = allowed.includes(nextLang) ? nextLang : 'zh-TW';
  if (typeof state !== 'undefined' && state) {
    state.lang = cleanLang;
  }
  try { localStorage.setItem('mealflow_lang', cleanLang); } catch (e) {}
  syncHeaderLanguageControls();
  if (typeof applyRouteView === 'function') applyRouteView();
  if (typeof updateCartUI === 'function') updateCartUI();
  if (typeof renderGroupOrderModal === 'function' && document.getElementById('groupOrderModal')?.classList.contains('open')) {
    renderGroupOrderModal();
  }
  if (typeof renderAiChatRoom === 'function' && document.getElementById('aiConciergeResponse')) {
    renderAiChatRoom(Boolean(typeof state !== 'undefined' && state && state.aiChatSending));
  }
  if (typeof refreshGroupOrderUiElements === 'function') refreshGroupOrderUiElements(false);
  if (typeof renderMerchantView === 'function' && typeof state !== 'undefined' && state.routeMode === 'store' && state.isMerchantUnlocked) {
    renderMerchantView();
  }
  if (typeof document !== 'undefined' && document.body) {
    translateRenderedSubtree(document.body);
  }
  if (typeof syncStickyHeaderOffset === 'function') {
    requestAnimationFrame(syncStickyHeaderOffset);
  }
  const msgMap = {
    'zh-TW': '已切換為繁體中文介面',
    'en': 'Switched to English interface',
    'ja': '日本語インターフェースに切り替えました',
    'ko': '한국어 인터페이스로 변경되었습니다',
    'fr': 'Interface passée en français',
    'ms': 'Ditukar kepada Bahasa Melayu',
    'vi': 'Đã chuyển sang Tiếng Việt',
    'id': 'Beralih ke Bahasa Indonesia'
  };
  if (typeof showToast === 'function') showToast(msgMap[cleanLang] || msgMap['zh-TW']);
}

function toggleAppLanguage() {
  const order = SUPPORTED_APP_LANGS;
  const cur = getCurrentAppLang();
  const next = order[(order.indexOf(cur) + 1) % order.length];
  setAppLanguage(next);
}
