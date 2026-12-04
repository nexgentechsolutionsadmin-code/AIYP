/* ==========================================================================
   ALL INDIA YOUTH PARTY (AIYP) - அகில இந்திய இளைஞர் கட்சி
   100% Pure Separate Language Engine (தமிழ் தனியாக / English Separately)
   ========================================================================== */

const LANG_STORAGE_KEY = 'aiypLang';
let publicSiteSettings = {
  title: '',
  heroText: '',
  announcementText: '',
  heroBg: 'assets/leader_stage_flag.png',
  partyLogo: 'assets/aiyp_handshake_logo.png',
  leaderPhoto: 'assets/leader_gandhi_ramesh_cutout.png',
  cardBg: 'assets/aiyp_handshake_logo.png'
};
// 100% Clean Separated Translation Dictionary
const translations = {
  ta: {
    // Header & Navigation
    topbar_title: "அதிகாரப்பூர்வ மக்கள் தளம் • அகில இந்திய இளைஞர் கட்சி",
    lang_select_label: "மொழியைத் தேர்ந்தெடுக்கவும்",
    states_group: "மாநிலங்கள்",
    union_territories_group: "யூனியன் பிரதேசங்கள்",
    page_title_home: "அகில இந்திய இளைஞர் கட்சி | அதிகாரப்பூர்வ மக்கள் தளம்",
    page_title_register: "AIYP உறுப்பினர் பதிவு",
    page_title_login: "AIYP உறுப்பினர் உள்நுழைவு",
    page_title_card: "AIYP உறுப்பினர் அட்டை தளம்",
    form_lbl_state: "மாநிலம்",
    opt_select_state: "-- மாநிலத்தைத் தேர்ந்தெடுக்கவும் --",
    form_placeholder_name: "எ.கா: கே. விஜய் ஆனந்த்",
    form_placeholder_constituency: "எ.கா: கொளத்தூர்",
    form_placeholder_address: "கதவு எண், தெரு பெயர், பகுதி, நகரம், பின்கோடு",
    error_invalid_phone: "சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்.",
    error_select_location: "உங்கள் மாநிலத்தையும் அதற்கான மாவட்டத்தையும் தேர்ந்தெடுக்கவும்.",
    error_card_download: "அட்டையைப் பதிவிறக்க முடியவில்லை. படங்களைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
    card_prepare_download: "அட்டையைத் தயாரிக்கிறது…",
    success_member_updated: "உங்கள் AIYP உறுப்பினர் விவரங்கள் வெற்றிகரமாகப் புதுப்பிக்கப்பட்டன!",
    success_member_created: "வாழ்த்துகள்! உங்கள் AIYP உறுப்பினர் அடையாள அட்டை வெற்றிகரமாக உருவாக்கப்பட்டது.",
    alert_otp_resent: "புதிய OTP அனுப்பப்பட்டது: {otp}",
    alert_invalid_otp: "தவறான OTP. உங்கள் மின்னஞ்சலில் உள்ள 6 இலக்க குறியீட்டை உள்ளிடவும்.",
    confirm_unregistered: "இந்த மின்னஞ்சல் இன்னும் உறுப்பினராகப் பதிவு செய்யப்படவில்லை.",
    alert_logout: "வெற்றிகரமாக வெளியேறிவிட்டீர்கள்.",
    form_consent_text: "AIYP உறுப்பினர் சேர்க்கைக்காக எனது விவரங்களைச் சேமிக்க சம்மதிக்கிறேன்.",
    btn_cancel: "ரத்து செய்",
    error_invalid_email: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
    error_consent_required: "தொடர, உறுப்பினர் தரவு சேமிப்பு சம்மதத்தைத் தேர்ந்தெடுக்கவும்.",
    error_supabase_unconfigured: "Supabase இன்னும் கட்டமைக்கப்படவில்லை. .env கோப்பில் (அல்லது Vercel Environment Variables-இல்) SUPABASE_URL மற்றும் SUPABASE_ANON_KEY அமைத்து 'npm start' மூலம் இயக்கவும்.",
    error_otp_limit: "இந்தப் பக்க அமர்வில் அதிகபட்சம் 5 OTP கோரிக்கைகள் எட்டப்பட்டுள்ளன. சிறிது நேரம் கழித்து மீண்டும் முயற்சிக்கவும்.",
    error_otp_invalid_length: "உங்கள் மின்னஞ்சலில் வந்த 6 இலக்க சரிபார்ப்புக் குறியீட்டை உள்ளிடவும்.",
    error_otp_verify_failed: "அந்தக் குறியீடு தவறானது அல்லது காலாவதியானது. புதிய குறியீட்டைப் பெற்று மீண்டும் முயற்சிக்கவும்.",
    error_email_mismatch: "சரிபார்க்கப்பட்ட மின்னஞ்சலும் பதிவுப் படிவத்தில் உள்ள மின்னஞ்சலும் ஒன்றாக இருக்க வேண்டும்.",
    alert_otp_resent_email: "புதிய சரிபார்ப்புக் குறியீடு அனுப்பப்பட்டது. உங்கள் இன்பாக்ஸ் மற்றும் ஸ்பேம் கோப்புறையைப் பார்க்கவும்.",
    resend_cooldown: "{seconds} வினாடியில் மீண்டும் அனுப்புக",
    btn_update_member: "✓ விவரங்களைப் புதுப்பிக்கவும்",
    form_existing_member: "ஏற்கனவே உறுப்பினரா?",
    form_login_link: "உறுப்பினர் உள்நுழைவு செய்க →",
    footer_copyright: "© 2026 அகில இந்திய இளைஞர் கட்சி (AIYP). அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
    footer_designed_by: "வடிவமைப்பு மற்றும் உருவாக்கம்:",
    view_flip: "🔄 3D சுழற்சி",
    view_dual: "🪪 இரட்டை காட்சி",
    view_front: "முன்பக்கம்",
    view_back: "பின்பக்கம்",
    flip_card: "🔄 அட்டையைத் திருப்புக",
    btn_join_member: "உறுப்பினர் சேர்க்கை",
    btn_member_login: "உறுப்பினர் உள்நுழைவு",
    brand_name_main: "அகில இந்திய",
    brand_name_sub: "இளைஞர் கட்சி",
    nav_home: "முகப்பு",
    nav_principles: "கொள்கைகள்",
    nav_leadership: "தலைமை",
    nav_manifesto: "தேர்தல் அறிக்கை",
    nav_card_portal: "🪪 உறுப்பினர் அட்டை",
    btn_home: "← முகப்பு",

    // Hero Section
    hero_eyebrow: "அகில இந்திய இளைஞர் கட்சி • அதிகாரப்பூர்வ இயக்கம்",
    hero_title: "இளைஞர் சக்தியால் மலரும் புதிய பாரதம் • வெளிப்படையான நல்லாட்சி!",
    hero_subtitle: "ஊழலற்ற மக்கள் நல அரசு, சமச்சீர் இலவசக் கல்வி, வேலைவாய்ப்பு புரட்சி மற்றும் சமத்துவ சமூக நீதிக்கான வரலாற்று மக்கள் இயக்கம்.",
    hero_btn_join: "🪪 உறுப்பினர் அட்டையைப் பெறுக",
    hero_btn_login: "📱 உறுப்பினர் உள்நுழைவு",

    // Stats Strip
    stat_1_val: "2029",
    stat_1: "இளைஞர் புரட்சி 2029",
    stat_2_val: "இளைஞர் சக்தி",
    stat_2: "மக்கள் நல்லாட்சி",
    stat_3_val: "மக்கள் நலம்",
    stat_3: "சமூக நீதி & சமத்துவம்",
    stat_4_val: "டிஜிட்டல்",
    stat_4: "மக்கள் பங்கேற்பு",

    // Principles Section (7 Core Principles)
    principles_kicker: "AIYP வழிகாட்டும் கொள்கைகள்",
    principles_title: "கட்சியின் அடிப்படைக் கொள்கைகள் (Principles)",
    principles_subtitle: "அகில இந்திய இளைஞர் கட்சியின் 7 அடிப்படை வழிகாட்டும் கொள்கைகளும் லட்சியங்களும்",
    p1_title: "இளைஞர்களுக்கு முன்னுரிமை (Youth First)",
    p1_desc: "கொள்கை முடிவெடுப்பதில் இளைஞர்கள் தலைமையேற்க வேண்டும். கட்சியின் 50%க்கும் அதிகமான பொறுப்புகளும் தேர்தல் வாய்ப்புகளும் 40 வயதிற்குட்பட்டோருக்கே ஒதுக்கப்படும்.",
    p1_tag: "#YouthFirst #இளைஞர்களுக்குமுன்னுரிமை",
    p2_title: "வெளிப்படைத்தன்மை (Transparency)",
    p2_desc: "கட்சியின் அனைத்து நிதி, நன்கொடைகள் மற்றும் நிர்வாக முடிவுகள் அனைத்தும் ஒவ்வொரு ஆண்டும் வெளிப்படையாக பொதுமக்களுக்கு வெளியிடப்படும்.",
    p2_tag: "#Transparency #வெளிப்படைத்தன்மை",
    p3_title: "திறமைக்கே முதலிடம் (Merit over Birth)",
    p3_desc: "பொறுப்புகளும் பதவிகளும் தகுதி, உழைப்பு மற்றும் மக்கள் சேவையின் அடிப்படையிலேயே வழங்கப்படும்; குடும்ப ஆதிக்கத்திற்கோ பணபலத்திற்கோ இடமில்லை.",
    p3_tag: "#MeritOverBirth #திறமைக்கேமுதலிடம்",
    p4_title: "வேற்றுமையில் ஒற்றுமை (Unity in Diversity)",
    p4_desc: "அனைத்து மதங்கள், சாதிகள், மொழிகள் மற்றும் பிராந்திய மக்களையும் சமமாக மதித்து, சகோதரத்துவத்துடன் தேசிய ஒருமைப்பாட்டை நிலைநிறுத்துதல்.",
    p4_tag: "#UnityInDiversity #வேற்றுமையில்ஒற்றுமை",
    p5_title: "நேர்மையான அரசியல் (Integrity in Public Life)",
    p5_desc: "ஊழலுக்கு எதிரான சமரசமற்ற கடுமையான நிலைப்பாடு. அனைத்து கட்சி உறுப்பினர்கள் மற்றும் மக்கள் பிரதிநிதிகளுக்கும் கண்டிப்பான நடத்தை விதிகள்.",
    p5_tag: "#Integrity #நேர்மையானஅரசியல்",
    p6_title: "பொறுப்புணர்வு (Accountability)",
    p6_desc: "தேர்ந்தெடுக்கப்பட்ட மக்கள் பிரதிநிதிகள் மற்றும் நிர்வாகிகள் தங்களின் செயல்பாட்டு அறிக்கையை ஒவ்வொரு ஆறு மாதங்களுக்கும் ஒருமுறை பொதுமக்களிடம் சமர்ப்பிப்பார்கள்.",
    p6_tag: "#Accountability #பொறுப்புணர்வு",
    p7_title: "சமத்துவம் (Equality)",
    p7_desc: "பெண்கள், சிறுபான்மையினர் மற்றும் விளிம்புநிலை சமுதாய மக்களுக்கு அரசியல், கல்வி, வேலைவாய்ப்பில் சம வாய்ப்பு மற்றும் பாதுகாப்பு உறுதி செய்யப்படும்.",
    p7_tag: "#Equality #சமத்துவம்",

    // Leadership Section
    leader_kicker: "நிறுவனர் & தலைவர்",
    leader_name: "காந்தி ரமேஷ். பி",
    leader_sub: "நிறுவனர் & தலைவர், AIYP",
    leader_role: "நிறுவனர் & தலைவர், அகில இந்திய இளைஞர் கட்சி",
    leader_role_badge: "🇮🇳 நிறுவனர் & தலைவர்",
    leader_about_heading: "அறிமுகம் (About)",
    leader_bio_1: "காந்தி ரமேஷ். பி அவர்கள் இந்தியாவின் இளைஞர்களுக்காக உருவாக்கப்பட்ட அகில இந்திய இளைஞர் கட்சியின் நிறுவனரும் தலைவரும் ஆவார். நாட்டின் எதிர்காலத்தை, அதில் வாழப்போகும் இளைய தலைமுறையே வடிவமைக்க வேண்டும் என்பது அவரது நம்பிக்கை. வாய்ப்பு, நேர்மை, பங்கேற்பு ஆகியவற்றை அடிப்படையாகக் கொண்ட அரசியலில், இளைஞர்கள் வாக்களிப்பதோடு நின்றுவிடாமல் தலைமையேற்க வேண்டும் என்பதே அவரது இலக்கு.",
    leader_vision_title: "தொலைநோக்குப் பார்வை (Vision)",
    leader_v1: "ஒவ்வொரு இந்திய இளைஞருக்கும் தரமான கல்வியும் திறன் பயிற்சியும்",
    leader_v2: "வேலைவாய்ப்பு, புதிய தொழில் முயற்சிகள் மற்றும் தொழில்முனைவோருக்கு ஆதரவு",
    leader_v3: "தூய்மையான, வெளிப்படையான, பொறுப்புடைய ஆட்சி",
    leader_v4: "இந்திய அரசியலில் அதிக இளம் வேட்பாளர்களும் தலைவர்களும்",
    leader_v5: "வலிமையான, ஒற்றுமையான, தன்னிறைவு பெற்ற இந்தியா",
    leader_mission_badge: "இலக்கு 2029 (Mission 2029)",
    leader_mission_title: "2029 பொதுத்தேர்தல் தலைமைப் பிரகடனம்",
    leader_mission_desc: "அகில இந்திய இளைஞர் கட்சி 2029 பொதுத் தேர்தலுக்குத் தயாராகி வருகிறது; காந்தி ரமேஷ். பி அவர்கள் கட்சியின் பிரதமர் முகமாக முன்னிறுத்தப்படுகிறார். ஒவ்வொரு மாநிலம், மொழி, சமூகத்தைச் சேர்ந்த இளைஞர்களின் குரலையும் ஒரே தேசிய மேடையில் இணைப்பதே எங்கள் நோக்கம்.",
    leader_quote: "“இந்தியாவின் எதிர்காலம் உங்கள் கைகளில் உள்ளது. வாருங்கள், இணைந்து உருவாக்குவோம்.”",
    leader_quote_author: "- காந்தி ரமேஷ். பி (நிறுவனர் & தலைவர்)",
    btn_leader_join: "🪪 கட்சியில் இணையுங்கள்",
    btn_leader_volunteer: "🤝 தன்னார்வலராக இணைய",

    // Manifesto & Ideologies Section (8 Core Ideologies)
    manifesto_kicker: "சித்தாந்தங்கள் & இலக்கு 2029",
    manifesto_title: "கட்சியின் வழிகாட்டும் 8 சித்தாந்தங்கள் (Ideologies)",
    manifesto_subtitle: "புதிய பாரதத்தை படைக்க அகில இந்திய இளைஞர் கட்சியின் 8 அடிப்படை வழிகாட்டு நெறிகள்",
    m1_title: "கல்வி மற்றும் திறன் வளர்ச்சி",
    m1_desc: "தரமான கல்வி, செயல்முறை திறன் பயிற்சி மற்றும் தனித்திறன்களுக்கு ஏற்ற உத்தரவாதமான வேலைவாய்ப்பு உருவாக்கம்.",
    m2_title: "இளைஞர் தொழில்முனைவு",
    m2_desc: "ஸ்டார்ட்அப்கள், சிறுதொழில்கள் மற்றும் சுயவேலைவாய்ப்புகளுக்கு எளிய கடனுதவி மற்றும் வழிகாட்டுதல் (Mentoring) ஆதரவு.",
    m3_title: "தொழில்நுட்பம் மற்றும் புத்தாக்கம்",
    m3_desc: "டிஜிட்டல் நிர்வாகம், ஆராய்ச்சி நிதி ஒதுக்கீடு மற்றும் கிராமப்புறங்களுக்கும் தடையற்ற நவீன தொழில்நுட்ப வசதிகள்.",
    m4_title: "நீடித்த வளர்ச்சி",
    m4_desc: "தூய பசுமை எரிசக்தி, நீர்நிலைகள் பாதுகாப்பு மற்றும் எதிர்கால தலைமுறைக்கான தூய்மையான சுற்றுச்சூழல் பாதுகாப்பு.",
    m5_title: "சமூக நீதி",
    m5_desc: "சுகாதாரம், கல்வி மற்றும் பொது வாய்ப்புகளை அனைவருக்கும் சமமாக வழங்கி சமுதாயப் பொருளாதார ஏற்றத்தாழ்வுகளைக் குறைத்தல்.",
    m6_title: "மக்கள் பங்கேற்பு ஜனநாயகம்",
    m6_desc: "இளைஞர் மன்றங்கள், பொது மக்கள் கருத்தறியும் கூட்டங்கள் மற்றும் இணையவழி பின்னூட்டங்கள் மூலம் மக்களை நிர்வாகத்தில் ஈடுபடுத்துதல்.",
    m7_title: "வலிமையான தன்னிறைவு இந்தியா",
    m7_desc: "உள்நாட்டுத் தொழில், நவீன விவசாயம் மற்றும் புத்தாக்கத்திற்கு ஆதரவளித்து தற்சார்பு கொண்ட பொருளாதாரத்தை உருவாக்குதல்.",
    m8_title: "ஆரோக்கியம் மற்றும் விளையாட்டு",
    m8_desc: "மன மற்றும் உடல் நல்வாழ்வு, மற்றும் ஒவ்வொரு மாவட்டத்திலும் உலகத்தரம் வாய்ந்த நவீன விளையாட்டு வசதிகள்.",

    // Join CTA
    join_kicker: "உறுப்பினர் சேர்க்கை",
    join_title: "அகில இந்திய இளைஞர் கட்சியில் இணையுங்கள்",
    join_subtitle: "மின்னஞ்சல் OTP மூலம் சரிபார்த்து, உங்கள் தொகுதி விவரங்களைப் பதிவு செய்து நொடியில் உங்கள் அதிகாரப்பூர்வ டிஜிட்டல் கார்டைப் பெறுங்கள்.",
    btn_join_member_now: "🪪 உறுப்பினர் அட்டையைப் பெறுக",
    btn_login_portal: "📱 உறுப்பினர் போர்ட்டல்",

    // Dedicated Card Portal
    portal_badge: "அதிகாரப்பூர்வ டிஜிட்டல் அட்டை போர்ட்டல்",
    portal_hero_title: "அகில இந்திய இளைஞர் கட்சி - உறுப்பினர் அடையாள அட்டை",
    portal_hero_subtitle: "அகில இந்திய இளைஞர் கட்சியின் அதிகாரப்பூர்வ டிஜிட்டல் அடையாள அட்டை போர்ட்டல். மின்னஞ்சல் OTP மூலம் சரிபார்த்து உங்கள் டிஜிட்டல் கார்டைப் பெறுங்கள்.",
    portal_section_title: "உறுப்பினர் உள்நுழைவு, பதிவு & டிஜிட்டல் அட்டை",
    portal_section_subtitle: "கழக உறுப்பினர் உள்நுழைவு, பதிவு மற்றும் அதிகாரப்பூர்வ டிஜிட்டல் அடையாள அட்டை",

    // Tabs
    tab_login: "1. உறுப்பினர் உள்நுழைவு / OTP சரிபார்ப்பு",
    tab_register: "2. புதிய உறுப்பினர் பதிவு",
    tab_card: "3. எனது சுயவிவரம் & உறுப்பினர் அட்டை",

    // Auth Box
    auth_card_title: "மின்னஞ்சல் சரிபார்ப்பு",
    auth_step: "படி 1 / 2",
    auth_intro_text: "உங்கள் மின்னஞ்சல் முகவரியை உள்ளிட்டு ஆறு இலக்க சரிபார்ப்புக் குறியீட்டைப் பெறுங்கள்.",
    lbl_mobile_input: "மின்னஞ்சல் முகவரி",
    btn_send_otp: "📲 OTP பெறுக",
    otp_sent_to: "சரிபார்ப்புக் குறியீடு அனுப்பப்பட்ட முகவரி:",
    otp_spam_hint: "உங்கள் இன்பாக்ஸ் மற்றும் ஸ்பேம் கோப்புறையைப் பார்க்கவும். குறியீட்டில் ஆறு இலக்கங்கள் உள்ளன.",
    lbl_enter_otp: "6 இலக்க OTP குறியீட்டை உள்ளிடவும்",
    btn_verify_otp: "✓ சரிபார்த்து அட்டையை திறக்கவும்",
    btn_resend: "மீண்டும் OTP அனுப்புக",
    lbl_new_member: "புதிய உறுப்பினரா?",
    link_register_here: "புதிய பதிவு செய்க →",

    // Form Labels
    reg_form_title: "புதிய உறுப்பினர் பதிவு படிவம்",
    form_lbl_name: "முழு பெயர்",
    form_lbl_phone: "தொலைபேசி எண்",
    form_lbl_district: "மாவட்டம்",
    opt_select_district: "-- மாவட்டத்தைத் தேர்ந்தெடுக்கவும் --",
    form_lbl_constituency: "சட்டமன்ற தொகுதி",
    form_lbl_blood: "இரத்த வகை",
    form_lbl_email: "மின்னஞ்சல் முகவரி",
    form_lbl_address: "வசிப்பிட முகவரி",
    form_lbl_photo: "உறுப்பினர் புகைப்படம்",
    upload_btn_text: "புகைப்படத்தை தேர்வு செய்க",
    upload_hint: "PNG, JPG வடிவம் (பாஸ்போர்ட் அளவு பரிந்துரைக்கப்படுகிறது)",
    photo_preview_txt: "படம்",
    btn_save_generate: "✓ உறுப்பினர் அட்டையை உருவாக்குக",
    btn_reset: "அழிக்க",

    // Profile Dashboard
    badge_verified: "✓ சரிபார்க்கப்பட்டது",
    profile_party_tag: "கழகத்தின் தீவிர உறுப்பினர்",
    p_lbl_mobile: "அலைபேசி எண்",
    p_lbl_district: "மாவட்டம்",
    p_lbl_constituency: "சட்டமன்ற தொகுதி",
    p_lbl_blood: "இரத்த வகை",
    p_lbl_address: "வசிப்பிட முகவரி",
    btn_edit_details: "✏️ விவரங்களை திருத்துக",
    btn_new_register: "➕ புதிய பதிவு",
    btn_logout: "🚪 வெளியேறு",

    // Card Front & Back Labels
    card_party_title: "அகில இந்திய இளைஞர் கட்சி",
    card_party_slogan: "இளைஞர் சக்தியே தேசத்தின் எதிர்காலம்!",
    card_type_tag: "(உறுப்பினர் அட்டை)",
    tvk_lbl_name: "பெயர்",
    tvk_lbl_id: "உறுப்பினர் எண்",
    tvk_lbl_booth: "பூத் எண்",
    tvk_lbl_const: "சட்டமன்றம்",
    tvk_lbl_dist: "மாவட்டம்",
    tvk_lbl_state: "மாநிலம்",
    tvk_val_state: "தமிழ்நாடு",
    tvk_lbl_blood: "இரத்த வகை",
    tvk_lbl_phone: "அலைபேசி",
    tvk_leader_role: "தலைவர்",
    tvk_hq_addr: "தலைமைச் செயலகம்: எண் 279, ஜி.எஸ்.டி சாலை, குரோம்பேட்டை, சென்னை - 600 044.",
    card_party_sub: "அதிகாரப்பூர்வ டிஜிட்டல் உறுப்பினர் அட்டை",
    card_lbl_id: "உறுப்பினர் எண்:",
    card_lbl_name: "பெயர்",
    card_lbl_dist: "மாவட்டம்",
    card_lbl_const: "தொகுதி",
    card_lbl_blood: "இரத்த வகை",
    card_lbl_valid: "செல்லுபடியாகும் காலம்",
    card_val_valid: "நிரந்தரம் (PERMANENT)",
    card_motto: '"இளைஞர் சக்தி புதிய பாரதம்"',
    card_committee: "மாநிலக் குழு",
    card_back_addr_title: "வசிப்பிட முகவரி:",
    card_scan_txt: "விவரங்களுக்கு ஸ்கேன் செய்க",
    card_verified_txt: "சரிபார்க்கப்பட்டது",
    card_sign_title: "பொதுச்செயலாளர்",
    card_btn_download: "⬇️ அட்டையை பதிவிறக்குக (Front PNG)",
    card_btn_download_back: "⬇️ பின் பக்கத்தை பதிவிறக்குக (Back PNG)",
    card_btn_print: "🖨️ அட்டையை அச்சிடுக (PDF)",

    // Footer
    footer_about: "அகில இந்திய இளைஞர் கட்சி (AIYP) - இளைஞர் அதிகாரம், வெளிப்படையான நல்லாட்சி, சமூக நீதி மற்றும் மக்கள் நலத்திற்கான உன்னத இயக்கம்.",
    footer_quick_links: "முக்கிய இணைப்புகள்"
  },
  en: {
    // Header & Navigation
    topbar_title: "Official Public Platform • All India Youth Party (AIYP)",
    lang_select_label: "Choose language",
    states_group: "States",
    union_territories_group: "Union Territories",
    page_title_home: "All India Youth Party | Official Public Platform",
    page_title_register: "AIYP Member Registration",
    page_title_login: "AIYP Member Login",
    page_title_card: "AIYP Membership Card Portal",
    form_lbl_state: "State",
    opt_select_state: "-- Select State / Union Territory --",
    form_placeholder_name: "e.g. K. Vijay Anand",
    form_placeholder_constituency: "e.g. Kolathur",
    form_placeholder_address: "Door number, street, locality, city, PIN code",
    error_invalid_phone: "Please enter a valid 10-digit mobile number.",
    error_select_location: "Please select a state and a district within that state.",
    error_card_download: "The card could not be downloaded. Check the card images and try again.",
    card_prepare_download: "Preparing card…",
    success_member_updated: "Your AIYP member details have been updated successfully!",
    success_member_created: "Success! Your AIYP Digital Membership ID Card has been generated.",
    alert_otp_resent: "A new OTP was sent: {otp}",
    alert_invalid_otp: "Invalid OTP. Enter the six-digit code from your email.",
    confirm_unregistered: "This email is not registered as a member yet.",
    alert_logout: "Logged out successfully.",
    form_consent_text: "I agree that my details can be stored for AIYP membership.",
    btn_cancel: "Cancel",
    error_invalid_email: "Enter a valid email address.",
    error_consent_required: "Please agree to the membership data storage consent to continue.",
    error_supabase_unconfigured: "Supabase is not configured yet. Set SUPABASE_URL and SUPABASE_ANON_KEY in .env (or Vercel Environment Variables) and run with 'npm start'.",
    error_otp_limit: "You have reached the maximum of 5 code requests for this page session. Please try again later.",
    error_otp_invalid_length: "Enter the six-digit verification code from your email.",
    error_otp_verify_failed: "That code is invalid or expired. Request a new one and try again.",
    error_email_mismatch: "The verified email must match the email address on the registration form.",
    alert_otp_resent_email: "A new verification code was sent. Check your inbox and spam folder.",
    resend_cooldown: "Resend code in {seconds}s",
    btn_update_member: "✓ Update Member Details",
    form_existing_member: "Already a member?",
    form_login_link: "Log in as a member →",
    footer_copyright: "© 2026 All India Youth Party (AIYP). All rights reserved.",
    footer_designed_by: "Designed and developed by",
    view_flip: "🔄 3D Flip",
    view_dual: "🪪 Dual View",
    view_front: "Front",
    view_back: "Back",
    flip_card: "🔄 Flip Card",
    btn_join_member: "Join Member",
    btn_member_login: "Member Login",
    brand_name_main: "ALL INDIA",
    brand_name_sub: "YOUTH PARTY",
    nav_home: "Home",
    nav_principles: "Principles",
    nav_leadership: "Leadership",
    nav_manifesto: "Manifesto",
    nav_card_portal: "🪪 Member ID Card",
    btn_home: "← Home",

    // Hero Section
    hero_eyebrow: "ALL INDIA YOUTH PARTY • OFFICIAL PLATFORM",
    hero_title: "Youth Power for a Progressive, Transparent & United India.",
    hero_subtitle: "A historic public movement for corruption-free governance, quality education, employment revolution, and inclusive social justice.",
    hero_btn_join: "🪪 Get Digital ID Card",
    hero_btn_login: "📱 Member Login",

    // Stats Strip
    stat_1_val: "2029",
    stat_1: "2029 Youth Momentum",
    stat_2_val: "Youth Power",
    stat_2: "People-Centric Governance",
    stat_3_val: "Welfare",
    stat_3: "Social Justice & Equality",
    stat_4_val: "Digital",
    stat_4: "Public Participation",

    // Principles Section (7 Core Principles)
    principles_kicker: "AIYP Ideological Foundation",
    principles_title: "Party Core Principles",
    principles_subtitle: "The 7 Core Guiding Principles of All India Youth Party",
    p1_title: "Youth First",
    p1_desc: "Young people lead decision-making, with at least 50% of party posts and candidacies reserved for those under 40.",
    p1_tag: "#YouthFirst #YouthPower",
    p2_title: "Transparency",
    p2_desc: "All party funds, donations, and decisions are published openly each year for complete public scrutiny.",
    p2_tag: "#Transparency #OpenGov",
    p3_title: "Merit over Birth",
    p3_desc: "Positions are earned by ability and service, not family connections, dynastic influence, or wealth.",
    p3_tag: "#Meritocracy #EqualOpportunity",
    p4_title: "Unity in Diversity",
    p4_desc: "Uncompromising respect for every religion, caste, language, and region across the nation.",
    p4_tag: "#UnityInDiversity #NationalUnity",
    p5_title: "Integrity in Public Life",
    p5_desc: "Zero tolerance for corruption, enforced through a strict mandatory code of conduct for all members.",
    p5_tag: "#Integrity #AntiCorruption",
    p6_title: "Accountability",
    p6_desc: "Elected members and leaders report their performance and work directly to the public every six months.",
    p6_tag: "#Accountability #PublicAudit",
    p7_title: "Equality",
    p7_desc: "Equal opportunity and robust empowerment for women, minorities, and marginalized communities.",
    p7_tag: "#Equality #SocialJustice",

    // Leadership Section
    leader_kicker: "FOUNDER & LEADER",
    leader_name: "Gandhi Ramesh. P",
    leader_sub: "Founder & Leader, AIYP",
    leader_role: "Founder & Leader, All India Youth Party (அகில இந்திய இளைஞர் கட்சி)",
    leader_role_badge: "🇮🇳 Founder & Leader",
    leader_about_heading: "About",
    leader_bio_1: "Gandhi Ramesh. P is the founder and leader of the All India Youth Party, a political movement built for India's youth. He believes the nation's future should be shaped by the generation that will live in it. His politics is built on opportunity, honesty and participation, where young people lead and not just vote.",
    leader_vision_title: "Vision",
    leader_v1: "Quality education and skill training for every young Indian",
    leader_v2: "Jobs, startups and entrepreneurship support",
    leader_v3: "Clean, transparent and accountable governance",
    leader_v4: "More young candidates and leaders in Indian politics",
    leader_v5: "A strong, united and self-reliant India",
    leader_mission_badge: "Mission 2029",
    leader_mission_title: "National Leadership Platform for 2029",
    leader_mission_desc: "The All India Youth Party is preparing for the 2029 General Election, with Gandhi Ramesh. P as its prime ministerial face. Our mission is to bring young voices from every state, language and community onto one national platform.",
    leader_quote: "“India's future is in your hands. Join us and build it together.”",
    leader_quote_author: "- Gandhi Ramesh. P (Founder & Leader)",
    btn_leader_join: "🪪 Join the Party",
    btn_leader_volunteer: "🤝 Become a Volunteer",

    // Manifesto & Ideologies Section (8 Core Ideologies)
    manifesto_kicker: "Ideologies & Mission 2029",
    manifesto_title: "Party 8 Guiding Ideologies",
    manifesto_subtitle: "The 8 Ideological Pillars of All India Youth Party",
    m1_title: "Education and Skill-Based Progress",
    m1_desc: "Quality education, practical skill training, and jobs matched to individual skills.",
    m2_title: "Youth Entrepreneurship",
    m2_desc: "Startups, small businesses, and self-employment supported through easy loans and mentoring.",
    m3_title: "Technology and Innovation",
    m3_desc: "Digital governance, research funding, and comprehensive technology access for villages.",
    m4_title: "Sustainable Development",
    m4_desc: "Clean energy, water conservation, and proactive environmental protection for future generations.",
    m5_title: "Social Justice",
    m5_desc: "Reducing inequality through fair access to healthcare, education, and economic opportunity.",
    m6_title: "Participatory Democracy",
    m6_desc: "Citizens directly involved through youth councils, public consultations, and online feedback.",
    m7_title: "Strong, Self-Reliant India",
    m7_desc: "Support for local industry, agriculture, and innovation to build a truly self-reliant economy.",
    m8_title: "Health and Sports",
    m8_desc: "Mental and physical wellbeing, with world-class sports facilities in every district.",

    // Join CTA
    join_kicker: "Membership Drive",
    join_title: "Join All India Youth Party",
    join_subtitle: "Verify your email with OTP, register your constituency details, and instantly generate and download your official AIYP Digital Identity Card.",
    btn_join_member_now: "🪪 Get Digital ID Card",
    btn_login_portal: "📱 Login Portal",

    // Dedicated Card Portal
    portal_badge: "OFFICIAL DIGITAL ID & MEMBERSHIP PORTAL",
    portal_hero_title: "AIYP Official Digital Membership Card",
    portal_hero_subtitle: "Official Digital Membership ID Portal for All India Youth Party. Verify email OTP to view your profile and download your official card.",
    portal_section_title: "Member Login, Registration & Digital ID",
    portal_section_subtitle: "Official Membership Portal, Profile Dashboard, and Dynamic ID Card Generator",

    // Tabs
    tab_login: "1. Member Login / OTP Verification",
    tab_register: "2. New Member Registration",
    tab_card: "3. My Profile & Digital ID Card",

    // Auth Box
    auth_card_title: "Email verification",
    auth_step: "Step 1 of 2",
    auth_intro_text: "Enter your email address to receive a secure six-digit verification code.",
    lbl_mobile_input: "Email address",
    btn_send_otp: "📲 Send Verification OTP",
    otp_sent_to: "Verification code sent to:",
    otp_spam_hint: "Check your inbox and spam folder. The code contains six digits.",
    lbl_enter_otp: "Enter 6-Digit OTP",
    btn_verify_otp: "✓ Verify & Open Card",
    btn_resend: "Resend OTP",
    lbl_new_member: "New Member?",
    link_register_here: "Register here →",

    // Form Labels
    reg_form_title: "New Member Registration Form",
    form_lbl_name: "Full Name",
    form_lbl_phone: "Mobile Number",
    form_lbl_district: "District",
    opt_select_district: "-- Select District --",
    form_lbl_constituency: "Assembly Constituency",
    form_lbl_blood: "Blood Group",
    form_lbl_email: "Email Address",
    form_lbl_address: "Residential Address",
    form_lbl_photo: "Member Passport Photo",
    upload_btn_text: "Click to Upload Photo",
    upload_hint: "PNG, JPG up to 5MB (Passport size recommended)",
    photo_preview_txt: "Preview",
    btn_save_generate: "✓ Save & Generate Digital ID",
    btn_reset: "Reset",

    // Profile Dashboard
    badge_verified: "✓ VERIFIED",
    profile_party_tag: "AIYP Active State Member",
    p_lbl_mobile: "Mobile number",
    p_lbl_district: "District",
    p_lbl_constituency: "Assembly constituency",
    p_lbl_blood: "Blood group",
    p_lbl_address: "Address",
    btn_edit_details: "✏️ Edit Details",
    btn_new_register: "➕ New Register",
    btn_logout: "🚪 Logout",

    // Card Front & Back Labels
    card_party_title: "ALL INDIA YOUTH PARTY",
    card_party_slogan: "Youth Power • United India",
    card_type_tag: "(MEMBERSHIP CARD)",
    tvk_lbl_name: "Name",
    tvk_lbl_id: "Member ID",
    tvk_lbl_booth: "Booth No",
    tvk_lbl_const: "Constituency",
    tvk_lbl_dist: "District",
    tvk_lbl_state: "State",
    tvk_val_state: "Tamil Nadu",
    tvk_lbl_blood: "Blood Group",
    tvk_lbl_phone: "Mobile",
    tvk_leader_role: "Leader",
    tvk_hq_addr: "Headquarters: No. 279, GST Road, Chromepet, Chennai - 600 044.",
    card_party_sub: "OFFICIAL DIGITAL MEMBERSHIP ID",
    card_lbl_id: "MEMBERSHIP NO:",
    card_lbl_name: "MEMBER NAME",
    card_lbl_dist: "DISTRICT",
    card_lbl_const: "CONSTITUENCY",
    card_lbl_blood: "BLOOD",
    card_lbl_valid: "VALID UPTO",
    card_val_valid: "2031 (PERMANENT)",
    card_motto: '"Youth Power for a United India"',
    card_committee: "State Committee",
    card_back_addr_title: "PERMANENT RESIDENCE ADDRESS:",
    card_scan_txt: "Scan for details",
    card_verified_txt: "VERIFIED",
    card_sign_title: "GENERAL SECRETARY",
    card_btn_download: "⬇️ Download Front Card (PNG)",
    card_btn_download_back: "⬇️ Download Back Card (PNG)",
    card_btn_print: "🖨️ Print PDF Card",

    // Footer
    footer_about: "All India Youth Party (AIYP) - dedicated to youth empowerment, transparent governance, social justice, and citizen engagement.",
    footer_quick_links: "Quick Links"
  }
};
Object.assign(translations, window.aiypAdditionalTranslations || {});

