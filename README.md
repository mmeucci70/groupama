# Groupama Area Clienti - Webchat Integration

Pagina web completa per l'Area Clienti Groupama con integrazione del webchat WatsonX Orchestrate.

## 📁 Struttura File

```
webchat/
├── index.html              # Pagina principale HTML
├── styles.css              # Stili CSS personalizzati
├── script.js               # JavaScript per interazioni UI
├── config.js               # Configurazione webchat (opzionale)
├── assets/
│   └── groupama-logo.svg   # Logo Groupama
└── README.md               # Questa documentazione
```

## 🚀 Quick Start

### 1. Apertura Locale

Apri semplicemente `index.html` in un browser moderno:

```bash
# Da terminale (macOS/Linux)
open index.html

# Oppure con un server locale (consigliato)
python3 -m http.server 8000
# Poi apri http://localhost:8000
```

### 2. Deploy su Server Web

Carica tutti i file su un server web (Apache, Nginx, etc.):

```bash
# Esempio con rsync
rsync -avz webchat/ user@server:/var/www/html/area-clienti/

# Oppure via FTP/SFTP
```

## 🔧 Configurazione Webchat

### Credenziali WatsonX Orchestrate

Le credenziali sono già configurate in `index.html`:

```javascript
window.wxOConfiguration = {
    orchestrationID: "20250430-1552-4383-00f2-8e9318aa2f1b_20250501-1821-5146-80d6-0ef0535f5342",
    hostURL: "https://eu-central-1.dl.watson-orchestrate.ibm.com",
    rootElementID: "root",
    chatOptions: {
        agentId: "40e345f3-0d54-442d-9a7f-22665c987a6c",
        // ... altre opzioni
    }
};
```

### Personalizzazione

#### Colori Brand

Modifica le variabili CSS in `styles.css`:

```css
:root {
    --groupama-red: #E30613;      /* Rosso principale */
    --groupama-blue: #003366;     /* Blu principale */
    --groupama-light-blue: #0066CC; /* Blu chiaro */
}
```

#### Testi Webchat

Modifica in `index.html` o `config.js`:

```javascript
chatOptions: {
    headerText: "Assistente Groupama",
    welcomeMessage: "Ciao! Come posso aiutarti?",
    placeholderText: "Scrivi il tuo messaggio..."
}
```

#### Logo

Sostituisci `assets/groupama-logo.svg` con il logo ufficiale Groupama.

## 📱 Funzionalità

### Sezioni Principali

1. **Header**: Navigazione principale con logo e menu
2. **Hero**: Sezione di benvenuto con CTA
3. **Servizi**: 6 card per i servizi principali:
   - Le Mie Polizze
   - Sinistri
   - Pagamenti
   - Documenti
   - Profilo
   - **Assistente Virtuale** (apre il webchat)
4. **Info**: Contatti e assistenza
5. **Footer**: Link utili e social

### Webchat Features

- ✅ Apertura on-demand (click su bottone)
- ✅ Launcher persistente (bottom-right)
- ✅ Colori brand personalizzati
- ✅ Messaggi di benvenuto personalizzati
- ✅ Typing indicator
- ✅ Feedback utente
- ✅ Responsive design
- ✅ Accessibilità (ARIA labels)

## 🎨 Personalizzazione Avanzata

### Opzioni Webchat Disponibili

```javascript
chatOptions: {
    // UI
    primaryColor: "#E30613",
    secondaryColor: "#003366",
    fontFamily: "...",
    
    // Comportamento
    openOnLoad: false,
    showLauncher: true,
    launcherPosition: "bottom-right",
    
    // Funzionalità
    enableAttachments: false,
    enableFeedback: true,
    enableTypingIndicator: true,
    enableSoundNotifications: false,
    
    // Messaggi
    welcomeMessage: "...",
    placeholderText: "...",
    
    // Callbacks
    onChatOpen: function() { },
    onChatClose: function() { },
    onMessageSent: function(msg) { },
    onMessageReceived: function(msg) { }
}
```

