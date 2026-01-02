import { Language } from './types';

export const translations: Record<Language, any> = {
  EN: {
    greeting: { morning: "Good Morning", afternoon: "Good Afternoon", evening: "Good Evening" },
    nav: { home: "Home", chat: "Nova Chat", calm: "Calm Zone", map: "Support Map", connect: "Counselors", community: "Community", kids: "Kids Fort", data: "Insights" },
    hero: { title: "We are here to help you navigate this crisis.", subtitle: "ResiliAid connects you to mental health support and safe locations in" },
    actions: { chat: "Chat with Nova", calm: "Calm Zone", safeMe: "SAFE ME", sos: "SOS", directions: "Get Directions" },
    cards: { emergency: "Emergency Lines", community: "Community Support", communityDesc: "Join moderated groups in", findGroup: "Find Your Group" },
    elderMode: "Elder Mode",
    alert: "Active Alert",
    location: "Detected Location",
    kids: { title: "The Safe Fort", subtitle: "A special place for brave kids!", feeling: "How are you feeling today?", story: "Story Reader", music: "Sleepy Sounds", balloon: "Balloon Breath", video: "Nature Videos" },
    chat: { initial: "Hello. I am Nova. I am here to listen and support you. You can speak to me or type. How are you feeling right now?", placeholder: "Type your message..." },
    breathing: { title: "4-7-8 Grounding Breath", subtitle: "Follow the circle to calm your nervous system.", start: "Start Exercise", stop: "Stop", ready: "Ready?", inhale: "Inhale", hold: "Hold", exhale: "Exhale" },
    calm: { title: "Psychologist Approved Tools", subtitle: "Techniques used in trauma therapy and crisis counseling.", recommended: "Recommended Now", heartSync: "Heart Sync Breathing", tools: { grounding: "5-4-3-2-1 Grounding", breathing: "Color Breathing", matching: "Focus Match", tapping: "Calm Tapping", art: "Art Therapy", emotions: "Emotion Cards", safeplace: "Safe Place", bodyScan: "Body Scan" }, descriptions: { grounding: "Stop panic immediately", breathing: "Reduce heart rate", matching: "Distract from overthinking", tapping: "Release emotional stress", art: "Express hidden emotions", emotions: "Identify your feelings", safeplace: "AI Guided Visualization", bodyScan: "Release muscle tension" } },
    map: { title: "Community Support Map", subtitle: "Find the nearest safe locations, medical camps, and volunteer support teams in your area.", details: "Location Details", directions: "Get Directions", select: "Select a marker to view details.", types: { safe: "Safe Center", medical: "Medical Camp", volunteer: "Volunteer Team" } },
    community: { title: "Community Peer Support", subtitle: "Showing communities relevant to", alone: "You are not alone.", join: "Join Room", guidelines: "Community Guidelines", guidelinesText: "Be kind and respectful. Do not share personal financial details." },
    counselors: { title: "Global Professional Support", subtitle: "Connect with verified mental health experts trained in disaster response worldwide.", connect: "Connect", available: "Available Now", offline: "Offline", filter: "All Specialties" },
    impact: {
      title: "Global Mental Health Monitor",
      subtitle: "Real-time anonymized data aggregated from global chat interactions to help international aid organizations allocate psychosocial resources effectively.",
      stats: { sessions: "Active Sessions", interventions: "Crisis Interventions", stress: "Avg. Stress Level", resources: "Resources Accessed" },
      heatmap: { title: "Global Disaster Stress Heatmap", high: "High Risk", medium: "Medium", low: "Low", desc: "Based on volume of chat requests, keywords, and self-reported stress levels in the last 24 hours." },
      requests: "Requests by Region",
      sentiment: "Global Emotional Sentiment Recovery (5 Days)"
    },
    calmTools: {
        grounding: { title: "5-4-3-2-1 Grounding", instruction: "Look around you. Name", see: "Things you can SEE", touch: "Things you can TOUCH", hear: "Things you can HEAR", smell: "Things you can SMELL", taste: "Thing you can TASTE", next: "Next Step", finish: "I Feel Grounded" },
        art: { title: "Art Therapy", clear: "Clear" },
        tapping: { title: "Calm Spot Tapping", instruction: "Tap gently and say:", points: ["Karate Chop", "Eyebrow", "Side of Eye", "Under Eye", "Collarbone"], statements: ["Even though I feel stressed, I accept myself.", "This fear I feel...", "Releasing this anxiety...", "Letting it go...", "I am safe now."], next: "Next Point" },
        matching: { title: "Focus Match" },
        emotions: { title: "What am I feeling?", listen: "Listen", cards: [
            { label: 'Anxious', text: 'It is a normal response to danger. Breathe slowly through your nose. You are safe.' },
            { label: 'Numb', text: 'Your body is protecting you. Gently tap your arms to remind yourself you are here.' },
            { label: 'Angry', text: 'It is okay to be angry. Use that energy. Squeeze your fists tight, then release.' },
            { label: 'Sad', text: 'Cry if you need to. Tears release stress hormones. It helps your body heal.' }
        ] },
        safeplace: { title: "Create Your Safe Place", subtitle: "Choose a vibe. AI will narrate a guided calm visualization.", generating: "Generating your safe space...", stop: "Stop", replay: "Replay", vibes: ['Forest', 'Ocean', 'Rain', 'Starry Night'] }
    }
  },
  ES: {
    greeting: { morning: "Buenos Días", afternoon: "Buenas Tardes", evening: "Buenas Noches" },
    nav: { home: "Inicio", chat: "Chat Nova", calm: "Zona Calma", map: "Mapa Ayuda", connect: "Consejeros", community: "Comunidad", kids: "Fuerte Niños", data: "Datos" },
    hero: { title: "Estamos aquí para ayudarte a navegar esta crisis.", subtitle: "ResiliAid te conecta con apoyo de salud mental y lugares seguros en" },
    actions: { chat: "Chatear con Nova", calm: "Zona Calma", safeMe: "SALVAME", sos: "SOS", directions: "Cómo llegar" },
    cards: { emergency: "Líneas de Emergencia", community: "Apoyo Comunitario", communityDesc: "Únete a grupos en", findGroup: "Buscar Grupo" },
    elderMode: "Modo Mayor",
    alert: "Alerta Activa",
    location: "Ubicación",
    kids: { title: "El Fuerte Seguro", subtitle: "¡Un lugar especial para niños valientes!", feeling: "¿Cómo te sientes hoy?", story: "Cuentacuentos", music: "Sonidos de Sueño", balloon: "Respiración Globo", video: "Videos de Naturaleza" },
    chat: { initial: "Hola. Soy Nova. Estoy aquí para escucharte y apoyarte. Puedes hablarme o escribir. ¿Cómo te sientes ahora?", placeholder: "Escribe tu mensaje..." },
    breathing: { title: "Respiración 4-7-8", subtitle: "Sigue el círculo para calmar tu sistema nervioso.", start: "Comenzar", stop: "Parar", ready: "¿Listo?", inhale: "Inhala", hold: "Sostén", exhale: "Exhala" },
    calm: { title: "Herramientas Aprobadas", subtitle: "Técnicas utilizadas en terapia de trauma.", recommended: "Recomendado", heartSync: "Respiración Cardíaca", tools: { grounding: "Conexión 5-4-3-2-1", breathing: "Respiración Color", matching: "Parejas", tapping: "Tapping", art: "Arte Terapia", emotions: "Cartas de Emociones", safeplace: "Lugar Seguro", bodyScan: "Escaneo Corporal" }, descriptions: { grounding: "Detener pánico", breathing: "Reducir ritmo cardíaco", matching: "Distraer la mente", tapping: "Liberar estrés", art: "Expresar emociones", emotions: "Identificar sentimientos", safeplace: "Visualización Guiada", bodyScan: "Relajar músculos" } },
    map: { title: "Mapa de Apoyo", subtitle: "Encuentra lugares seguros y equipos médicos cercanos.", details: "Detalles", directions: "Direcciones", select: "Selecciona un marcador para ver detalles.", types: { safe: "Centro Seguro", medical: "Campo Médico", volunteer: "Voluntarios" } },
    community: { title: "Apoyo Comunitario", subtitle: "Mostrando comunidades relevantes para", alone: "No estás solo.", join: "Unirse", guidelines: "Guías de Comunidad", guidelinesText: "Sé amable y respetuoso. No compartas datos financieros." },
    counselors: { title: "Soporte Profesional", subtitle: "Conecta con expertos en salud mental verificados.", connect: "Conectar", available: "Disponible", offline: "Desconectado", filter: "Todas las Especialidades" },
    impact: {
      title: "Monitor Global de Salud Mental",
      subtitle: "Datos anónimos en tiempo real para ayudar a las organizaciones de ayuda a asignar recursos psicosociales de manera efectiva.",
      stats: { sessions: "Sesiones Activas", interventions: "Intervenciones Crisis", stress: "Nivel Estrés Prom.", resources: "Recursos Usados" },
      heatmap: { title: "Mapa de Calor de Estrés por Desastre", high: "Alto Riesgo", medium: "Medio", low: "Bajo", desc: "Basado en volumen de chats y niveles de estrés reportados en las últimas 24 horas." },
      requests: "Solicitudes por Región",
      sentiment: "Recuperación del Sentimiento Emocional (5 Días)"
    },
    calmTools: {
        grounding: { title: "Conexión 5-4-3-2-1", instruction: "Mira a tu alrededor. Nombra", see: "Cosas que puedes VER", touch: "Cosas que puedes TOCAR", hear: "Cosas que puedes OÍR", smell: "Cosas que puedes OLER", taste: "Cosas que puedes SABOREAR", next: "Siguiente Paso", finish: "Me Siento Conectado" },
        art: { title: "Arte Terapia", clear: "Borrar" },
        tapping: { title: "Tapping de Calma", instruction: "Toca suavemente y di:", points: ["Punto Karate", "Ceja", "Lado del Ojo", "Bajo el Ojo", "Clavícula"], statements: ["Aunque siento estrés, me acepto.", "Este miedo que siento...", "Liberando esta ansiedad...", "Dejándolo ir...", "Estoy a salvo ahora."], next: "Siguiente Punto" },
        matching: { title: "Parejas de Enfoque" },
        emotions: { title: "¿Qué estoy sintiendo?", listen: "Escuchar", cards: [
            { label: 'Ansioso', text: 'Es una respuesta normal al peligro. Respira lentamente por la nariz. Estás a salvo.' },
            { label: 'Entumecido', text: 'Tu cuerpo te protege. Toca suavemente tus brazos para recordarte que estás aquí.' },
            { label: 'Enojado', text: 'Está bien estar enojado. Usa esa energía. Aprieta los puños y luego suelta.' },
            { label: 'Triste', text: 'Llora si lo necesitas. Las lágrimas liberan hormonas del estrés. Ayuda a sanar.' }
        ] },
        safeplace: { title: "Crea Tu Lugar Seguro", subtitle: "Elige un ambiente. La IA narrará una visualización guiada.", generating: "Generando tu espacio...", stop: "Parar", replay: "Repetir", vibes: ['Bosque', 'Océano', 'Lluvia', 'Noche Estrellada'] }
    }
  },
  FR: {
    greeting: { morning: "Bonjour", afternoon: "Bon après-midi", evening: "Bonsoir" },
    nav: { home: "Accueil", chat: "Chat Nova", calm: "Zone Calme", map: "Carte Aide", connect: "Conseillers", community: "Communauté", kids: "Fort Enfants", data: "Infos" },
    hero: { title: "Nous sommes là pour vous aider à traverser cette crise.", subtitle: "ResiliAid vous connecte au soutien et lieux sûrs en" },
    actions: { chat: "Discuter avec Nova", calm: "Zone Calme", safeMe: "AIDEZ-MOI", sos: "SOS", directions: "Itinéraire" },
    cards: { emergency: "Urgences", community: "Soutien Communautaire", communityDesc: "Rejoignez des groupes à", findGroup: "Trouver un groupe" },
    elderMode: "Mode Aîné",
    alert: "Alerte Active",
    location: "Emplacement",
    kids: { title: "Le Fort Sûr", subtitle: "Un endroit spécial pour les enfants courageux !", feeling: "Comment te sens-tu aujourd'hui ?", story: "Conteur", music: "Sons du Sommeil", balloon: "Souffle Ballon", video: "Vidéos Nature" },
    chat: { initial: "Bonjour. Je suis Nova. Je suis là pour vous écouter. Vous pouvez me parler ou écrire. Comment vous sentez-vous ?", placeholder: "Tapez votre message..." },
    breathing: { title: "Respiration 4-7-8", subtitle: "Suivez le cercle pour calmer votre système nerveux.", start: "Commencer", stop: "Arrêter", ready: "Prêt ?", inhale: "Inspirez", hold: "Retenez", exhale: "Expirez" },
    calm: { title: "Outils Approuvés", subtitle: "Techniques de thérapie des traumatismes.", recommended: "Recommandé", heartSync: "Cohérence Cardiaque", tools: { grounding: "Ancrage 5-4-3-2-1", breathing: "Respiration Couleur", matching: "Jeu de Paires", tapping: "Tapping", art: "Art-Thérapie", emotions: "Cartas Émotions", safeplace: "Lieu Sûr", bodyScan: "Scanner Corporel" }, descriptions: { grounding: "Arrêter la panique", breathing: "Ralentir le cœur", matching: "Distraire l'esprit", tapping: "Libérer le stress", art: "Exprimer les émotions", emotions: "Identifier les sentiments", safeplace: "Visualisation Guidée", bodyScan: "Relâcher les muscles" } },
    map: { title: "Carte de Soutien", subtitle: "Trouvez les lieux sûrs et camps médicaux les plus proches.", details: "Détails du Lieu", directions: "Itinéraire", select: "Sélectionnez un marqueur pour voir les détails.", types: { safe: "Centre Sûr", medical: "Camp Médical", volunteer: "Bénévoles" } },
    community: { title: "Soutien par les Pairs", subtitle: "Communautés pertinentes pour", alone: "Vous n'êtes pas seul.", join: "Rejoindre", guidelines: "Règles de Communauté", guidelinesText: "Soyez gentil et respectueux." },
    counselors: { title: "Soutien Professionnel", subtitle: "Connectez-vous avec des experts en santé mentale.", connect: "Connecter", available: "Disponible", offline: "Hors ligne", filter: "Toutes Spécialités" },
    impact: {
      title: "Moniteur Mondial de Santé Mentale",
      subtitle: "Données anonymisées en temps réel pour aider les organisations d'aide internationale à allouer efficacement les ressources.",
      stats: { sessions: "Sessions Actives", interventions: "Interventions Crise", stress: "Niveau Stress Moy.", resources: "Ressources Consultées" },
      heatmap: { title: "Carte Thermique du Stress", high: "Risque Élevé", medium: "Moyen", low: "Faible", desc: "Basé sur le volume de demandes et les niveaux de stress signalés ces dernières 24h." },
      requests: "Demandes par Région",
      sentiment: "Rétablissement du Sentiment Émotionnel (5 Jours)"
    },
    calmTools: {
        grounding: { title: "Ancrage 5-4-3-2-1", instruction: "Regardez autour de vous. Nommez", see: "Choses que vous pouvez VOIR", touch: "Choses que vous pouvez TOUCHER", hear: "Choses que vous pouvez ENTENDRE", smell: "Choses que vous pouvez SENTIR", taste: "Chose que vous pouvez GOÛTER", next: "Étape Suivante", finish: "Je Me Sens Ancré" },
        art: { title: "Art-Thérapie", clear: "Effacer" },
        tapping: { title: "Tapping Apaisant", instruction: "Tapotez doucement et dites :", points: ["Tranchant de la main", "Sourcil", "Coin de l'œil", "Sous l'œil", "Clavicule"], statements: ["Même si je suis stressé, je m'accepte.", "Cette peur que je ressens...", "Je libère cette anxiété...", "Je laisse aller...", "Je suis en sécurité maintenant."], next: "Point Suivant" },
        matching: { title: "Jeu de Paires" },
        emotions: { title: "Que ressenté-je ?", listen: "Écouter", cards: [
            { label: 'Anxieux', text: 'C\'est une réponse normale au danger. Respirez lentement par le nez. Vous êtes en sécurité.' },
            { label: 'Engourdi', text: 'Votre corps vous protège. Tapotez doucement vos bras pour vous rappeler que vous êtes ici.' },
            { label: 'En Colère', text: 'Il est normal d\'être en colère. Utilisez cette énergie. Serrez les poings, puis relâchez.' },
            { label: 'Triste', text: 'Pleurez si nécessaire. Les larmes libèrent des hormones de stress. Cela aide à guérir.' }
        ] },
        safeplace: { title: "Créez Votre Lieu Sûr", subtitle: "Choisissez une ambiance. L'IA narrera une visualisation guidée.", generating: "Génération de votre espace...", stop: "Arrêter", replay: "Rejouer", vibes: ['Forêt', 'Océan', 'Pluie', 'Nuit Étoilée'] }
    }
  },
  HI: {
    greeting: { morning: "सुप्रभात", afternoon: "नमस्कार", evening: "शुभ संध्या" },
    nav: { home: "होम", chat: "नोवा चैट", calm: "शांति क्षेत्र", map: "सहायता मानचित्र", connect: "परामर्शदाता", community: "समुदाय", kids: "बच्चों का किला", data: "इनसाइट्स" },
    hero: { title: "हम इस संकट से निकलने में आपकी मदद के लिए यहाँ हैं।", subtitle: "ResiliAid आपको मानसिक स्वास्थ्य सहायता और सुरक्षित स्थानों से जोड़ता है" },
    actions: { chat: "नोवा से बात करें", calm: "शांति क्षेत्र", safeMe: "मुझे बचाओ", sos: "एसओएस", directions: "दिशा - निर्देश" },
    cards: { emergency: "आपातकालीन नंबर", community: "सामुदायिक सहायता", communityDesc: "समूहों में शामिल हों", findGroup: "अपना समूह खोजें" },
    elderMode: "बुजुर्ग मोड",
    alert: "सक्रिय चेतावनी",
    location: "स्थान",
    kids: { title: "सुरक्षित किला", subtitle: "बहादुर बच्चों के लिए एक विशेष स्थान!", feeling: "आज आप कैसा महसूस कर रहे हैं?", story: "कहानी वाचक", music: "नींद की आवाज़ें", balloon: "गुब्बारा सांस", video: "प्रकृति वीडियो" },
    chat: { initial: "नमस्ते। मैं नोवा हूँ। मैं आपकी बात सुनने और सहायता करने के लिए यहाँ हूँ। आप मुझसे बात कर सकते हैं या टाइप कर सकते हैं। आप कैसा महसूस कर रहे हैं?", placeholder: "अपना संदेश लिखें..." },
    breathing: { title: "4-7-8 श्वास व्यायाम", subtitle: "अपने तंत्रिका तंत्र को शांत करने के लिए वृत्त का अनुसरण करें।", start: "शुरू करें", stop: "रुकें", ready: "तैयार?", inhale: "सांस लें", hold: "रोकें", exhale: "सांस छोड़ें" },
    calm: { title: "मनोवैज्ञानिक उपकरण", subtitle: "आघात चिकित्सा तकनीकें।", recommended: "अनुशंसित", heartSync: "हृदय श्वास", tools: { grounding: "ग्राउंडिंग", breathing: "रंग श्वास", matching: "फोकस मैच", tapping: "टैपिंग", art: "कला चिकित्सा", emotions: "भावना कार्ड", safeplace: "सुरक्षित स्थान", bodyScan: "शरीर स्कैन" }, descriptions: { grounding: "घबराहट रोकें", breathing: "हृदय गति कम करें", matching: "ध्यान भटकाएं", tapping: "तनाव छोड़ें", art: "भावनाएं व्यक्त करें", emotions: "भावनाएं पहचानें", safeplace: "एआई विज़ुअलाइज़ेशन", bodyScan: "मांसपेशियों को आराम दें" } },
    map: { title: "सामुदायिक सहायता मानचित्र", subtitle: "निकटतम सुरक्षित स्थान और चिकित्सा शिविर खोजें।", details: "स्थान विवरण", directions: "दिशा - निर्देश", select: "विवरण देखने के लिए मार्कर चुनें।", types: { safe: "सुरक्षित केंद्र", medical: "चिकित्सा शिविर", volunteer: "स्वयंसेवक" } },
    community: { title: "सामुदायिक सहायता", subtitle: "इसके लिए प्रासंगिक समुदाय", alone: "आप अकेले नहीं हैं।", join: "शामिल हों", guidelines: "दिशानिर्देश", guidelinesText: "दयालु और सम्मानजनक बनें।" },
    counselors: { title: "पेशेवर सहायता", subtitle: "सत्यापित मानसिक स्वास्थ्य विशेषज्ञों से जुड़ें।", connect: "जुड़ें", available: "उपलब्ध", offline: "ऑफ़लाइन", filter: "सभी विशेषताएँ" },
    impact: {
      title: "वैश्विक मानसिक स्वास्थ्य निगरानी",
      subtitle: "अंतरराष्ट्रीय सहायता संगठनों को मनोसामाजिक संसाधनों को प्रभावी ढंग से आवंटित करने में मदद करने के लिए वैश्विक चैट इंटरैक्शन से वास्तविक समय का अज्ञात डेटा।",
      stats: { sessions: "सक्रिय सत्र", interventions: "संकट हस्तक्षेप", stress: "औसत तनाव स्तर", resources: "संसाधन एक्सेस किए गए" },
      heatmap: { title: "वैश्विक आपदा तनाव हीटमैप", high: "उच्च जोखिम", medium: "मध्यम", low: "कम", desc: "चैट अनुरोधों की मात्रा और पिछले 24 घंटों में स्व-रिपोर्ट किए गए तनाव स्तरों पर आधारित।" },
      requests: "क्षेत्र के अनुसार अनुरोध",
      sentiment: "वैश्विक भावनात्मक भावना रिकवरी (5 दिन)"
    },
    calmTools: {
        grounding: { title: "5-4-3-2-1 ग्राउंडिंग", instruction: "अपने चारों ओर देखो। नाम बताएं", see: "चीजें जो आप देख सकते हैं", touch: "चीजें जो आप छू सकते हैं", hear: "चीजें जो आप सुन सकते हैं", smell: "चीजें जो आप सूंघ सकते हैं", taste: "चीज जो आप स्वाद ले सकते हैं", next: "अगला कदम", finish: "मुझे शांति महसूस हो रही है" },
        art: { title: "कला चिकित्सा", clear: "साफ़ करें" },
        tapping: { title: "काल्म टैपिंग", instruction: "हल्के से टैप करें और कहें:", points: ["कराटे चॉप", "भौंह", "आंख के पास", "आंख के नीचे", "हंसली"], statements: ["भले ही मैं तनाव महसूस कर रहा हूँ, मैं खुद को स्वीकार करता हूँ।", "यह डर जो मैं महसूस कर रहा हूँ...", "इस चिंता को छोड़ रहा हूँ...", "इसे जाने दो...", "मैं अब सुरक्षित हूँ।"], next: "अगला बिंदु" },
        matching: { title: "फोकस मैच" },
        emotions: { title: "मैं कैसा महसूस कर रहा हूँ?", listen: " सुनें", cards: [
            { label: 'चिंतित', text: 'यह खतरे की सामान्य प्रतिक्रिया है। अपनी नाक से धीरे-धीरे सांस लें। आप सुरक्षित हैं।' },
            { label: 'सुन्न', text: 'आपका शरीर आपकी रक्षा कर रहा है। अपनी बाहों को थपथपाएं ताकि याद रहे कि आप यहाँ हैं।' },
            { label: 'गुस्सा', text: 'गुस्सा होना ठीक है। उस ऊर्जा का प्रयोग करें। अपनी मुट्ठियों को कस लें, फिर छोड़ दें।' },
            { label: 'उदास', text: 'अगर जरूरत हो तो रोएं। आंसू तनाव हार्मोन छोड़ते हैं। यह शरीर को ठीक करने में मदद करता है।' }
        ] },
        safeplace: { title: "अपना सुरक्षित स्थान बनाएं", subtitle: "एक माहौल चुनें। एआई एक निर्देशित शांत दृश्य सुनाएगा।", generating: "आपका सुरक्षित स्थान बना रहा है...", stop: "रुकें", replay: "फिर से चलाएं", vibes: ['जंगल', 'महासागर', 'बारिश', 'तारों भरी रात'] }
    }
  },
  AR: {
    greeting: { morning: "صباح الخير", afternoon: "مساء الخير", evening: "مساء الخير" },
    nav: { home: "الرئيسية", chat: "محادثة نوفا", calm: "منطقة الهدوء", map: "خريطة الدعم", connect: "المستشارون", community: "المجتمع", kids: "حصن الأطفال", data: "الرؤى" },
    hero: { title: "نحن هنا لمساعدتك في تجاوز هذه الأزمة.", subtitle: "ResiliAid يربطك بدعم الصحة العقلية والمواقع الآمنة في" },
    actions: { chat: "تحدث مع نوفا", calm: "منطقة الهدوء", safeMe: "أنقذني", sos: "النجدة", directions: "احصل على الاتجاهات" },
    cards: { emergency: "خطوط الطوارئ", community: "دعم المجتمع", communityDesc: "انضم إلى مجموعات في", findGroup: "اعثر على مجموعتك" },
    elderMode: "وضع كبار السن",
    alert: "تنبيه نشط",
    location: "الموقع المكتشف",
    kids: { title: "حصن الأطفال الآمن", subtitle: "مكان خاص للأطفال الشجعان!", feeling: "كيف تشعر اليوم؟", story: "قارئ القصص", music: "أصوات النوم", balloon: "تنفس البالون", video: "فيديوهات الطبيعة" },
    chat: { initial: "مرحبًا. أنا نوفا. أنا هنا للاستماع ودعمك. يمكنك التحدث إلي أو الكتابة. كيف تشعر الآن؟", placeholder: "اكتب رسالتك..." },
    breathing: { title: "تمرين التنفس 4-7-8", subtitle: "اتبع الدائرة لتهدئة جهازك العصبي.", start: "ابدأ", stop: "توقف", ready: "مستعد؟", inhale: "شهيق", hold: "إمساك", exhale: "زفير" },
    calm: { title: "أدوات معتمدة", subtitle: "تقنيات علاج الصدمات.", recommended: "موصى به", heartSync: "تنفس القلب", tools: { grounding: "تأريض", breathing: "تنفس الألوان", matching: "مطابقة التركيز", tapping: "القرع", art: "العلاج بالفن", emotions: "بطاقات المشاعر", safeplace: "المكان الآمن", bodyScan: "مسح الجسم" }, descriptions: { grounding: "أوقف الذعر", breathing: "قلل ضربات القلب", matching: "شتت انتباهك", tapping: "حرر التوتر", art: "عبر عن مشاعرك", emotions: "حدد مشاعرك", safeplace: "التخيل الموجه", bodyScan: "أرخ عضلاتك" } },
    map: { title: "خريطة الدعم", subtitle: "اعثر على أقرب المواقع الآمنة والمخيمات الطبية.", details: "تفاصيل الموقع", directions: "الاتجاهات", select: "حدد علامة لعرض التفاصيل.", types: { safe: "مركز آمن", medical: "مخيم طبي", volunteer: "متطوعون" } },
    community: { title: "دعم المجتمع", subtitle: "مجتمعات ذات صلة بـ", alone: "لست وحدك.", join: "انضم", guidelines: "إرشادات المجتمع", guidelinesText: "كن لطيفًا ومحترمًا." },
    counselors: { title: "الدعم المهني", subtitle: "تواصل مع خبراء الصحة العقلية.", connect: "تواصل", available: "متاح", offline: "غير متصل", filter: "جميع التخصصات" },
    impact: {
      title: "مراقب الصحة العقلية العالمي",
      subtitle: "بيانات مجهولة المصدر في الوقت الفعلي لمساعدة المنظمات الدولية على تخصيص الموارد النفسية بفعالية.",
      stats: { sessions: "جلسات نشطة", interventions: "تدخلات الأزمات", stress: "متوسط مستوى الإجهاد", resources: "الموارد التي تم الوصول إليها" },
      heatmap: { title: "خريطة حرارة إجهاد الكوارث", high: "خطر مرتفع", medium: "متوسط", low: "منخفض", desc: "بناءً على حجم طلبات المحادثة ومستويات الإجهاد المبلغ عنها ذاتيًا في آخر 24 ساعة." },
      requests: "الطلبات حسب المنطقة",
      sentiment: "تعافي الشعور العاطفي العالمي (5 أيام)"
    },
    calmTools: {
        grounding: { title: "تأريض 5-4-3-2-1", instruction: "انظر حولك. سمّ", see: "أشياء يمكنك رؤيتها", touch: "أشياء يمكنك لمسها", hear: "أشياء يمكنك سماعها", smell: "أشياء يمكنك شمها", taste: "شيء يمكنك تذوقه", next: "الخطوة التالية", finish: "أشعر بالهدوء" },
        art: { title: "العلاج بالفن", clear: "مسح" },
        tapping: { title: "القرع المهدئ", instruction: "انقر برفق وقل:", points: ["ضربة كاراتيه", "حاجب", "جانب العين", "تحت العين", "ترقوة"], statements: ["رغم أنني أشعر بالتوتر، إلا أنني أقبل نفسي.", "هذا الخوف الذي أشعر به...", "إطلاق هذا القلق...", "تركه يذهب...", "أنا آمن الآن."], next: "النقطة التالية" },
        matching: { title: "مطابقة التركيز" },
        emotions: { title: "ماذا أشعر؟", listen: "استمع", cards: [
            { label: 'قلق', text: 'هذه استجابة طبيعية للخطر. تنفس ببطء من أنفك. أنت آمن.' },
            { label: 'خدر', text: 'جسمك يحميك. انقر برفق على ذراعيك لتذكير نفسك بأنك هنا.' },
            { label: 'غاضب', text: 'لا بأس أن تغضب. استخدم تلك الطاقة. اضغط بقبضتيك، ثم حرر.' },
            { label: 'حزين', text: 'ابكِ إذا احتجت لذلك. الدموع تطلق هرمونات التوتر. تساعد جسمك على الشفاء.' }
        ] },
        safeplace: { title: "أنشئ مكانك الآمن", subtitle: "اختر جوًا. سيروي الذكاء الاصطناعي تصورًا موجهًا.", generating: "جاري إنشاء مساحتك...", stop: "توقف", replay: "إعادة", vibes: ['غابة', 'محيط', 'مطر', 'ليلة مرصعة بالنجوم'] }
    }
  },
  IT: {
    greeting: { morning: "Buongiorno", afternoon: "Buon pomeriggio", evening: "Buonasera" },
    nav: { home: "Home", chat: "Chat Nova", calm: "Zona Calma", map: "Mappa Supporto", connect: "Consulenti", community: "Comunità", kids: "Forte Bambini", data: "Dati" },
    hero: { title: "Siamo qui per aiutarti a superare questa crisi.", subtitle: "ResiliAid ti connette al supporto psicologico e luoghi sicuri in" },
    actions: { chat: "Parla con Nova", calm: "Zona Calma", safeMe: "SALVAMI", sos: "SOS", directions: "Indicazioni" },
    cards: { emergency: "Numeri di Emergenza", community: "Supporto Comunitario", communityDesc: "Unisciti ai gruppi in", findGroup: "Trova Gruppo" },
    elderMode: "Modalità Anziani",
    alert: "Allerta Attiva",
    location: "Posizione",
    kids: { title: "Il Forte Sicuro", subtitle: "Un posto speciale per bambini coraggiosi!", feeling: "Come ti senti oggi?", story: "Cantastorie", music: "Suoni del Sonno", balloon: "Respiro Palloncino", video: "Video Natura" },
    chat: { initial: "Ciao. Sono Nova. Sono qui per ascoltarti e supportarti. Puoi parlarmi o scrivere. Come ti senti adesso?", placeholder: "Scrivi il tuo messaggio..." },
    breathing: { title: "Respiro 4-7-8", subtitle: "Segui il cerchio per calmare il sistema nervoso.", start: "Inizia", stop: "Stop", ready: "Pronto?", inhale: "Inspira", hold: "Trattieni", exhale: "Espira" },
    calm: { title: "Strumenti Approvati", subtitle: "Tecniche usate nella terapia del trauma.", recommended: "Consigliato", heartSync: "Respiro Cuore", tools: { grounding: "Grounding", breathing: "Respiro Colore", matching: "Coppie Focus", tapping: "Tapping", art: "Arte Terapia", emotions: "Carte Emozioni", safeplace: "Posto Sicuro", bodyScan: "Scansione Corpo" }, descriptions: { grounding: "Stop panico", breathing: "Riduci battito", matching: "Distrai mente", tapping: "Rilascia stress", art: "Esprimi emozioni", emotions: "Identifica sentimenti", safeplace: "Visualizzazione AI", bodyScan: "Rilascia muscoli" } },
    map: { title: "Mappa Supporto", subtitle: "Trova luoghi sicuri e campi medici vicini.", details: "Dettagli", directions: "Indicazioni", select: "Seleziona un marker per i dettagli.", types: { safe: "Centro Sicuro", medical: "Campo Medico", volunteer: "Volontari" } },
    community: { title: "Supporto Comunitario", subtitle: "Comunità rilevanti per", alone: "Non sei solo.", join: "Unisciti", guidelines: "Linee Guida", guidelinesText: "Sii gentile e rispettoso." },
    counselors: { title: "Supporto Professionale", subtitle: "Connettiti con esperti di salute mentale.", connect: "Connetti", available: "Disponibile", offline: "Offline", filter: "Tutte le Specialità" },
    impact: {
      title: "Monitoraggio Globale Salute Mentale",
      subtitle: "Dati anonimizzati in tempo reale per aiutare le organizzazioni internazionali ad allocare risorse psicosociali efficacemente.",
      stats: { sessions: "Sessioni Attive", interventions: "Interventi Crisi", stress: "Livello Stress Medio", resources: "Risorse Accesso" },
      heatmap: { title: "Mappa Termica Stress Disastro", high: "Alto Rischio", medium: "Medio", low: "Basso", desc: "Basato sul volume di richieste chat e livelli di stress auto-riferiti nelle ultime 24 ore." },
      requests: "Richieste per Regione",
      sentiment: "Recupero Sentimento Emotivo Globale (5 Giorni)"
    },
    calmTools: {
        grounding: { title: "Grounding 5-4-3-2-1", instruction: "Guardati intorno. Nomina", see: "Cose che puoi VEDERE", touch: "Cose che puoi TOCCARE", hear: "Cose che puoi SENTIRE", smell: "Cose che puoi ODORARE", taste: "Cosa che puoi GUSTARE", next: "Prossimo Passo", finish: "Mi Sento Ancorato" },
        art: { title: "Arte Terapia", clear: "Pulisci" },
        tapping: { title: "Tapping Calmante", instruction: "Picchietta delicatamente e dì:", points: ["Taglio Mano", "Sopracciglio", "Lato Occhio", "Sotto Occhio", "Clavicola"], statements: ["Anche se mi sento stressato, mi accetto.", "Questa paura che sento...", "Rilasciando quest'ansia...", "Lasciando andare...", "Sono al sicuro ora."], next: "Prossimo Punto" },
        matching: { title: "Coppie Focus" },
        emotions: { title: "Cosa sto sentendo?", listen: "Ascolta", cards: [
            { label: 'Ansioso', text: 'È una risposta normale al pericolo. Respira lentamente dal naso. Sei al sicuro.' },
            { label: 'Intorpidito', text: 'Il tuo corpo ti sta proteggendo. Picchietta delicatamente le braccia per ricordarti che sei qui.' },
            { label: 'Arrabbiato', text: 'Va bene essere arrabbiati. Usa quell\'energia. Stringi i pugni, poi rilascia.' },
            { label: 'Triste', text: 'Piangi se necessario. Le lacrime rilasciano ormoni dello stress. Aiuta il corpo a guarire.' }
        ] },
        safeplace: { title: "Crea Il Tuo Posto Sicuro", subtitle: "Scegli un'atmosfera. L'IA narrerà una visualizzazione guidata.", generating: "Generazione spazio...", stop: "Stop", replay: "Rigioca", vibes: ['Foresta', 'Oceano', 'Pioggia', 'Notte Stellata'] }
    }
  },
  JP: {
    greeting: { morning: "おはようございます", afternoon: "こんにちは", evening: "こんばんは" },
    nav: { home: "ホーム", chat: "Novaチャット", calm: "カームゾーン", map: "支援マップ", connect: "カウンセラー", community: "コミュニティ", kids: "キッズフォート", data: "インサイト" },
    hero: { title: "私たちはあなたがこの危機を乗り越えるのを助けるためにここにいます。", subtitle: "ResiliAidは、精神的健康サポートと安全な場所にあなたをつなぎます" },
    actions: { chat: "Novaとチャット", calm: "カームゾーン", safeMe: "助けて", sos: "SOS", directions: "道順" },
    cards: { emergency: "緊急連絡先", community: "コミュニティサポート", communityDesc: "グループに参加", findGroup: "グループを探す" },
    elderMode: "高齢者モード",
    alert: "アクティブなアラート",
    location: "検出された場所",
    kids: { title: "安全な砦", subtitle: "勇敢な子供たちのための特別な場所！", feeling: "今日の気分はどう？", story: "お話", music: "眠りの音", balloon: "風船呼吸", video: "自然の動画" },
    chat: { initial: "こんにちは。Novaです。お話を聞いてサポートするためにここにいます。話しかけたり、入力したりできます。今の気分はどうですか？", placeholder: "メッセージを入力..." },
    breathing: { title: "4-7-8 呼吸法", subtitle: "円に合わせて呼吸し、神経を落ち着かせましょう。", start: "開始", stop: "停止", ready: "準備はいいですか？", inhale: "吸う", hold: "止める", exhale: "吐く" },
    calm: { title: "公認ツール", subtitle: "トラウマ療法で使用されるテクニック。", recommended: "おすすめ", heartSync: "ハート呼吸", tools: { grounding: "グラウンディング", breathing: "カラー呼吸", matching: "集中マッチ", tapping: "タッピング", art: "アートセラピー", emotions: "感情カード", safeplace: "安全な場所", bodyScan: "ボディスキャン" }, descriptions: { grounding: "パニックを止める", breathing: "心拍数を下げる", matching: "思考をそらす", tapping: "ストレス解放", art: "感情を表現", emotions: "感情を特定", safeplace: "AI誘導イメージ", bodyScan: "筋肉を緩める" } },
    map: { title: "支援マップ", subtitle: "近くの避難所や医療キャンプを探します。", details: "場所の詳細", directions: "道順", select: "マーカーを選択して詳細を表示。", types: { safe: "避難所", medical: "医療キャンプ", volunteer: "ボランティア" } },
    community: { title: "コミュニティ支援", subtitle: "関連するコミュニティ", alone: "あなたは一人ではありません。", join: "参加する", guidelines: "ガイドライン", guidelinesText: "親切で敬意を持って接しましょう。" },
    counselors: { title: "専門家のサポート", subtitle: "検証済みのメンタルヘルス専門家とつながる。", connect: "接続", available: "対応可能", offline: "オフライン", filter: "すべての専門分野" },
    impact: {
      title: "世界メンタルヘルスモニター",
      subtitle: "国際援助機関が心理社会的リソースを効果的に配分するのを支援するための、グローバルチャットインタラクションからのリアルタイム匿名データ。",
      stats: { sessions: "アクティブセッション", interventions: "危機介入", stress: "平均ストレスレベル", resources: "アクセスされたリソース" },
      heatmap: { title: "世界災害ストレスヒートマップ", high: "高リスク", medium: "中", low: "低", desc: "過去24時間のチャットリクエスト量と自己申告のストレスレベルに基づいています。" },
      requests: "地域別のリクエスト",
      sentiment: "世界的な感情回復（5日間）"
    },
    calmTools: {
        grounding: { title: "5-4-3-2-1 グラウンディング", instruction: "周りを見てください。名前を挙げてください", see: "見えるもの", touch: "触れるもの", hear: "聞こえるもの", smell: "嗅げるもの", taste: "味わえるもの", next: "次のステップ", finish: "落ち着きました" },
        art: { title: "アートセラピー", clear: "クリア" },
        tapping: { title: "カームタッピング", instruction: "優しくタップして言ってください：", points: ["空手チョップ", "眉毛", "目の横", "目の下", "鎖骨"], statements: ["ストレスを感じていても、自分を受け入れます。", "この恐怖...", "この不安を手放す...", "手放す...", "今は安全です。"], next: "次のポイント" },
        matching: { title: "フォーカスマッチ" },
        emotions: { title: "何を感じていますか？", listen: "聞く", cards: [
            { label: '不安', text: 'それは危険に対する正常な反応です。鼻からゆっくり呼吸してください。あなたは安全です。' },
            { label: '無感覚', text: 'あなたの体はあなたを守っています。腕を優しくタップして、あなたがここにいることを思い出してください。' },
            { label: '怒り', text: '怒っても大丈夫です。そのエネルギーを使ってください。拳を握りしめて、それから離します。' },
            { label: '悲しみ', text: '必要なら泣いてください。涙はストレスホルモンを放出します。体が癒えるのを助けます。' }
        ] },
        safeplace: { title: "安全な場所を作る", subtitle: "雰囲気を選んでください。AIがガイド付きの視覚化を語ります。", generating: "スペースを生成中...", stop: "停止", replay: "再生", vibes: ['森', '海', '雨', '星空'] }
    }
  }
};