// State
let currentMember = null;
window.currentUploadedPhoto = '';
let pendingLoginEmail = '';
let otpSendCount = Number(sessionStorage.getItem('aiypOtpSendCount') || 0) || 0;
let otpCooldownTimer = null;
let pendingRegistration = null;
let currentSession = null;
const signedPhotoCache = new Map();
function getSavedLanguage() {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function saveLanguagePreference(lang) {
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (error) {
    // Ignore storage errors in restricted contexts.
  }
}

const savedLanguage = getSavedLanguage();
let currentLanguage = Object.prototype.hasOwnProperty.call(translations, savedLanguage)
  ? savedLanguage
  : 'ta';
let preparedCardCanvases = { front: null, back: null };
let cardCanvasRenderVersion = 0;

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error('Could not read the uploaded photo.'));
    reader.readAsDataURL(blob);
  });
}

function generateLocalMemberId(phone) {
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `AIYP-${phone.slice(-4)}-${randomPart}`;
}

function getLanguageText(key) {
  const dict = translations[currentLanguage] || translations.en;
  return dict[key] || translations.en[key] || key;
}

function showSupabaseError(error, fallback = 'Something went wrong. Please try again.') {
  if (error?.code === '23505') {
    alert('This email address or phone number is already registered.');
    return;
  }

  const code = String(error?.code || '').toLowerCase();
  const msg = String(error?.message || '');
  const status = Number(error?.status || 0);
  let detail = '';

  if (code.includes('over_email_send_rate_limit') || status === 429) {
    detail = 'Supabase email rate limit reached. Wait a few minutes or configure Custom SMTP in Supabase Authentication settings.';
  } else if (msg.toLowerCase().includes('error sending confirmation email') || msg.toLowerCase().includes('error sending magic link email')) {
    detail = 'Supabase could not send the OTP email. Configure Custom SMTP (e.g., Gmail App Password, Resend, or Brevo) in Supabase Dashboard > Project Settings > Authentication > SMTP Settings, and make sure the email template includes {{ .Token }}.';
  } else if (code.includes('otp_disabled') || code.includes('email_provider_disabled')) {
    detail = 'Email sign-in is disabled in Supabase. Enable Email Auth in Supabase Authentication settings.';
  } else if (msg) {
    detail = `Supabase: ${msg}`;
  }

  alert(detail ? `${fallback}\n\n${detail}` : fallback);
}