### Suggerimenti Rapidi

Aggiungi quick replies in `config.js`:

```javascript
quickReplies: [
    "Quali sono le mie polizze?",
    "Voglio denunciare un sinistro",
    "Ho pagamenti in scadenza?",
    "Come posso contattarvi?"
]
```

## 🔒 Sicurezza

### Best Practices Implementate

1. **Sanitizzazione Input**: Input utente sanitizzato
2. **Limiti Messaggi**: Max 1000 caratteri per messaggio
3. **No Attachments**: Allegati disabilitati per sicurezza
4. **HTTPS**: Usa sempre HTTPS in produzione
5. **CSP Headers**: Configura Content Security Policy

### Headers Consigliati (Server)

```nginx
# Nginx example
add_header Content-Security-Policy "default-src 'self' https://eu-central-1.dl.watson-orchestrate.ibm.com; script-src 'self' 'unsafe-inline' https://eu-central-1.dl.watson-orchestrate.ibm.com; style-src 'self' 'unsafe-inline';";
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
```

## 📊 Analytics

### Tracking Eventi

Il file `script.js` include funzioni per tracking:

```javascript
trackEvent('Webchat', 'Open', 'User opened chat');
trackEvent('Webchat', 'MessageSent', 'User sent message');
```

Integra con Google Analytics o altro:

```javascript
function trackEvent(category, action, label) {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}
```

## 🐛 Troubleshooting

### Webchat Non Si Carica

1. **Verifica Console Browser**: Apri DevTools (F12) e controlla errori
2. **Verifica Credenziali**: Controlla `orchestrationID` e `agentId`
3. **Verifica Connessione**: Testa connessione a `hostURL`
4. **CORS Issues**: Assicurati che il server permetta richieste da WXO

### Errori Comuni

#### "wxoLoader is not defined"

**Causa**: Script non caricato
**Soluzione**: Verifica connessione internet e URL hostURL

#### "Agent not found"

**Causa**: agentId errato
**Soluzione**: Verifica che l'agente sia deployato su WXO

#### Styling Non Applicato

**Causa**: CSS non caricato o path errato
**Soluzione**: Verifica path relativo di `styles.css`

## 📱 Responsive Design

La pagina è completamente responsive:

- **Desktop**: Layout a 3 colonne per servizi
- **Tablet**: Layout a 2 colonne
- **Mobile**: Layout a 1 colonna, menu hamburger

### Breakpoints

```css
@media (max-width: 768px) {
    /* Mobile styles */
}

@media (min-width: 769px) and (max-width: 1024px) {
    /* Tablet styles */
}
```

## 🌐 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ IE 11 (supporto limitato)

## 📚 Documentazione WatsonX Orchestrate

- [Webchat Overview](https://developer.watson-orchestrate.ibm.com/webchat/overview)
- [Configuration Options](https://developer.watson-orchestrate.ibm.com/webchat/configuration)
- [Customization Guide](https://developer.watson-orchestrate.ibm.com/webchat/customization)

## 🔄 Aggiornamenti

### Versione 1.0 (Corrente)

- ✅ Integrazione webchat WXO
- ✅ Design ispirato a Groupama
- ✅ 6 sezioni servizi
- ✅ Responsive design
- ✅ Personalizzazione brand

### Roadmap

- [ ] Autenticazione utente
- [ ] Dashboard personalizzata
- [ ] Integrazione API backend
- [ ] Multi-lingua (EN, FR, DE)
- [ ] Dark mode

## 📞 Supporto

Per problemi o domande:

1. Consulta questa documentazione
2. Verifica [WXO Documentation](https://developer.watson-orchestrate.ibm.com)
3. Contatta il team di sviluppo

## 📄 Licenza

Questo codice è fornito come esempio per il PoC Groupama Customer Service.

---

**Creato con ❤️ per Groupama Assicurazioni**