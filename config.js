/**
 * Groupama Webchat Configuration
 * Configurazione avanzata per WatsonX Orchestrate Webchat
 */

// Configurazione principale del webchat
window.wxOConfiguration = {
    // ID univoci forniti da WatsonX Orchestrate
    orchestrationID: "20250430-1552-4383-00f2-8e9318aa2f1b_20250501-1821-5146-80d6-0ef0535f5342",
    hostURL: "https://eu-central-1.dl.watson-orchestrate.ibm.com",
    
    // Elemento DOM dove verrà montato il webchat
    rootElementID: "root",
    
    // Opzioni del chat
    chatOptions: {
        // ID dell'agente orchestrator
        agentId: "40e345f3-0d54-442d-9a7f-22665c987a6c",
        
        // === PERSONALIZZAZIONE UI ===
        
        // Testi personalizzati
        headerText: "Assistente Groupama",
        welcomeMessage: "Ciao! Sono l'assistente virtuale Groupama. Come posso aiutarti oggi con le tue polizze, sinistri o pagamenti?",
        placeholderText: "Scrivi il tuo messaggio...",
        
        // Colori brand Groupama
        primaryColor: "#E30613",      // Rosso Groupama
        secondaryColor: "#003366",    // Blu Groupama
        accentColor: "#E30613",       // Rosso per accenti
        backgroundColor: "#FFFFFF",   // Sfondo bianco
        
        // Font
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        
        // === COMPORTAMENTO ===
        
        // Non aprire automaticamente al caricamento
        openOnLoad: false,
        
        // Mostra il launcher (bottone chat)
        showLauncher: true,
        
        // Posizione del launcher
        launcherPosition: "bottom-right", // Opzioni: "bottom-right", "bottom-left"
        
        // Dimensioni della finestra chat
        chatWindowWidth: "400px",
        chatWindowHeight: "600px",
        
        // === FUNZIONALITÀ ===
        
        // Disabilita allegati (per sicurezza)
        enableAttachments: false,
        
        // Abilita feedback utente
        enableFeedback: true,
        
        // Mostra indicatore "sta scrivendo..."
        enableTypingIndicator: true,
        
        // Notifiche sonore
        enableSoundNotifications: false,
        
        // Mostra timestamp dei messaggi
        showTimestamps: true,
        
        // Abilita emoji
        enableEmoji: true,
        
        // === MESSAGGI PREDEFINITI ===
        
        // Suggerimenti rapidi iniziali
        quickReplies: [
            "Quali sono le mie polizze?",
            "Voglio denunciare un sinistro",
            "Ho pagamenti in scadenza?",
            "Come posso contattarvi?"
        ],
        
        // === PERSONALIZZAZIONE AVANZATA ===
        
        // Messaggi di sistema
        systemMessages: {
            connectionError: "Impossibile connettersi. Riprova tra qualche istante.",
            reconnecting: "Riconnessione in corso...",
            reconnected: "Connessione ripristinata!",
            typingIndicator: "L'assistente sta scrivendo..."
        },
        
        // Timeout (in millisecondi)
        messageTimeout: 30000, // 30 secondi
        
        // Numero massimo di messaggi nella cronologia
        maxHistoryMessages: 50,
        
        // === ANALYTICS E TRACKING ===
        
        // Abilita tracking eventi
        enableAnalytics: true,
        
        // Callback per eventi personalizzati
        onChatOpen: function() {
            console.log('📱 Chat aperta');
            // Tracking analytics
            if (typeof trackEvent === 'function') {
                trackEvent('Webchat', 'Open', 'User opened chat');
            }
        },
        
        onChatClose: function() {
            console.log('📱 Chat chiusa');
            if (typeof trackEvent === 'function') {
                trackEvent('Webchat', 'Close', 'User closed chat');
            }
        },
        
        onMessageSent: function(message) {
            console.log('📤 Messaggio inviato:', message);
            if (typeof trackEvent === 'function') {
                trackEvent('Webchat', 'MessageSent', 'User sent message');
            }
        },
        
        onMessageReceived: function(message) {
            console.log('📥 Messaggio ricevuto:', message);
        },
        
        // === ACCESSIBILITÀ ===
        
        // Supporto screen reader
        ariaLabel: "Chat assistente virtuale Groupama",
        
        // Contrasto alto per accessibilità
        highContrast: false,
        
        // === SICUREZZA ===
        
        // Sanitizza input utente
        sanitizeInput: true,
        
        // Limita lunghezza messaggi
        maxMessageLength: 1000,
        
        // === LOCALIZZAZIONE ===
        
        locale: "it-IT",
        dateFormat: "DD/MM/YYYY",
        timeFormat: "HH:mm"
    }
};

// Funzione per inizializzare il webchat
function initializeWebchat() {
    console.log('🚀 Inizializzazione WatsonX Orchestrate Webchat...');
    
    // Carica lo script del webchat
    const script = document.createElement('script');
    script.src = `${window.wxOConfiguration.hostURL}/wxochat/wxoLoader.js?embed=true`;
    
    script.addEventListener('load', function () {
        console.log('✅ Script webchat caricato');
        
        // Inizializza il webchat
        if (window.wxoLoader && typeof window.wxoLoader.init === 'function') {
            wxoLoader.init();
            console.log('✅ Webchat inizializzato con successo');
        } else {
            console.error('❌ wxoLoader non disponibile');
        }
    });
    
    script.addEventListener('error', function () {
        console.error('❌ Errore nel caricamento dello script webchat');
        
        // Mostra messaggio di errore all'utente
        if (typeof showNotification === 'function') {
            showNotification('Errore nel caricamento dell\'assistente virtuale. Riprova più tardi.', 'error');
        }
    });
    
    document.head.appendChild(script);
}

// Inizializza quando il DOM è pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWebchat);
} else {
    // DOM già caricato
    initializeWebchat();
}

// Export per uso in altri script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { wxOConfiguration: window.wxOConfiguration };
}

// Made with Bob