function memberFromRow(row) {
  return {
    id: row.id,
    authUserId: row.auth_user_id,
    memberId: row.member_id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    state: row.state,
    stateCode: row.state_code,
    district: row.district,
    constituency: row.constituency,
    bloodGroup: row.blood_group,
    address: row.address,
    photoPath: row.photo_path,
    photoUrl: '',
    issueDate: row.issue_date
  };
}

async function loadCurrentMember(session) {
  if (!session?.user?.id) return null;
  const { data, error } = await window.sb
    .from('members')
    .select('*')
    .eq('auth_user_id', session.user.id)
    .maybeSingle();
  if (error) throw error;

  currentSession = session;
  currentMember = data ? memberFromRow(data) : null;
  if (currentMember?.photoPath) {
    currentMember.photoUrl = await getSignedMemberPhotoUrl(currentMember.photoPath);
  }
  return currentMember;
}

async function getSignedMemberPhotoUrl(path) {
  const cached = signedPhotoCache.get(path);
  if (cached && cached.expiresAt > Date.now()) return cached.url;
  const { data, error } = await window.sb.storage
    .from('member-photos')
    .createSignedUrl(path, 3600);
  if (error) throw error;
  signedPhotoCache.set(path, { url: data.signedUrl, expiresAt: Date.now() + 3500 * 1000 });
  return data.signedUrl;
}

function getStateCode(stateName) {
  return getIndianState(stateName)?.code || '';
}

const photoCropUiText = {
  ta: { title: "அட்டை புகைப்படத்தை அமைக்கவும்", instructions: "புகைப்படத்தை இழுத்து இடத்தை மாற்றவும்; பெரிதாக்க ஸ்லைடரை நகர்த்தவும்.", zoom: "பெரிதாக்கம்", cancel: "ரத்து செய்", apply: "இந்தப் புகைப்படத்தைப் பயன்படுத்து", error: "இந்தப் புகைப்படத்தைத் திறக்க முடியவில்லை. வேறு படத்தைத் தேர்ந்தெடுக்கவும்." },
  en: { title: "Adjust your card photo", instructions: "Drag the photo to reposition it; use the slider to zoom.", zoom: "Zoom", cancel: "Cancel", apply: "Use this photo", error: "The photo could not be opened. Please choose another image." },
  hi: { title: "कार्ड के लिए अपनी फोटो सेट करें", instructions: "फोटो को खींचकर जगह बदलें; ज़ूम करने के लिए स्लाइडर का उपयोग करें।", zoom: "ज़ूम", cancel: "रद्द करें", apply: "यह फोटो उपयोग करें", error: "फोटो नहीं खुल सकी। कृपया दूसरी तस्वीर चुनें।" },
  te: { title: "కార్డు ఫోటోను సర్దండి", instructions: "ఫోటోను లాగి స్థానాన్ని మార్చండి; జూమ్ చేయడానికి స్లైడర్‌ను ఉపయోగించండి.", zoom: "జూమ్", cancel: "రద్దు", apply: "ఈ ఫోటోను ఉపయోగించండి", error: "ఫోటోను తెరవలేకపోయాము. దయచేసి మరొక చిత్రాన్ని ఎంచుకోండి." },
  ml: { title: "കാർഡ് ഫോട്ടോ ക്രമീകരിക്കുക", instructions: "ഫോട്ടോ വലിച്ചുനീക്കി സ്ഥാനം മാറ്റുക; സൂം ചെയ്യാൻ സ്ലൈഡർ ഉപയോഗിക്കുക.", zoom: "സൂം", cancel: "റദ്ദാക്കുക", apply: "ഈ ഫോട്ടോ ഉപയോഗിക്കുക", error: "ഫോട്ടോ തുറക്കാനായില്ല. മറ്റൊരു ചിത്രം തിരഞ്ഞെടുക്കുക." },
  kn: { title: "ಕಾರ್ಡ್ ಫೋಟೋ ಹೊಂದಿಸಿ", instructions: "ಫೋಟೋವನ್ನು ಎಳೆದು ಸ್ಥಾನ ಬದಲಾಯಿಸಿ; ಜೂಮ್ ಮಾಡಲು ಸ್ಲೈಡರ್ ಬಳಸಿ.", zoom: "ಜೂಮ್", cancel: "ರದ್ದುಮಾಡಿ", apply: "ಈ ಫೋಟೋ ಬಳಸಿ", error: "ಫೋಟೋ ತೆರೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೇರೆ ಚಿತ್ರ ಆಯ್ಕೆಮಾಡಿ." },
  bn: { title: "কার্ডের ছবিটি সাজান", instructions: "ছবিটি টেনে অবস্থান বদলান; জুম করতে স্লাইডার ব্যবহার করুন।", zoom: "জুম", cancel: "বাতিল", apply: "এই ছবি ব্যবহার করুন", error: "ছবিটি খোলা যায়নি। অনুগ্রহ করে অন্য ছবি বেছে নিন।" },
  mr: { title: "कार्डसाठी फोटो समायोजित करा", instructions: "फोटो ओढून त्याची जागा बदला; झूम करण्यासाठी स्लायडर वापरा.", zoom: "झूम", cancel: "रद्द करा", apply: "हा फोटो वापरा", error: "फोटो उघडता आला नाही. कृपया दुसरी प्रतिमा निवडा." },
  gu: { title: "કાર્ડ માટે ફોટો ગોઠવો", instructions: "ફોટો ખેંચીને તેનું સ્થાન બદલો; ઝૂમ કરવા માટે સ્લાઇડર વાપરો.", zoom: "ઝૂમ", cancel: "રદ કરો", apply: "આ ફોટો વાપરો", error: "ફોટો ખોલી શકાયો નથી. કૃપા કરીને બીજી છબી પસંદ કરો." },
  pa: { title: "ਕਾਰਡ ਲਈ ਆਪਣੀ ਫੋਟੋ ਸੈੱਟ ਕਰੋ", instructions: "ਫੋਟੋ ਨੂੰ ਖਿੱਚ ਕੇ ਥਾਂ ਬਦਲੋ; ਜ਼ੂਮ ਕਰਨ ਲਈ ਸਲਾਈਡਰ ਵਰਤੋ।", zoom: "ਜ਼ੂਮ", cancel: "ਰੱਦ ਕਰੋ", apply: "ਇਹ ਫੋਟੋ ਵਰਤੋ", error: "ਫੋਟੋ ਖੁੱਲ੍ਹ ਨਹੀਂ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਹੋਰ ਤਸਵੀਰ ਚੁਣੋ।" },
  or: { title: "କାର୍ଡ ଫଟୋ ସଜାଡ଼ନ୍ତୁ", instructions: "ଫଟୋକୁ ଟାଣି ସ୍ଥାନ ବଦଳାନ୍ତୁ; ଜୁମ୍ କରିବାକୁ ସ୍ଲାଇଡର୍ ବ୍ୟବହାର କରନ୍ତୁ।", zoom: "ଜୁମ୍", cancel: "ବାତିଲ୍", apply: "ଏହି ଫଟୋ ବ୍ୟବହାର କରନ୍ତୁ", error: "ଫଟୋ ଖୋଲିହେଲା ନାହିଁ। ଦୟାକରି ଅନ୍ୟ ଛବି ବାଛନ୍ତୁ।" }
};

function updatePhotoCropUiLanguage(lang) {
  const text = photoCropUiText[lang] || photoCropUiText.en;
  const labels = {
    photoCropTitle: text.title,
    photoCropInstructions: text.instructions,
    photoCropZoomLabel: text.zoom,
    photoCropCancel: text.cancel,
    photoCropApply: text.apply
  };
  Object.entries(labels).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });
}

const cardExportUiText = {
  ta: { front: "முன் பக்கத்தைப் பதிவிறக்குக", back: "பின் பக்கத்தைப் பதிவிறக்குக", both: "இரு பக்கங்களையும் பதிவிறக்குக", title: "பதிவிறக்க வடிவத்தைத் தேர்ந்தெடுக்கவும்", frontDescription: "முன் பக்க அட்டைக்கான கோப்பு வடிவத்தைத் தேர்ந்தெடுக்கவும்.", backDescription: "பின் பக்க அட்டைக்கான கோப்பு வடிவத்தைத் தேர்ந்தெடுக்கவும்.", bothDescription: "PDF-ல் முன், பின் பக்கங்கள் தனித்தனி பக்கங்களாக வரும். PNG/JPG-ல் இரண்டு பக்கங்களும் அருகருகே ஒரே படமாக வரும்.", cancel: "ரத்து செய்" },
  en: { front: "Download Front Side", back: "Download Back Side", both: "Download Both Sides", title: "Choose a download format", frontDescription: "Choose a file format for the front of your card.", backDescription: "Choose a file format for the back of your card.", bothDescription: "PDF saves the front and back as separate pages. PNG/JPG combines both sides into one side-by-side image.", cancel: "Cancel" },
  hi: { front: "कार्ड का सामने वाला भाग डाउनलोड करें", back: "कार्ड का पिछला भाग डाउनलोड करें", both: "कार्ड के दोनों भाग डाउनलोड करें", title: "डाउनलोड प्रारूप चुनें", frontDescription: "कार्ड के सामने वाले भाग का फ़ाइल प्रारूप चुनें।", backDescription: "कार्ड के पिछले भाग का फ़ाइल प्रारूप चुनें।", bothDescription: "PDF में दोनों भाग अलग-अलग पृष्ठों पर होंगे। PNG/JPG में दोनों भाग एक साथ एक चित्र में होंगे।", cancel: "रद्द करें" },
  te: { front: "ముందు వైపు డౌన్‌లోడ్ చేయండి", back: "వెనుక వైపు డౌన్‌లోడ్ చేయండి", both: "రెండు వైపులా డౌన్‌లోడ్ చేయండి", title: "డౌన్‌లోడ్ ఫార్మాట్ ఎంచుకోండి", frontDescription: "కార్డు ముందు వైపు ఫైల్ ఫార్మాట్ ఎంచుకోండి.", backDescription: "కార్డు వెనుక వైపు ఫైల్ ఫార్మాట్ ఎంచుకోండి.", bothDescription: "PDFలో ముందు, వెనుక వైపులు వేర్వేరు పేజీల్లో ఉంటాయి. PNG/JPGలో రెండు వైపులా ఒకే పక్కపక్కన చిత్రంగా ఉంటాయి.", cancel: "రద్దు" },
  ml: { front: "മുൻവശം ഡൗൺലോഡ് ചെയ്യുക", back: "പിൻവശം ഡൗൺലോഡ് ചെയ്യുക", both: "ഇരുവശവും ഡൗൺലോഡ് ചെയ്യുക", title: "ഡൗൺലോഡ് ഫോർമാറ്റ് തിരഞ്ഞെടുക്കുക", frontDescription: "കാർഡിന്റെ മുൻവശത്തിനുള്ള ഫയൽ ഫോർമാറ്റ് തിരഞ്ഞെടുക്കുക.", backDescription: "കാർഡിന്റെ പിൻവശത്തിനുള്ള ഫയൽ ഫോർമാറ്റ് തിരഞ്ഞെടുക്കുക.", bothDescription: "PDF-ൽ മുൻവശവും പിൻവശവും വേറെ പേജുകളിലായിരിക്കും. PNG/JPG-ൽ രണ്ടും ഒരേ ചിത്രത്തിൽ അരികരികിലായി വരും.", cancel: "റദ്ദാക്കുക" },
  kn: { front: "ಮುಂಭಾಗವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ", back: "ಹಿಂಭಾಗವನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ", both: "ಎರಡೂ ಬದಿಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ", title: "ಡೌನ್‌ಲೋಡ್ ಸ್ವರೂಪ ಆಯ್ಕೆಮಾಡಿ", frontDescription: "ಕಾರ್ಡ್‌ನ ಮುಂಭಾಗಕ್ಕೆ ಫೈಲ್ ಸ್ವರೂಪ ಆಯ್ಕೆಮಾಡಿ.", backDescription: "ಕಾರ್ಡ್‌ನ ಹಿಂಭಾಗಕ್ಕೆ ಫೈಲ್ ಸ್ವರೂಪ ಆಯ್ಕೆಮಾಡಿ.", bothDescription: "PDFನಲ್ಲಿ ಎರಡೂ ಬದಿಗಳು ಪ್ರತ್ಯೇಕ ಪುಟಗಳಲ್ಲಿರುತ್ತವೆ. PNG/JPGನಲ್ಲಿ ಎರಡೂ ಬದಿಗಳು ಒಂದೇ ಪಕ್ಕಪಕ್ಕದ ಚಿತ್ರವಾಗಿರುತ್ತವೆ.", cancel: "ರದ್ದುಮಾಡಿ" },
  bn: { front: "সামনের দিক ডাউনলোড করুন", back: "পেছনের দিক ডাউনলোড করুন", both: "দুই দিকই ডাউনলোড করুন", title: "ডাউনলোড ফরম্যাট বেছে নিন", frontDescription: "কার্ডের সামনের দিকের ফাইল ফরম্যাট বেছে নিন।", backDescription: "কার্ডের পেছনের দিকের ফাইল ফরম্যাট বেছে নিন।", bothDescription: "PDF-এ দুই দিক আলাদা পৃষ্ঠায় থাকবে। PNG/JPG-এ দুই দিক পাশাপাশি একটি ছবিতে থাকবে।", cancel: "বাতিল" },
  mr: { front: "कार्डची पुढील बाजू डाउनलोड करा", back: "कार्डची मागील बाजू डाउनलोड करा", both: "कार्डच्या दोन्ही बाजू डाउनलोड करा", title: "डाउनलोड स्वरूप निवडा", frontDescription: "कार्डच्या पुढील बाजूसाठी फाइल स्वरूप निवडा.", backDescription: "कार्डच्या मागील बाजूसाठी फाइल स्वरूप निवडा.", bothDescription: "PDF मध्ये दोन्ही बाजू स्वतंत्र पानांवर असतील. PNG/JPG मध्ये दोन्ही बाजू एकाच बाजूबाजूच्या प्रतिमेत असतील.", cancel: "रद्द करा" },
  gu: { front: "કાર્ડની આગળની બાજુ ડાઉનલોડ કરો", back: "કાર્ડની પાછળની બાજુ ડાઉનલોડ કરો", both: "કાર્ડની બંને બાજુ ડાઉનલોડ કરો", title: "ડાઉનલોડ ફોર્મેટ પસંદ કરો", frontDescription: "કાર્ડની આગળની બાજુ માટે ફાઇલ ફોર્મેટ પસંદ કરો.", backDescription: "કાર્ડની પાછળની બાજુ માટે ફાઇલ ફોર્મેટ પસંદ કરો.", bothDescription: "PDFમાં બંને બાજુ અલગ પાનાં પર હશે. PNG/JPGમાં બંને બાજુ એક જ બાજુબાજુની છબીમાં હશે.", cancel: "રદ કરો" },
  pa: { front: "ਕਾਰਡ ਦਾ ਅੱਗਲਾ ਪਾਸਾ ਡਾਊਨਲੋਡ ਕਰੋ", back: "ਕਾਰਡ ਦਾ ਪਿਛਲਾ ਪਾਸਾ ਡਾਊਨਲੋਡ ਕਰੋ", both: "ਕਾਰਡ ਦੇ ਦੋਵੇਂ ਪਾਸੇ ਡਾਊਨਲੋਡ ਕਰੋ", title: "ਡਾਊਨਲੋਡ ਫਾਰਮੈਟ ਚੁਣੋ", frontDescription: "ਕਾਰਡ ਦੇ ਅੱਗਲੇ ਪਾਸੇ ਲਈ ਫਾਈਲ ਫਾਰਮੈਟ ਚੁਣੋ।", backDescription: "ਕਾਰਡ ਦੇ ਪਿਛਲੇ ਪਾਸੇ ਲਈ ਫਾਈਲ ਫਾਰਮੈਟ ਚੁਣੋ।", bothDescription: "PDF ਵਿੱਚ ਦੋਵੇਂ ਪਾਸੇ ਵੱਖ-ਵੱਖ ਪੰਨਿਆਂ ਉੱਤੇ ਹੋਣਗੇ। PNG/JPG ਵਿੱਚ ਦੋਵੇਂ ਪਾਸੇ ਇੱਕੋ ਨਾਲ-ਨਾਲ ਤਸਵੀਰ ਵਿੱਚ ਹੋਣਗੇ।", cancel: "ਰੱਦ ਕਰੋ" },
  or: { front: "କାର୍ଡର ଆଗ ପାଖ ଡାଉନଲୋଡ୍ କରନ୍ତୁ", back: "କାର୍ଡର ପଛ ପାଖ ଡାଉନଲୋଡ୍ କରନ୍ତୁ", both: "କାର୍ଡର ଉଭୟ ପାଖ ଡାଉନଲୋଡ୍ କରନ୍ତୁ", title: "ଡାଉନଲୋଡ୍ ଫର୍ମାଟ୍ ବାଛନ୍ତୁ", frontDescription: "କାର୍ଡର ଆଗ ପାଖ ପାଇଁ ଫାଇଲ୍ ଫର୍ମାଟ୍ ବାଛନ୍ତୁ।", backDescription: "କାର୍ଡର ପଛ ପାଖ ପାଇଁ ଫାଇଲ୍ ଫର୍ମାଟ୍ ବାଛନ୍ତୁ।", bothDescription: "PDFରେ ଦୁଇ ପାଖ ଅଲଗା ପୃଷ୍ଠାରେ ରହିବ। PNG/JPGରେ ଦୁଇ ପାଖ ଗୋଟିଏ ପାଖାପାଖି ଛବିରେ ରହିବ।", cancel: "ବାତିଲ୍" }
};

let pendingCardExportSide = 'front';

function updateCardExportUiLanguage(lang) {
  const text = cardExportUiText[lang] || cardExportUiText.en;
  const labels = {
    btnDownloadCard: text.front,
    btnDownloadBackCard: text.back,
    btnDownloadDoubleCard: text.both,
    cardExportTitle: text.title,
    cardExportCancel: text.cancel
  };
  Object.entries(labels).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (!element) return;
    if (id.startsWith('btn')) {
      const label = element.querySelector('span');
      if (label && !element.disabled) label.textContent = `⬇️ ${value}`;
    } else {
      element.textContent = value;
    }
  });
  document.querySelectorAll('[data-export-format]').forEach((button) => {
    const format = button.getAttribute('data-export-format').toUpperCase();
    button.textContent = format === 'JPG' ? 'JPG / JPEG' : format;
  });
  const description = document.getElementById('cardExportDescription');
  if (description) description.textContent = text[`${pendingCardExportSide}Description`];
}

function getIndianState(name) {
  return (window.aiypIndiaLocations || []).find((state) => state.name === name);
}

function updateLocationDropdowns(lang, selectedState, selectedDistrict) {
  const stateSelect = document.getElementById('mState');
  const districtSelect = document.getElementById('mDistrict');
  if (!stateSelect || !districtSelect) return;

  const stateValue = selectedState === undefined ? stateSelect.value : selectedState;
  const districtValue = selectedDistrict === undefined ? districtSelect.value : selectedDistrict;
  const dict = translations[lang] || translations.en;
  const states = window.aiypIndiaLocations || [];

  stateSelect.replaceChildren();
  const statePlaceholder = document.createElement('option');
  statePlaceholder.value = '';
  statePlaceholder.textContent = dict.opt_select_state;
  stateSelect.appendChild(statePlaceholder);
  [
    { type: 'state', label: dict.states_group },
    { type: 'union-territory', label: dict.union_territories_group }
  ].forEach((group) => {
    const optionGroup = document.createElement('optgroup');
    optionGroup.label = group.label;
    states.filter((state) => state.type === group.type).forEach((state) => {
      const option = document.createElement('option');
      option.value = state.name;
      option.textContent = state.name;
      optionGroup.appendChild(option);
    });
    stateSelect.appendChild(optionGroup);
  });
  stateSelect.value = states.some((state) => state.name === stateValue) ? stateValue : '';

  districtSelect.replaceChildren();
  const districtPlaceholder = document.createElement('option');
  districtPlaceholder.value = '';
  districtPlaceholder.textContent = dict.opt_select_district;
  districtSelect.appendChild(districtPlaceholder);

  const selectedStateData = getIndianState(stateSelect.value);
  districtSelect.disabled = !selectedStateData;
  if (selectedStateData) {
    selectedStateData.districts.forEach((district) => {
      const option = document.createElement('option');
      option.value = district.name;
      option.textContent = district.name;
      districtSelect.appendChild(option);
    });
  }
  districtSelect.value = selectedStateData &&
    selectedStateData.districts.some((district) => district.name === districtValue)
    ? districtValue
    : '';
}

// 100% Pure Language Switcher Function
function setLanguage(lang) {
  if (!translations[lang]) lang = 'ta';
  currentLanguage = lang;
  updatePhotoCropUiLanguage(lang);
  saveLanguagePreference(lang);
  document.documentElement.lang = lang;

  // Update Language Toggle Buttons (Active State)
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  const dict = { ...translations.en, ...translations[lang] };
  document.querySelectorAll('#globalLangSelect').forEach((select) => {
    select.value = lang;
    select.setAttribute('aria-label', dict.lang_select_label);
  });
  const pageTitleKey = document.getElementById('memberForm')
    ? 'page_title_register'
    : document.getElementById('otpRequestForm')
      ? 'page_title_login'
      : document.getElementById('cardDashboardSection')
        ? 'page_title_card'
        : 'page_title_home';
  document.title = dict[pageTitleKey] || document.title;

  // 1. Text elements
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      const textNode = Array.from(el.childNodes).find((node) => node.nodeType === Node.TEXT_NODE);
      if (el.children.length && textNode) {
        textNode.nodeValue = `${dict[key]} `;
      } else {
        el.textContent = dict[key];
      }
    }
  });

  // 2. Input Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  if (lang === 'en') {
    if (publicSiteSettings.title) document.title = publicSiteSettings.title;
    const heroHeading = document.querySelector('#heroSection h1');
    if (heroHeading && publicSiteSettings.heroText) heroHeading.textContent = publicSiteSettings.heroText;
  }
  const announcement = document.getElementById('siteAnnouncementText');
  if (announcement) {
    announcement.textContent = publicSiteSettings.announcementText || '';
    announcement.hidden = !publicSiteSettings.announcementText;
  }

  // 3. Dropdowns
  updateLocationDropdowns(lang);

  // 4. Update Card Front & Back Text based on language
  updateCardLanguageStrings(lang);
  updateCardExportUiLanguage(lang);

  // 5. Update Active Member DOM Display
  updateActiveMemberDOM(currentMember);
}

// Update Card Specific Language Strings
function updateCardLanguageStrings(lang) {
  const dict = { ...translations.en, ...(translations[lang] || {}) };
  const addrTitle = document.querySelector('.address-title');
  const qrSubtext = document.querySelector('.qr-subtext');
  const sigTitle = document.querySelector('.sign-title');
  const btnDownloadCard = document.getElementById('btnDownloadCard');
  const btnDownloadBackCard = document.getElementById('btnDownloadBackCard');
  const btnPrintCard = document.getElementById('btnPrintCard');

  if (addrTitle) addrTitle.textContent = dict.card_back_addr_title;
  if (qrSubtext) qrSubtext.textContent = dict.card_scan_txt;
  if (sigTitle) sigTitle.textContent = dict.card_sign_title;
  if (btnDownloadCard && btnDownloadCard.querySelector('span')) btnDownloadCard.querySelector('span').textContent = dict.card_btn_download;
  if (btnDownloadBackCard && btnDownloadBackCard.querySelector('span')) btnDownloadBackCard.querySelector('span').textContent = dict.card_btn_download_back;
  if (btnPrintCard && btnPrintCard.querySelector('span')) btnPrintCard.querySelector('span').textContent = dict.card_btn_print;
}

function getStoredSiteImages() {
  return publicSiteSettings;
}

function setCardImageWithFallback(image, primaryUrl, fallbackUrl) {
  if (!image) return;
  let hasFallback = false;
  image.crossOrigin = 'anonymous';
  image.onerror = () => {
    if (!hasFallback && fallbackUrl && image.src !== fallbackUrl) {
      hasFallback = true;
      image.removeAttribute('crossorigin');
      image.src = fallbackUrl;
    }
  };
  image.src = primaryUrl || fallbackUrl;
}

// Apply Admin Customized Images across DOM
function applyAdminImages() {
  const images = getStoredSiteImages();

  // 1. Hero Background Image (Default: Leader Gandhi Ramesh. P on stage with flag)
  const heroUrl = images.heroBg || 'assets/leader_stage_flag.png';
  document.querySelectorAll('.hero').forEach((hero) => {
    hero.style.backgroundImage = `linear-gradient(115deg, rgba(20, 2, 6, 0.90) 0%, rgba(115, 10, 20, 0.78) 42%, rgba(215, 25, 32, 0.65) 75%, rgba(252, 192, 6, 0.45) 100%), url('${heroUrl}')`;
  });

  // 2. Party Logo / Emblem (Default: Handshake Flag Emblem)
  const logoUrl = images.partyLogo || 'assets/aiyp_handshake_logo.png';
  document.querySelectorAll('.aiyp-brand-logo, .brand-mark, .tvk-emblem-ring').forEach((logo) => {
    logo.style.backgroundImage = `url('${logoUrl}')`;
    logo.style.backgroundSize = 'cover';
    logo.style.backgroundPosition = 'center';
    const childImg = logo.querySelector('img');
    if (childImg) {
      childImg.crossOrigin = 'anonymous';
      childImg.src = logoUrl;
    }
  });

  const bannerEmblem = document.getElementById('cardBannerEmblem');
  if (bannerEmblem) {
    setCardImageWithFallback(
      bannerEmblem,
      logoUrl,
      'assets/aiyp_handshake_logo.png'
    );
  }
  const backHeaderEmblem = document.getElementById('backHeaderEmblem');
  if (backHeaderEmblem) {
    setCardImageWithFallback(
      backHeaderEmblem,
      logoUrl,
      'assets/aiyp_handshake_logo.png'
    );
  }

  // 3. Leader Photo (Default: Gandhi Ramesh. P portrait)
  const leaderUrl = images.leaderPhoto || 'assets/leader_gandhi_ramesh_cutout.png';
  const leaderPhotoEl = document.getElementById('siteLeaderPhoto');
  if (leaderPhotoEl) {
    leaderPhotoEl.style.backgroundImage = `url('${leaderUrl}')`;
    leaderPhotoEl.style.backgroundSize = 'cover';
    leaderPhotoEl.style.backgroundPosition = 'center';
  }

  // 4. Card Leader Photo in Card Preview
  const cardLeaderEl = document.getElementById('cardLeaderImg');
  if (cardLeaderEl) {
    setCardImageWithFallback(
      cardLeaderEl,
      leaderUrl,
      'assets/leader_gandhi_ramesh_cutout.png'
    );
  }

  // 5. ID Card Watermark
  const cardBgUrl = images.cardBg || 'assets/aiyp_handshake_logo.png';
  document.querySelectorAll('.aiyp-watermark, .card-watermark').forEach((wm) => {
    wm.style.backgroundImage = `url('${cardBgUrl}')`;
  });

  if (currentLanguage === 'en') {
    if (publicSiteSettings.title) document.title = publicSiteSettings.title;
    const heroHeading = document.querySelector('#heroSection h1');
    if (heroHeading && publicSiteSettings.heroText) heroHeading.textContent = publicSiteSettings.heroText;
  }
  const announcement = document.getElementById('siteAnnouncementText');
  if (announcement) {
    announcement.textContent = publicSiteSettings.announcementText || '';
    announcement.hidden = !publicSiteSettings.announcementText;
  }
}

function applyPublicSettingsRow(row) {
  publicSiteSettings = {
    title: row.title || '',
    heroText: row.hero_text || '',
    announcementText: row.announcement_text || '',
    heroBg: row.hero_bg_url || 'assets/leader_stage_flag.png',
    partyLogo: row.party_logo_url || 'assets/aiyp_handshake_logo.png',
    leaderPhoto: row.leader_photo_url || 'assets/leader_gandhi_ramesh_cutout.png',
    cardBg: row.card_bg_url || 'assets/aiyp_handshake_logo.png'
  };
  applyAdminImages();
}

async function loadPublicSiteSettings() {
  if (!window.sb) return;
  const cacheKey = 'aiypPublicSiteSettings';
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
    if (cached?.savedAt && Date.now() - cached.savedAt < 60000 && cached.row) {
      applyPublicSettingsRow(cached.row);
    }
  } catch (error) {
    try { sessionStorage.removeItem(cacheKey); } catch (ignore) { }
  }

  try {
    const { data, error } = await window.sb
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .maybeSingle();
    if (error || !data) {
      console.warn('Public site settings could not be refreshed; using cached/default values.', error || 'No settings row found.');
      return;
    }
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ row: data, savedAt: Date.now() }));
    } catch (storageError) {
      console.warn('Unable to cache public site settings for this session.', storageError);
    }
    applyPublicSettingsRow(data);
  } catch (networkError) {
    console.warn('Public site settings request failed; using default assets.', networkError);
  }
}

// Render dynamic scannable QR code on Canvas
function renderMemberQrCode(memberData) {
  const canvas = document.getElementById('memberQrCanvas');
  if (!canvas) return;

  if (typeof qrcode !== 'function') {
    throw new Error('The local QR code generator did not load.');
  }

  const ctx = canvas.getContext('2d');
  const size = canvas.width || 100;
  ctx.clearRect(0, 0, size, size);
  const memberDetails = [
    'AIYP MEMBER DETAILS',
    `Member ID: ${memberData.memberId || ''}`,
    `Name: ${memberData.name || ''}`,
    `Phone: ${memberData.phone || ''}`,
    `State: ${memberData.state || ''}`,
    `District: ${memberData.district || ''}`,
    `Constituency: ${memberData.constituency || ''}`,
    `Blood group: ${memberData.bloodGroup || ''}`,
    `Email: ${memberData.email || ''}`,
    `Address: ${memberData.address || ''}`,
    `Country: ${memberData.country || 'India'}`,
    `Issue date: ${memberData.issueDate || ''}`
  ].join('\n');
  const qr = qrcode(0, 'M');
  qr.addData(memberDetails, 'Byte');
  qr.make();

  const moduleCount = qr.getModuleCount();
  const quietZone = 4;
  const totalModules = moduleCount + quietZone * 2;
  const cellSize = size / totalModules;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#111827';
  for (let row = 0; row < moduleCount; row++) {
    for (let column = 0; column < moduleCount; column++) {
      if (!qr.isDark(row, column)) continue;
      const x = Math.round((column + quietZone) * cellSize);
      const y = Math.round((row + quietZone) * cellSize);
      const right = Math.round((column + quietZone + 1) * cellSize);
      const bottom = Math.round((row + quietZone + 1) * cellSize);
      ctx.fillRect(x, y, right - x, bottom - y);
    }
  }
}

// Generate Barcode Lines
function renderBarcodeLines(seedText) {
  const container = document.getElementById('barcodeLines');
  if (!container) return;
  container.innerHTML = '';

  const str = seedText || '';
  for (let i = 0; i < str.length; i++) {
    const code = str.charCodeAt(i);
    const w1 = (code % 3) + 1;
    const w2 = ((code * 2) % 3) + 1;

    const b1 = document.createElement('div');
    b1.className = 'bar';
    b1.style.width = `${w1}px`;
    container.appendChild(b1);

    const space = document.createElement('div');
    space.className = 'bar space';
    space.style.width = '2px';
    container.appendChild(space);

    const b2 = document.createElement('div');
    b2.className = 'bar';
    b2.style.width = `${w2}px`;
    container.appendChild(b2);
  }
}

// Update DOM with Active Member details
function updateActiveMemberDOM(member) {
  if (!member) return;

  // Front preview
  const previewMemberId = document.getElementById('previewMemberId');
  const previewName = document.getElementById('previewName');
  const previewDistrict = document.getElementById('previewDistrict');
  const previewConstituency = document.getElementById('previewConstituency');
  const previewBlood = document.getElementById('previewBlood');
  const previewAddress = document.getElementById('previewAddress');
  const previewBarcodeText = document.getElementById('previewBarcodeText');
  const previewBoothNo = document.getElementById('previewBoothNo');
  const previewPhone = document.getElementById('previewPhone');

  if (previewMemberId) previewMemberId.textContent = member.memberId || '-';
  if (previewName) previewName.textContent = (member.name || 'MEMBER').toUpperCase();
  if (previewDistrict) previewDistrict.textContent = member.district || '-';
  if (previewConstituency) previewConstituency.textContent = member.constituency || '-';
  if (previewBlood) previewBlood.textContent = member.bloodGroup || 'O+';
  if (previewAddress) previewAddress.textContent = member.address || '-';
  const previewState = document.getElementById('previewState');
  if (previewState) previewState.textContent = member.state || '-';
  if (previewBarcodeText) previewBarcodeText.textContent = member.memberId || '-';

  if (previewBoothNo) {
    const numPart = (member.memberId || '255').replace(/\D/g, '').slice(-3) || '255';
    previewBoothNo.textContent = (parseInt(numPart, 10) % 300 + 1).toString();
  }
  if (previewPhone) previewPhone.textContent = member.phone ? `+91 ${member.phone}` : '-';

  // Photo
  const memberAvatar = document.getElementById('memberAvatar');
  if (memberAvatar) {
    if (member.photoUrl) {
      const photo = document.createElement('div');
      photo.className = 'avatar-photo-img';
      photo.style.cssText = 'width:100%;height:100%;background-size:cover;background-position:center;border-radius:8px;';
      photo.style.backgroundImage = `url("${member.photoUrl}")`;
      memberAvatar.replaceChildren(photo);
    } else {
      memberAvatar.innerHTML = `
        <div class="avatar-placeholder">
          <span class="placeholder-icon">👤</span>
          <span class="placeholder-tag">AIYP</span>
        </div>
      `;
    }
  }

  // Left Profile Dashboard
  const dashName = document.getElementById('dashName');
  const dashMemberId = document.getElementById('dashMemberId');
  const dashPhone = document.getElementById('dashPhone');
  const dashState = document.getElementById('dashState');
  const dashDistrict = document.getElementById('dashDistrict');
  const dashConstituency = document.getElementById('dashConstituency');
  const dashBlood = document.getElementById('dashBlood');
  const dashAddress = document.getElementById('dashAddress');
  const dashAvatar = document.getElementById('dashAvatar');

  if (dashName) dashName.textContent = (member.name || 'MEMBER').toUpperCase();
  if (dashMemberId) dashMemberId.textContent = member.memberId || '-';
  if (dashPhone) dashPhone.textContent = member.phone ? `+91 ${member.phone}` : '-';
  if (dashState) dashState.textContent = member.state || '-';
  if (dashDistrict) dashDistrict.textContent = member.district || '-';
  if (dashConstituency) dashConstituency.textContent = member.constituency || '-';
  if (dashBlood) dashBlood.textContent = member.bloodGroup || 'O+';
  if (dashAddress) dashAddress.textContent = member.address || '-';

  if (dashAvatar) {
    if (member.photoUrl) {
      const photo = document.createElement('div');
      photo.style.cssText = 'width:100%;height:100%;background-size:cover;background-position:center;border-radius:50%;';
      photo.style.backgroundImage = `url("${member.photoUrl}")`;
      dashAvatar.replaceChildren(photo);
    } else {
      dashAvatar.innerHTML = `<span class="placeholder-icon">👤</span>`;
    }
  }

  try {
    renderMemberQrCode(member);
  } catch (qrError) {
    console.error('QR code rendering failed.', qrError);
  }
  renderBarcodeLines(member.memberId);
  prepareCardDownloadCanvases();
}

// Switch between Portal Tabs
function switchPortalTab(targetId) {
  const tabs = document.querySelectorAll('.portal-nav-btn');
  const panels = document.querySelectorAll('.portal-panel');

  tabs.forEach((tab) => {
    tab.classList.toggle('active', tab.getAttribute('data-target') === targetId);
  });

  panels.forEach((panel) => {
    panel.classList.toggle('hidden', panel.id !== targetId);
  });
}

// 3D Card Flip Toggle
let isCardFlipped = false;
function toggleCardFlip(forceState = null) {
  const flipper = document.getElementById('cardFlipper');
  if (!flipper) return;

  if (forceState !== null) {
    isCardFlipped = forceState;
  } else {
    isCardFlipped = !isCardFlipped;
  }

  flipper.classList.toggle('flipped', isCardFlipped);
}

// Setup View Mode Switcher Tabs
function setupViewModeTabs() {
  const viewTabs = document.querySelectorAll('.view-tab');
  const flipper = document.getElementById('cardFlipper');
  const scene = document.getElementById('cardScene');

  viewTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      viewTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const view = tab.getAttribute('data-view');
      if (scene) {
        scene.classList.remove('dual-mode');
      }

      if (view === 'flip') {
        toggleCardFlip();
      } else if (view === 'front') {
        toggleCardFlip(false);
      } else if (view === 'back') {
        toggleCardFlip(true);
      } else if (view === 'dual') {
        if (scene) scene.classList.add('dual-mode');
      }
    });
  });

  // Flip trigger button
  const flipTriggerBtn = document.getElementById('flipTriggerBtn');
  if (flipTriggerBtn) {
    flipTriggerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleCardFlip();
    });
  }

  // Direct click on card to flip
  if (flipper) {
    flipper.addEventListener('click', () => {
      toggleCardFlip();
    });
  }
}

function startOtpCooldown(button, seconds = 60) {
  if (!button) return;
  clearInterval(otpCooldownTimer);
  let remaining = seconds;
  button.disabled = true;
  button.textContent = getLanguageText('resend_cooldown').replace('{seconds}', String(remaining));
  otpCooldownTimer = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      clearInterval(otpCooldownTimer);
      button.disabled = false;
      button.textContent = getLanguageText('btn_resend');
      return;
    }
    button.textContent = getLanguageText('resend_cooldown').replace('{seconds}', String(remaining));
  }, 1000);
}

async function sendEmailOtp(email) {
  if (!window.sb) {
    alert(getLanguageText('error_supabase_unconfigured'));
    return false;
  }
  if (otpSendCount >= 5) {
    alert(getLanguageText('error_otp_limit'));
    return false;
  }
  try {
    const { error } = await window.sb.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true }
    });
    if (error) {
      showSupabaseError(error, 'Could not send the verification code. Check the email and try again.');
      return false;
    }
    otpSendCount += 1;
    sessionStorage.setItem('aiypOtpSendCount', String(otpSendCount));
    return true;
  } catch (error) {
    showSupabaseError(error, 'Could not reach Supabase. Check the internet connection and project configuration.');
    return false;
  }
}

// Setup OTP Verification Flow
function setupOtpVerification() {
  const otpRequestForm = document.getElementById('otpRequestForm');
  const otpSubmitForm = document.getElementById('otpSubmitForm');
  const loginEmailInput = document.getElementById('loginEmailInput');
  const otpVerifyBox = document.getElementById('otpVerifyBox');
  const displayOtpEmail = document.getElementById('displayOtpEmail');
  const otpCodeInput = document.getElementById('otpCodeInput');
  const resendOtpBtn = document.getElementById('resendOtpBtn');
  const sendButton = document.getElementById('sendOtpBtn');

  if (loginEmailInput && sendButton) {
    loginEmailInput.addEventListener('input', () => {
      sendButton.disabled = false;
    });
  }

  if (otpRequestForm) {
    otpRequestForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = (loginEmailInput?.value || '').trim().toLowerCase();
      if (!email || !loginEmailInput?.checkValidity()) {
        loginEmailInput?.reportValidity();
        return;
      }
      if (sendButton) sendButton.disabled = true;
      const sent = await sendEmailOtp(email);
      if (sendButton) sendButton.disabled = false;
      if (!sent) return;
      pendingLoginEmail = email;
      if (displayOtpEmail) displayOtpEmail.textContent = email;
      if (otpVerifyBox) otpVerifyBox.classList.remove('hidden');
      if (otpCodeInput) {
        otpCodeInput.value = '';
        otpCodeInput.focus();
      }
      startOtpCooldown(resendOtpBtn);
    });
  }

  if (resendOtpBtn) {
    resendOtpBtn.addEventListener('click', async () => {
      if (otpSendCount >= 5) {
        alert(getLanguageText('error_otp_limit'));
        return;
      }
      if (await sendEmailOtp(pendingLoginEmail)) {
        startOtpCooldown(resendOtpBtn);
        alert(getLanguageText('alert_otp_resent_email'));
      }
    });
  }

  if (otpSubmitForm) {
    otpSubmitForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const enteredOtp = (otpCodeInput?.value || '').trim();
      if (!/^\d{6}$/.test(enteredOtp)) {
        alert(getLanguageText('error_otp_invalid_length'));
        return;
      }
      const { data, error } = await window.sb.auth.verifyOtp({
        email: pendingLoginEmail,
        token: enteredOtp,
        type: 'email'
      });
      if (error) {
        showSupabaseError(error, getLanguageText('error_otp_verify_failed'));
        return;
      }
      try {
        const member = await loadCurrentMember(data.session);
        window.location.href = member ? 'card.html' : `register.html?email=${encodeURIComponent(pendingLoginEmail)}`;
      } catch (loadError) {
        showSupabaseError(loadError, 'Your sign-in succeeded, but your member details could not be loaded.');
      }
    });
  }
}

// Setup Registration Form
function setupRegistrationForm() {
  const memberForm = document.getElementById('memberForm');
  const resetFormBtn = document.getElementById('resetFormBtn');
  const photoInput = document.getElementById('mPhotoInput');
  const photoPreviewThumb = document.getElementById('photoPreviewThumb');
  const stateSelect = document.getElementById('mState');
  const districtSelect = document.getElementById('mDistrict');
  const photoCropModal = document.getElementById('photoCropModal');
  const photoCropCanvas = document.getElementById('photoCropCanvas');
  const photoCropZoom = document.getElementById('photoCropZoom');
  const photoCropError = document.getElementById('photoCropError');
  const photoCropApply = document.getElementById('photoCropApply');
  const photoCropCancel = document.getElementById('photoCropCancel');
  let photoToCrop = null;
  let cropZoom = 1;
  let cropOffsetX = 0;
  let cropOffsetY = 0;
  let cropDragStart = null;

  function drawPhotoCrop() {
    if (!photoToCrop || !photoCropCanvas) return;
    const ctx = photoCropCanvas.getContext('2d');
    const scale = Math.max(
      photoCropCanvas.width / photoToCrop.width,
      photoCropCanvas.height / photoToCrop.height
    ) * cropZoom;
    const imageWidth = photoToCrop.width * scale;
    const imageHeight = photoToCrop.height * scale;
    const maxOffsetX = Math.max(0, (imageWidth - photoCropCanvas.width) / 2);
    const maxOffsetY = Math.max(0, (imageHeight - photoCropCanvas.height) / 2);
    cropOffsetX = Math.max(-maxOffsetX, Math.min(maxOffsetX, cropOffsetX));
    cropOffsetY = Math.max(-maxOffsetY, Math.min(maxOffsetY, cropOffsetY));
    ctx.clearRect(0, 0, photoCropCanvas.width, photoCropCanvas.height);
    ctx.drawImage(
      photoToCrop,
      (photoCropCanvas.width - imageWidth) / 2 + cropOffsetX,
      (photoCropCanvas.height - imageHeight) / 2 + cropOffsetY,
      imageWidth,
      imageHeight
    );
  }

  function closePhotoCropper() {
    if (!photoCropModal) return;
    photoCropModal.classList.remove('is-open');
    photoCropModal.setAttribute('aria-hidden', 'true');
    photoToCrop = null;
    cropDragStart = null;
  }

  function openPhotoCropper(file) {
    if (!photoCropModal || !photoCropCanvas || !photoCropZoom) return;
    photoCropError.hidden = true;
    const reader = new FileReader();
    reader.onerror = () => {
      photoCropError.textContent = photoCropUiText[currentLanguage].error;
      photoCropError.hidden = false;
      photoCropModal.classList.add('is-open');
      photoCropModal.setAttribute('aria-hidden', 'false');
    };
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => {
        photoCropError.textContent = photoCropUiText[currentLanguage].error;
        photoCropError.hidden = false;
        photoCropModal.classList.add('is-open');
        photoCropModal.setAttribute('aria-hidden', 'false');
      };
      image.onload = () => {
        photoToCrop = image;
        cropZoom = 1;
        cropOffsetX = 0;
        cropOffsetY = 0;
        photoCropZoom.value = '1';
        photoCropModal.classList.add('is-open');
        photoCropModal.setAttribute('aria-hidden', 'false');
        drawPhotoCrop();
        photoCropZoom.focus();
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // URL parameters handling and preverified email
  const urlParams = new URLSearchParams(window.location.search);
  const paramEmail = urlParams.get('email');
  const isEdit = urlParams.get('edit') === '1' || urlParams.get('edit') === 'true';
  const mPhoneInput = document.getElementById('mPhone');
  const mEmailInput = document.getElementById('mEmail');
  if (paramEmail && mEmailInput) {
    mEmailInput.value = paramEmail;
    mEmailInput.readOnly = true;
  }

  const legacyTamilDistricts = {
    'சென்னை': 'Chennai',
    'கோயம்புத்தூர்': 'Coimbatore',
    'மதுரை': 'Madurai',
    'திருச்சிராப்பள்ளி': 'Tiruchirappalli',
    'சேலம்': 'Salem',
    'திருநெல்வேலி': 'Tirunelveli',
    'காஞ்சிபுரம்': 'Kanchipuram',
    'திருவள்ளூர்': 'Tiruvallur',
    'வேலூர்': 'Vellore',
    'தஞ்சாவூர்': 'Thanjavur',
    'ஈரோடு': 'Erode',
    'திண்டுக்கல்': 'Dindigul',
    'கடலூர்': 'Cuddalore',
    'விழுப்புரம்': 'Viluppuram',
    'கன்னியாகுமரி': 'Kanyakumari',
    'நாகப்பட்டினம்': 'Nagapattinam',
    'கரூர்': 'Karur',
    'நாமக்கல்': 'Namakkal'
  };

  if (stateSelect) {
    stateSelect.addEventListener('change', () => {
      updateLocationDropdowns(currentLanguage, stateSelect.value, '');
    });
  }

  // Load existing details if in Edit Mode
  if (isEdit && currentMember) {
    if (document.getElementById('mName')) document.getElementById('mName').value = currentMember.name || '';
    if (mPhoneInput) mPhoneInput.value = currentMember.phone || '';
    const savedState = currentMember.state || 'Tamil Nadu';
    const savedDistrict = legacyTamilDistricts[currentMember.district] || currentMember.district || '';
    updateLocationDropdowns(currentLanguage, savedState, savedDistrict);
    if (document.getElementById('mConstituency')) document.getElementById('mConstituency').value = currentMember.constituency || '';
    if (document.getElementById('mBlood')) document.getElementById('mBlood').value = currentMember.bloodGroup || 'O+';
    if (document.getElementById('mEmail')) document.getElementById('mEmail').value = currentMember.email || '';
    if (document.getElementById('mAddress')) document.getElementById('mAddress').value = currentMember.address || '';
    if (mEmailInput) {
      mEmailInput.value = currentMember.email || '';
      mEmailInput.readOnly = true;
    }
    if (currentMember.photoUrl && photoPreviewThumb) {
      photoPreviewThumb.style.backgroundImage = `url('${currentMember.photoUrl}')`;
      photoPreviewThumb.innerHTML = '';
    }
    const submitBtnSpan = memberForm?.querySelector('button[type="submit"] span');
    if (submitBtnSpan) {
      submitBtnSpan.setAttribute('data-i18n', 'btn_update_member');
      submitBtnSpan.textContent = getLanguageText('btn_update_member');
    }
  }

  if (photoInput) {
    photoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) openPhotoCropper(file);
    });
  }

  if (photoCropZoom) {
    photoCropZoom.addEventListener('input', () => {
      cropZoom = Number(photoCropZoom.value);
      drawPhotoCrop();
    });
  }

  if (photoCropCanvas) {
    photoCropCanvas.addEventListener('pointerdown', (event) => {
      if (!photoToCrop) return;
      photoCropCanvas.setPointerCapture(event.pointerId);
      cropDragStart = {
        x: event.clientX,
        y: event.clientY,
        offsetX: cropOffsetX,
        offsetY: cropOffsetY
      };
    });
    photoCropCanvas.addEventListener('pointermove', (event) => {
      if (!cropDragStart) return;
      const bounds = photoCropCanvas.getBoundingClientRect();
      cropOffsetX = cropDragStart.offsetX + (event.clientX - cropDragStart.x) * photoCropCanvas.width / bounds.width;
      cropOffsetY = cropDragStart.offsetY + (event.clientY - cropDragStart.y) * photoCropCanvas.height / bounds.height;
      drawPhotoCrop();
    });
    photoCropCanvas.addEventListener('pointerup', (event) => {
      cropDragStart = null;
      if (photoCropCanvas.hasPointerCapture(event.pointerId)) {
        photoCropCanvas.releasePointerCapture(event.pointerId);
      }
    });
    photoCropCanvas.addEventListener('pointercancel', () => {
      cropDragStart = null;
    });
  }

  if (photoCropCancel) {
    photoCropCancel.addEventListener('click', () => {
      closePhotoCropper();
      if (photoInput) photoInput.value = '';
    });
  }

  if (photoCropApply) {
    photoCropApply.addEventListener('click', () => {
      if (!photoToCrop || !photoCropCanvas) return;
      const output = document.createElement('canvas');
      output.width = 480;
      output.height = 576;
      const outputContext = output.getContext('2d');
      outputContext.drawImage(
        photoCropCanvas,
        0,
        0,
        photoCropCanvas.width,
        photoCropCanvas.height,
        0,
        0,
        output.width,
        output.height
      );
      const saveCroppedPhoto = (quality) => output.toBlob((blob) => {
        if (!blob) {
          alert('Could not prepare that photo. Please try another image.');
          return;
        }
        if (blob.size > 1048576 && quality > 0.55) {
          saveCroppedPhoto(quality - 0.1);
          return;
        }
        if (blob.size > 1048576) {
          alert('The cropped photo is too large. Please choose another image.');
          return;
        }
        window.currentUploadedPhoto = blob;
        if (window.currentPhotoPreviewUrl) URL.revokeObjectURL(window.currentPhotoPreviewUrl);
        window.currentPhotoPreviewUrl = URL.createObjectURL(blob);
        if (photoPreviewThumb) {
          photoPreviewThumb.style.backgroundImage = `url('${window.currentPhotoPreviewUrl}')`;
          photoPreviewThumb.innerHTML = '';
        }
        closePhotoCropper();
        if (photoInput) photoInput.value = '';
      }, 'image/jpeg', quality);
      saveCroppedPhoto(0.85);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && photoCropModal?.classList.contains('is-open')) {
      closePhotoCropper();
      if (photoInput) photoInput.value = '';
    }
  });

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      if (memberForm) memberForm.reset();
      closePhotoCropper();
      updateLocationDropdowns(currentLanguage, '', '');
      window.currentUploadedPhoto = null;
      if (photoPreviewThumb) {
        photoPreviewThumb.style.backgroundImage = '';
        photoPreviewThumb.innerHTML = `<span class="thumb-empty-txt">${getLanguageText('photo_preview_txt')}</span>`;
      }
    });
  }

  if (memberForm) {
    memberForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('mName').value.trim();
      const phone = document.getElementById('mPhone').value.trim();
      const stateName = stateSelect.value;
      const stateRecord = getIndianState(stateName);
      const district = districtSelect.value;
      const constituency = document.getElementById('mConstituency').value.trim();
      const bloodGroup = document.getElementById('mBlood').value;
      const email = document.getElementById('mEmail').value.trim().toLowerCase();
      const address = document.getElementById('mAddress').value.trim();

      const cleanPhone = phone.replace(/\D/g, '');
      if (cleanPhone.length !== 10) {
        alert(getLanguageText('error_invalid_phone'));
        return;
      }

      if (!stateRecord || !stateRecord.districts.some((item) => item.name === district)) {
        alert(getLanguageText('error_select_location'));
        return;
      }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert(getLanguageText('error_invalid_email'));
        return;
      }
      if (!document.getElementById('memberConsent')?.checked) {
        alert(getLanguageText('error_consent_required'));
        return;
      }

      pendingRegistration = {
        name,
        phone: cleanPhone,
        state: stateRecord.name,
        state_code: stateRecord.code,
        district,
        constituency,
        blood_group: bloodGroup,
        email,
        address
      };
      if (isEdit && currentMember?.stateCode) {
        pendingRegistration.state_code = currentMember.stateCode;
      }

      const regOtpModal = document.getElementById('regOtpModal');
      const regOtpEmailDisplay = document.getElementById('regOtpEmailDisplay');
      const regOtpCodeInput = document.getElementById('regOtpCodeInput');
      const regOtpResendBtn = document.getElementById('regOtpResendBtn');

      try {
        if (!window.sb) {
          alert(getLanguageText('error_supabase_unconfigured'));
          return;
        }
        const { data: sessionData, error: sessionError } = await window.sb.auth.getSession();
        if (sessionError) throw sessionError;
        const session = sessionData.session;

        if (isEdit) {
          if (!session?.user?.id || !currentMember) {
            window.location.href = 'login.html';
            return;
          }
          await saveRegistrationMember(session, true);
          return;
        }

        if (session?.user?.id && (session.user.email || '').toLowerCase() === email) {
          const existing = await loadCurrentMember(session);
          await saveRegistrationMember(session, Boolean(existing));
          return;
        }

        if (regOtpModal) {
          const sent = await sendEmailOtp(email);
          if (!sent) return;
          if (regOtpEmailDisplay) regOtpEmailDisplay.textContent = email;
          if (regOtpCodeInput) regOtpCodeInput.value = '';
          regOtpModal.classList.add('is-open');
          regOtpModal.setAttribute('aria-hidden', 'false');
          startOtpCooldown(regOtpResendBtn);
          regOtpCodeInput?.focus();
          return;
        }

        window.location.href = 'login.html';
      } catch (error) {
        showSupabaseError(error, 'Could not save your member details. Please try again.');
      }
    });
  }

  const regOtpModal = document.getElementById('regOtpModal');
  const regOtpForm = document.getElementById('regOtpForm');
  const regOtpCodeInput = document.getElementById('regOtpCodeInput');
  const regOtpCancelBtn = document.getElementById('regOtpCancelBtn');
  const regOtpResendBtn = document.getElementById('regOtpResendBtn');

  function closeRegOtpModal() {
    if (!regOtpModal) return;
    regOtpModal.classList.remove('is-open');
    regOtpModal.setAttribute('aria-hidden', 'true');
  }

  if (regOtpCancelBtn) {
    regOtpCancelBtn.addEventListener('click', closeRegOtpModal);
  }
  if (regOtpModal) {
    regOtpModal.addEventListener('click', (event) => {
      if (event.target === regOtpModal) closeRegOtpModal();
    });
  }
  if (regOtpResendBtn) {
    regOtpResendBtn.addEventListener('click', async () => {
      if (!pendingRegistration?.email) return;
      if (otpSendCount >= 5) {
        alert(getLanguageText('error_otp_limit'));
        return;
      }
      if (await sendEmailOtp(pendingRegistration.email)) {
        startOtpCooldown(regOtpResendBtn);
        alert(getLanguageText('alert_otp_resent_email'));
      }
    });
  }
  if (regOtpForm) {
    regOtpForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (!pendingRegistration?.email) return;
      const enteredOtp = (regOtpCodeInput?.value || '').trim();
      if (!/^\d{6}$/.test(enteredOtp)) {
        alert(getLanguageText('error_otp_invalid_length'));
        return;
      }
      const verifyBtn = document.getElementById('regOtpVerifyBtn');
      if (verifyBtn) verifyBtn.disabled = true;
      try {
        const { data, error } = await window.sb.auth.verifyOtp({
          email: pendingRegistration.email,
          token: enteredOtp,
          type: 'email'
        });
        if (error) {
          showSupabaseError(error, getLanguageText('error_otp_verify_failed'));
          return;
        }
        closeRegOtpModal();
        const existing = await loadCurrentMember(data.session);
        await saveRegistrationMember(data.session, Boolean(existing));
      } catch (verifyError) {
        showSupabaseError(verifyError, 'Could not verify your email and save your membership.');
      } finally {
        if (verifyBtn) verifyBtn.disabled = false;
      }
    });
  }
}

async function saveRegistrationMember(session, isEdit) {
  if (!session?.user?.id || !pendingRegistration) {
    alert('Your verified session is missing. Please sign in again.');
    window.location.href = 'login.html';
    return;
  }
  if ((session.user.email || '').toLowerCase() !== pendingRegistration.email.toLowerCase()) {
    alert(getLanguageText('error_email_mismatch'));
    return;
  }
  const memberData = { ...pendingRegistration };
  let photoPath = currentMember?.photoPath || null;
  if (window.currentUploadedPhoto instanceof Blob) {
    photoPath = `${session.user.id}/photo.jpg`;
    const { error: uploadError } = await window.sb.storage
      .from('member-photos')
      .upload(photoPath, window.currentUploadedPhoto, {
        upsert: true,
        contentType: 'image/jpeg'
      });
    if (uploadError) throw uploadError;
  }
  if (photoPath) memberData.photo_path = photoPath;

  let result;
  if (isEdit) {
    const { email, ...editableData } = memberData;
    result = await window.sb
      .from('members')
      .update({ ...editableData, updated_at: new Date().toISOString() })
      .eq('auth_user_id', session.user.id)
      .select('*')
      .single();
  } else {
    result = await window.sb
      .from('members')
      .insert({
        ...memberData,
        auth_user_id: session.user.id
      })
      .select('*')
      .single();
  }
  if (result.error) throw result.error;
  currentSession = session;
  currentMember = memberFromRow(result.data);
  if (currentMember.photoPath) {
    signedPhotoCache.delete(currentMember.photoPath);
    currentMember.photoUrl = await getSignedMemberPhotoUrl(currentMember.photoPath);
  }
  alert(getLanguageText(isEdit ? 'success_member_updated' : 'success_member_created'));
  window.location.href = 'card.html';
}

// Setup Profile Dashboard Action Buttons
function setupProfileDashboardActions() {
  const dashEditBtn = document.getElementById('dashEditBtn');
  const dashNewRegBtn = document.getElementById('dashNewRegBtn');
  const dashLogoutBtn = document.getElementById('dashLogoutBtn');

  if (dashEditBtn) {
    dashEditBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'register.html?edit=1';
    });
  }

  if (dashNewRegBtn) {
    dashNewRegBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'register.html';
    });
  }

  if (dashLogoutBtn) {
    dashLogoutBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      sessionStorage.removeItem('aiypDirectMemberCard');
      if (!window.sb) {
        alert(getLanguageText('error_supabase_unconfigured'));
        return;
      }
      const { error } = await window.sb.auth.signOut();
      if (error) {
        showSupabaseError(error, 'Could not sign out. Please try again.');
        return;
      }
      alert(getLanguageText('alert_logout'));
      window.location.href = 'login.html';
    });
  }
}

// Universal Round Rect Helper
function drawRoundRect(ctx, x, y, w, h, r) {
  if (w < 2 * r) r = w / 2;
  if (h < 2 * r) r = h / 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Render Front Mini Barcode Helper
function renderMiniBarcodeCanvas(canvas, codeStr) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#111827';
  let x = 4;
  for (let i = 0; i < codeStr.length; i++) {
    const c = codeStr.charCodeAt(i);
    const w = (c % 2) + 1;
    ctx.fillRect(x, 2, w, canvas.height - 4);
    x += w + 2;
    if (x >= canvas.width - 4) break;
  }
}

// Generate HD Front Card Canvas with AIYP Party Flag Layout
function generateCardFrontCanvas(member, lang, onReady) {
  const cardDict = { ...translations.en, ...(translations[lang] || {}) };
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 760;
  const ctx = canvas.getContext('2d');

  // 1. Card Base Background & Gold Edge
  ctx.fillStyle = '#FFFFFF';
  drawRoundRect(ctx, 4, 4, 1192, 752, 24);
  ctx.fill();
  ctx.strokeStyle = '#FCC006';
  ctx.lineWidth = 4;
  drawRoundRect(ctx, 4, 4, 1192, 752, 24);
  ctx.stroke();

  // 2. Top Flag Band: Golden Yellow Banner with Red Accent Line
  const headerGrad = ctx.createLinearGradient(0, 4, 0, 140);
  headerGrad.addColorStop(0, '#FFCE00');
  headerGrad.addColorStop(0.5, '#FCC006');
  headerGrad.addColorStop(1, '#E6AC00');
  ctx.fillStyle = headerGrad;
  ctx.save();
  drawRoundRect(ctx, 4, 4, 1192, 136, 24);
  ctx.fill();
  ctx.restore();

  // Red Dividing Accent Line (Flag separator)
  ctx.fillStyle = '#D71920';
  ctx.fillRect(4, 136, 1192, 4);

  // Party Name in Deep Royal Crimson Red with subtle white bevel shadow
  ctx.save();
  ctx.shadowColor = 'rgba(255, 255, 255, 0.7)';
  ctx.shadowOffsetY = 2;
  ctx.shadowBlur = 4;
  ctx.fillStyle = '#8D0F1D';
  ctx.font = 'bold 42px "Inter", "Noto Sans Tamil", "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(cardDict.card_party_title, 600, 64, 960);
  ctx.restore();

  // Slogan Underneath in Deep Crimson-Charcoal
  ctx.fillStyle = '#2D050B';
  ctx.font = 'bold 21px "Inter", "Noto Sans Tamil", "Arial", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(cardDict.card_party_slogan, 600, 110, 960);

  // 3. Centered Pill Badge with Red Border
  ctx.fillStyle = '#FFFFFF';
  drawRoundRect(ctx, 450, 154, 300, 38, 19);
  ctx.fill();
  ctx.strokeStyle = '#D71920';
  ctx.lineWidth = 2.5;
  drawRoundRect(ctx, 450, 154, 300, 38, 19);
  ctx.stroke();

  ctx.fillStyle = '#8D0F1D';
  ctx.font = 'bold 18px "Inter", "Noto Sans Tamil", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(cardDict.card_type_tag, 600, 173, 270);

  // 4. Left Column: Member Photo Frame (Middle White Band)
  const photoX = 60, photoY = 210, photoW = 200, photoH = 240;
  ctx.fillStyle = '#F8FAFC';
  drawRoundRect(ctx, photoX, photoY, photoW, photoH, 12);
  ctx.fill();
  ctx.strokeStyle = '#8D0F1D';
  ctx.lineWidth = 3.5;
  drawRoundRect(ctx, photoX, photoY, photoW, photoH, 12);
  ctx.stroke();

  // Mini Barcode Box below Member Photo
  const bcodeX = 60, bcodeY = 465, bcodeW = 200, bcodeH = 75;
  ctx.fillStyle = '#FFFFFF';
  drawRoundRect(ctx, bcodeX, bcodeY, bcodeW, bcodeH, 8);
  ctx.fill();
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1.5;
  drawRoundRect(ctx, bcodeX, bcodeY, bcodeW, bcodeH, 8);
  ctx.stroke();

  // Draw barcode lines
  const bStr = member.memberId || '-';
  let curX = bcodeX + 15;
  ctx.fillStyle = '#111827';
  for (let i = 0; i < bStr.length; i++) {
    const code = bStr.charCodeAt(i);
    const bw = (code % 3) + 1;
    ctx.fillRect(curX, bcodeY + 10, bw, 32);
    curX += bw + 2;
    if (curX > bcodeX + bcodeW - 15) break;
  }
  ctx.fillStyle = '#1F2937';
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(bStr, bcodeX + bcodeW / 2, bcodeY + 60);

  // Verified Badge
  ctx.fillStyle = '#15803D';
  drawRoundRect(ctx, 60, 555, 200, 32, 16);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 14px "Inter", "Noto Sans Tamil", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(cardDict.badge_verified, 160, 571, 180);

  // 5. Center Column: Aligned Details Table
  // Calculate Deterministic Booth No
  const numPart = (member.memberId || '255').replace(/\D/g, '').slice(-3) || '255';
  const boothNo = (parseInt(numPart, 10) % 300 + 1).toString();

  function drawMemberDetails() {
    const labelX = 295;
    const colonX = 460;
    const valX = 480;
    let rowY = 225;
    const rowSpacing = 44;
    const rows = [
      [cardDict.tvk_lbl_name, (member.name || 'Member').toUpperCase()],
      [cardDict.tvk_lbl_booth, boothNo],
      [cardDict.tvk_lbl_const, member.constituency || '—'],
      [cardDict.tvk_lbl_dist, member.district || '—'],
      [cardDict.tvk_lbl_state, member.state || '—'],
      [cardDict.tvk_lbl_id, member.memberId || '-', true],
      [cardDict.tvk_lbl_blood, member.bloodGroup || '—'],
      [cardDict.tvk_lbl_phone, member.phone ? `+91 ${member.phone}` : '-']
    ];

    rows.forEach(() => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(282, rowY - 19, 520, 38);
      rowY += rowSpacing;
    });

    if (emblemImg.naturalWidth) {
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.arc(600, 400, 110, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(emblemImg, 490, 290, 220, 220);
      ctx.restore();
    }

    rowY = 225;
    rows.forEach(([label, value, isHighlight]) => {
      ctx.fillStyle = '#374151';
      ctx.font = 'bold 21px "Noto Sans Tamil", "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, labelX, rowY, 160);

      ctx.fillStyle = '#111827';
      ctx.fillText(':', colonX, rowY);

      ctx.fillStyle = isHighlight ? '#8D0F1D' : '#0F172A';
      ctx.font = isHighlight ? '900 22px monospace' : '800 22px "Noto Sans Tamil", "Inter", sans-serif';
      ctx.fillText(value, valX, rowY, 315);

      rowY += rowSpacing;
    });
  }

  // 6. Right Column: Leader Gandhi Ramesh. P Photo & Signature (Getha Presentation - No Yellow Round)
  const leaderBoxX = 820, leaderBoxY = 195, leaderBoxW = 350, leaderBoxH = 430;

  function drawLeaderSignature() {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(15, 23, 42, 0.9)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 1;
    ctx.font = 'italic bold 28px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('G. Ramesh', leaderBoxX + leaderBoxW / 2, leaderBoxY + leaderBoxH - 32);

    ctx.fillStyle = '#FFF5CC';
    ctx.font = 'bold 13px "Inter", "Noto Sans Tamil", sans-serif';
    ctx.fillText(cardDict.leader_kicker, leaderBoxX + leaderBoxW / 2, leaderBoxY + leaderBoxH - 2, 300);
    ctx.restore();
  }

  function drawFooterRibbon() {
    // 7. Bottom Flag Band: Golden Yellow with Red Accent Line
    ctx.fillStyle = '#D71920';
    ctx.fillRect(4, 672, 1192, 4);

    const footGrad = ctx.createLinearGradient(0, 676, 0, 756);
    footGrad.addColorStop(0, '#E6AC00');
    footGrad.addColorStop(0.5, '#FCC006');
    footGrad.addColorStop(1, '#FFCE00');
    ctx.fillStyle = footGrad;
    ctx.save();
    drawRoundRect(ctx, 4, 676, 1192, 80, 24);
    ctx.fill();
    ctx.restore();

    // Center Red Flag Emblem Accent Dot
    ctx.fillStyle = '#D71920';
    ctx.beginPath();
    ctx.arc(600, 674, 6, 0, Math.PI * 2);
    ctx.fill();

    // Social Media Icons (Left)
    ctx.fillStyle = '#1A0A0E';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('𝕏  📷  ⓕ  ▶  @aiyp_official', 40, 718);

    // HQ Address (Center)
    ctx.fillStyle = '#2D050B';
    ctx.font = 'bold 14px "Inter", "Noto Sans Tamil", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      cardDict.tvk_hq_addr,
      600,
      718,
      540
    );

    // Helpline (Right) in Red Badge
    ctx.fillStyle = '#FFFFFF';
    drawRoundRect(ctx, 920, 700, 240, 34, 8);
    ctx.fill();
    ctx.strokeStyle = '#D71920';
    ctx.lineWidth = 1.5;
    drawRoundRect(ctx, 920, 700, 240, 34, 8);
    ctx.stroke();

    ctx.fillStyle = '#8D0F1D';
    ctx.font = 'bold 16px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('HELPLINE: 1800-425-2029', 1040, 717);
  }

  // Preload and Render Assets: Party Emblem, Watermark, Leader & Member Photo
  const emblemImg = new Image();

  const leaderImg = new Image();
  const siteImages = getStoredSiteImages();
  const emblemSrc = siteImages.partyLogo || 'assets/aiyp_handshake_logo.png';
  const leaderSrc = siteImages.leaderPhoto || 'assets/leader_gandhi_ramesh_cutout.png';

  function setCanvasImageSource(image, source) {
    image.crossOrigin = 'anonymous';
    image.src = source;
  }

  function loadCardAsset(image, primarySource, fallbackSource, complete) {
    let completed = false;
    const finish = () => {
      if (completed) return;
      completed = true;
      complete();
    };
    image.onload = finish;
    image.onerror = () => {
      if (fallbackSource && image.src !== new URL(fallbackSource, window.location.href).href) {
        image.removeAttribute('crossorigin');
        image.onload = finish;
        image.onerror = finish;
        image.src = fallbackSource;
        return;
      }
      finish();
    };
    setCanvasImageSource(image, primarySource || fallbackSource);
  }

  let loadedCount = 0;
  const totalAssets = 2;

  function onAssetsLoaded() {
    // 1. Draw Red Handshake Emblem on Top Left Banner (inside Gold Ring)
    ctx.save();
    if (emblemImg.naturalWidth) {
      ctx.beginPath();
      ctx.arc(95, 70, 44, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(emblemImg, 51, 26, 88, 88);
      ctx.restore();

      ctx.strokeStyle = '#D71920';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(95, 70, 44, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.restore();
    }

    // Keep the leader portrait behind the member details so the data remains readable.
    if (leaderImg.naturalWidth) {
      ctx.save();
      drawRoundRect(ctx, leaderBoxX, leaderBoxY, leaderBoxW, leaderBoxH - 55, 18);
      ctx.clip();
      ctx.globalAlpha = 1;
      const portraitWidth = leaderBoxW;
      const portraitHeight = leaderBoxH - 55;
      const scale = Math.max(
        portraitWidth / leaderImg.naturalWidth,
        portraitHeight / leaderImg.naturalHeight
      );
      const sourceWidth = portraitWidth / scale;
      const sourceHeight = portraitHeight / scale;
      const sourceX = (leaderImg.naturalWidth - sourceWidth) / 2;
      const sourceY = (leaderImg.naturalHeight - sourceHeight) / 2;
      ctx.drawImage(
        leaderImg,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        leaderBoxX,
        leaderBoxY,
        portraitWidth,
        portraitHeight
      );
      ctx.restore();
    }

    drawMemberDetails();
    drawLeaderSignature();
    drawFooterRibbon();
    renderMemberPhotoAndFinish();
  }

  function assetReady() {
    loadedCount++;
    if (loadedCount >= totalAssets) {
      onAssetsLoaded();
    }
  }

  loadCardAsset(
    emblemImg,
    emblemSrc,
    'assets/aiyp_handshake_logo.png',
    assetReady
  );
  loadCardAsset(
    leaderImg,
    leaderSrc,
    'assets/leader_gandhi_ramesh_cutout.png',
    assetReady
  );

  function renderMemberPhotoAndFinish() {
    if (member.photoUrl) {
      const mImg = new Image();
      mImg.onload = () => {
        ctx.save();
        drawRoundRect(ctx, photoX, photoY, photoW, photoH, 12);
        ctx.clip();
        ctx.drawImage(mImg, photoX, photoY, photoW, photoH);
        ctx.restore();

        ctx.strokeStyle = '#8D0F1D';
        ctx.lineWidth = 3.5;
        drawRoundRect(ctx, photoX, photoY, photoW, photoH, 12);
        ctx.stroke();

        onReady(canvas);
      };
      mImg.onerror = () => {
        drawDefaultAvatarFallback();
        onReady(canvas);
      };
      setCanvasImageSource(mImg, member.photoUrl);
    } else {
      drawDefaultAvatarFallback();
      onReady(canvas);
    }
  }

  function drawDefaultAvatarFallback() {
    ctx.fillStyle = '#FFEAA7';
    drawRoundRect(ctx, photoX, photoY, photoW, photoH, 12);
    ctx.fill();
    ctx.strokeStyle = '#FCC006';
    ctx.lineWidth = 3.5;
    drawRoundRect(ctx, photoX, photoY, photoW, photoH, 12);
    ctx.stroke();

    ctx.fillStyle = '#8D0F1D';
    ctx.font = '900 48px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('AIYP', photoX + photoW / 2, photoY + 100);
    ctx.font = 'bold 18px "Inter", "Noto Sans Tamil", sans-serif';
    ctx.fillText(lang === 'ta' ? 'உறுப்பினர்' : 'MEMBER', photoX + photoW / 2, photoY + 160);
  }
}

// Export the same back-side card shown in the live preview.
function generateCardBackCanvas(onReady) {
  const sourceCard = document.getElementById('tvkCardBack');
  if (!sourceCard || typeof html2canvas !== 'function') {
    throw new Error('The membership card back preview is missing.');
  }

  const sourceBounds = sourceCard.getBoundingClientRect();
  const previewWidth = Math.max(1, Math.round(sourceBounds.width));
  const previewHeight = Math.max(1, Math.round(sourceBounds.height));
  const clone = sourceCard.cloneNode(true);
  const sourceCanvases = sourceCard.querySelectorAll('canvas');
  const clonedCanvases = clone.querySelectorAll('canvas');
  sourceCanvases.forEach((sourceCanvas, index) => {
    const clonedCanvas = clonedCanvases[index];
    if (!clonedCanvas) return;
    const bounds = sourceCanvas.getBoundingClientRect();
    const image = document.createElement('img');
    image.src = sourceCanvas.toDataURL('image/png');
    image.alt = '';
    image.style.cssText = `display:block;width:${bounds.width}px;height:${bounds.height}px;`;
    clonedCanvas.replaceWith(image);
  });
  clone.style.cssText += `;position:relative;inset:auto;transform:none;-webkit-transform:none;display:flex;visibility:visible;opacity:1;width:${previewWidth}px;height:${previewHeight}px;min-height:0;max-height:none;flex:none;backface-visibility:visible;-webkit-backface-visibility:visible;`;
  const captureStage = document.createElement('div');
  captureStage.style.cssText = 'position:fixed;left:0;top:0;z-index:-1;pointer-events:none;';
  captureStage.appendChild(clone);
  document.body.appendChild(captureStage);

  html2canvas(clone, {
    backgroundColor: null,
    scale: 1200 / previewWidth,
    width: previewWidth,
    height: previewHeight,
    useCORS: true,
    allowTaint: false,
    logging: false
  }).then((canvas) => {
    captureStage.remove();
    onReady(canvas);
  }).catch((error) => {
    captureStage.remove();
    console.error('Unable to render the card back preview for download.', error);
    alert(getLanguageText('error_card_download'));
  });
}

function triggerFileDownload(url, filename) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function createCombinedCardCanvas(front, back) {
  const canvas = document.createElement('canvas');
  canvas.width = front.width + back.width;
  canvas.height = Math.max(front.height, back.height);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(front, 0, 0);
  ctx.drawImage(back, front.width, 0);
  return canvas;
}

function createCardPdfBlob(canvases) {
  const encoder = new TextEncoder();
  const pages = canvases.map((canvas) => {
    const dataUrl = canvas.toDataURL('image/jpeg', 0.94);
    const binary = atob(dataUrl.slice(dataUrl.indexOf(',') + 1));
    const imageBytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    return { imageBytes, width: canvas.width, height: canvas.height };
  });
  const objects = new Array(3 + pages.length * 3);
  const pageIds = pages.map((_, index) => 3 + index * 3);
  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[2] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`;

  pages.forEach((page, index) => {
    const pageId = pageIds[index];
    const contentId = pageId + 1;
    const imageId = pageId + 2;
    const content = `q\n${page.width} 0 0 ${page.height} 0 0 cm\n/Im0 Do\nQ`;
    const contentLength = encoder.encode(content).length;
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${page.width} ${page.height}] /Resources << /XObject << /Im0 ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`;
    objects[contentId] = `<< /Length ${contentLength} >>\nstream\n${content}\nendstream`;
    objects[imageId] = {
      imageBytes: page.imageBytes,
      header: `<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.imageBytes.length} >>\nstream\n`,
      footer: '\nendstream'
    };
  });

  const chunks = [encoder.encode('%PDF-1.4\n')];
  const offsets = [0];
  let byteLength = chunks[0].length;
  objects.forEach((object, index) => {
    if (index === 0) return;
    offsets[index] = byteLength;
    const objectHeader = encoder.encode(`${index} 0 obj\n`);
    const objectContent = typeof object === 'string'
      ? [encoder.encode(object)]
      : [encoder.encode(object.header), object.imageBytes, encoder.encode(object.footer)];
    const objectFooter = encoder.encode('\nendobj\n');
    chunks.push(objectHeader, ...objectContent, objectFooter);
    byteLength += objectHeader.length + objectContent.reduce((sum, chunk) => sum + chunk.length, 0) + objectFooter.length;
  });
  const xrefOffset = byteLength;
  let xref = `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id++) {
    xref += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  }
  const trailer = `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  chunks.push(encoder.encode(xref), encoder.encode(trailer));
  return new Blob(chunks, { type: 'application/pdf' });
}

function downloadCardCanvases(canvases, format, filenameBase) {
  try {
    const canvas = canvases.length === 1 ? canvases[0] : createCombinedCardCanvas(canvases[0], canvases[1]);
    if (format === 'pdf') {
      const blob = createCardPdfBlob(canvases);
      const url = URL.createObjectURL(blob);
      triggerFileDownload(url, `${filenameBase}.pdf`);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return;
    }

    const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const extension = format === 'jpg' ? 'jpg' : 'png';
    triggerFileDownload(canvas.toDataURL(mimeType, format === 'jpg' ? 0.94 : undefined), `${filenameBase}.${extension}`);
  } catch (error) {
    console.error('Unable to generate the membership card download.', error);
    alert(getLanguageText('error_card_download'));
  }
}

function prepareCardDownloadCanvases() {
  const btnDownloadCard = document.getElementById('btnDownloadCard');
  const btnDownloadBackCard = document.getElementById('btnDownloadBackCard');
  const btnDownloadDoubleCard = document.getElementById('btnDownloadDoubleCard');
  if (!btnDownloadCard || !btnDownloadBackCard || !btnDownloadDoubleCard) return;

  const renderVersion = ++cardCanvasRenderVersion;
  preparedCardCanvases = { front: null, back: null };
  [btnDownloadCard, btnDownloadBackCard, btnDownloadDoubleCard].forEach((button) => {
    button.disabled = true;
    const label = button.querySelector('span');
    if (label) label.textContent = getLanguageText('card_prepare_download');
  });

  generateCardFrontCanvas(currentMember, currentLanguage, (canvas) => {
    if (renderVersion !== cardCanvasRenderVersion) return;
    preparedCardCanvases.front = canvas;
    btnDownloadCard.disabled = false;
    updateCardExportUiLanguage(currentLanguage);
    if (preparedCardCanvases.back) {
      btnDownloadDoubleCard.disabled = false;
      updateCardExportUiLanguage(currentLanguage);
    }
  });

  generateCardBackCanvas((canvas) => {
    if (renderVersion !== cardCanvasRenderVersion) return;
    preparedCardCanvases.back = canvas;
    btnDownloadBackCard.disabled = false;
    updateCardExportUiLanguage(currentLanguage);
    if (preparedCardCanvases.front) {
      btnDownloadDoubleCard.disabled = false;
      updateCardExportUiLanguage(currentLanguage);
    }
  });
}

// Download HD Card (PNG Canvas) & Print PDF
function setupCardDownloadAndPrint() {
  const btnDownloadCard = document.getElementById('btnDownloadCard');
  const btnDownloadBackCard = document.getElementById('btnDownloadBackCard');
  const btnDownloadDoubleCard = document.getElementById('btnDownloadDoubleCard');
  const btnPrintCard = document.getElementById('btnPrintCard');
  const exportModal = document.getElementById('cardExportModal');
  const exportCancel = document.getElementById('cardExportCancel');

  function openExportFormatPicker(side) {
    if (!exportModal) return;
    pendingCardExportSide = side;
    updateCardExportUiLanguage(currentLanguage);
    exportModal.classList.add('is-open');
    exportModal.setAttribute('aria-hidden', 'false');
  }

  function closeExportFormatPicker() {
    if (!exportModal) return;
    exportModal.classList.remove('is-open');
    exportModal.setAttribute('aria-hidden', 'true');
  }

  if (btnDownloadCard) {
    btnDownloadCard.addEventListener('click', () => {
      if (!preparedCardCanvases.front) return;
      openExportFormatPicker('front');
    });
  }

  if (btnDownloadBackCard) {
    btnDownloadBackCard.addEventListener('click', () => {
      if (!preparedCardCanvases.back) return;
      openExportFormatPicker('back');
    });
  }

  if (btnDownloadDoubleCard) {
    btnDownloadDoubleCard.addEventListener('click', () => {
      if (!preparedCardCanvases.front || !preparedCardCanvases.back) return;
      openExportFormatPicker('both');
    });
  }

  document.querySelectorAll('[data-export-format]').forEach((button) => {
    button.addEventListener('click', () => {
      const format = button.getAttribute('data-export-format');
      const sideCanvases = pendingCardExportSide === 'front'
        ? [preparedCardCanvases.front]
        : pendingCardExportSide === 'back'
          ? [preparedCardCanvases.back]
          : [preparedCardCanvases.front, preparedCardCanvases.back];
      if (sideCanvases.some((canvas) => !canvas)) return;
      const suffix = pendingCardExportSide === 'both'
        ? 'Both_Sides'
        : pendingCardExportSide === 'front' ? 'Front' : 'Back';
      closeExportFormatPicker();
      downloadCardCanvases(sideCanvases, format, `${currentMember.memberId || 'AIYP_Card'}_${suffix}`);
    });
  });

  if (exportCancel) exportCancel.addEventListener('click', closeExportFormatPicker);
  if (exportModal) {
    exportModal.addEventListener('click', (event) => {
      if (event.target === exportModal) closeExportFormatPicker();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && exportModal?.classList.contains('is-open')) {
      closeExportFormatPicker();
    }
  });

  if (btnPrintCard) {
    btnPrintCard.addEventListener('click', () => {
      window.print();
    });
  }
}

// Language Switcher Setup
function setupLanguageSwitcher() {
  document.querySelectorAll('#globalLangSelect').forEach((select) => {
    select.addEventListener('change', () => setLanguage(select.value));
  });

  // Also support top language switcher bar if present
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang) setLanguage(targetLang);
    });
  });
}

// Main Initialization
document.addEventListener('DOMContentLoaded', async () => {
  // 1. Initialize language, dropdowns, and UI handlers immediately so controls never block on network calls.
  setLanguage(currentLanguage);
  setupLanguageSwitcher();
  applyAdminImages();

  const portalNavBtns = document.querySelectorAll('.portal-nav-btn');
  portalNavBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-target');
      switchPortalTab(target);
    });
  });

  setupViewModeTabs();
  setupOtpVerification();
  setupRegistrationForm();
  setupProfileDashboardActions();
  setupCardDownloadAndPrint();

  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navMenu.classList.toggle('open');
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('open');
      }
    });
  }

  // 2. Load Supabase session & public settings safely in the background.
  let session = null;
  const isCardPage = Boolean(document.getElementById('cardDashboardSection'));
  if (isCardPage) {
    try {
      const directMember = JSON.parse(sessionStorage.getItem('aiypDirectMemberCard') || 'null');
      if (directMember) currentMember = directMember;
    } catch (error) {
      try { sessionStorage.removeItem('aiypDirectMemberCard'); } catch (ignore) { }
    }
  }
  if (window.sb) {
    try {
      const { data, error } = await window.sb.auth.getSession();
      if (error) throw error;
      session = data.session;
      currentSession = session;
      if (session && !currentMember) await loadCurrentMember(session);
    } catch (error) {
      console.warn('Could not verify Supabase session on page load.', error);
    }
  }

  const query = new URLSearchParams(window.location.search);
  const isEditPage = document.getElementById('memberForm')
    && (query.get('edit') === '1' || query.get('edit') === 'true');
  if (isEditPage && !currentMember) {
    window.location.href = 'login.html';
    return;
  }
  if (isCardPage && !currentMember && !session) {
    window.location.href = 'register.html';
    return;
  }

  await loadPublicSiteSettings();
  if (window.sb) {
    window.sb.auth.onAuthStateChange((event, authSession) => {
      currentSession = authSession;
      if (event === 'SIGNED_OUT' && (isCardPage || isEditPage)) {
        window.location.href = 'login.html';
      }
    });
  }

  // 3. Re-apply edit prefill & member card rendering once session data has loaded.
  if (isEditPage && currentMember) {
    if (document.getElementById('mName')) document.getElementById('mName').value = currentMember.name || '';
    if (document.getElementById('mPhone')) document.getElementById('mPhone').value = currentMember.phone || '';
    updateLocationDropdowns(currentLanguage, currentMember.state || 'Tamil Nadu', currentMember.district || '');
    if (document.getElementById('mConstituency')) document.getElementById('mConstituency').value = currentMember.constituency || '';
    if (document.getElementById('mBlood')) document.getElementById('mBlood').value = currentMember.bloodGroup || 'O+';
    if (document.getElementById('mEmail')) {
      document.getElementById('mEmail').value = currentMember.email || '';
      document.getElementById('mEmail').readOnly = true;
    }
    if (document.getElementById('mAddress')) document.getElementById('mAddress').value = currentMember.address || '';
    const photoPreviewThumb = document.getElementById('photoPreviewThumb');
    if (currentMember.photoUrl && photoPreviewThumb) {
      photoPreviewThumb.style.backgroundImage = `url('${currentMember.photoUrl}')`;
      photoPreviewThumb.innerHTML = '';
    }
    const submitBtnSpan = document.querySelector('#memberForm button[type="submit"] span');
    if (submitBtnSpan) {
      submitBtnSpan.setAttribute('data-i18n', 'btn_update_member');
      submitBtnSpan.textContent = getLanguageText('btn_update_member');
    }
  }

  updateActiveMemberDOM(currentMember);
});
