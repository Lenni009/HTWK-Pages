---
outline: false
---

<script setup lang="ts">
import { data } from "../.vitepress/env.data";
</script>

# Datenschutzerklärung

Diese Datenschutzerklärung informiert Sie über die Art, den Umfang und den Zweck der Erhebung und Verwendung personenbezogener Daten der HTWK Pages App. Die App ist in zwei Teile gegliedert: Die Dokumentation (<a :href="data.landingpageUrl" target="_blank" rel="noreferrer">{{ data.landingpageUrl }}</a>) und das Dashboard (<a :href="data.dashboardUrl" target="_blank" rel="noreferrer">{{ data.dashboardUrl }}</a>). Das Hosting erfolgt über die Server des Fachschaftsrats Informatik & Medien der HTWK Leipzig.

## Erhebung und Speicherung personenbezogener Daten sowie Art und Zweck von deren Verwendung

### Nutzung der App

#### Dokumentation

Es werden keine personenbezogenen Daten erhoben und gespeichert. Keinerlei Daten verlassen das lokale Gerät.

#### Dashboard

Folgende personenbezogenen Daten werden gespeichert:

- Nutzername (Login Kürzel)
- Alle hochgeladenen Dateien

Der Login erfolgt über den Keycloak Server der HTWK über das OpenID Connect Protokoll.

Der Server der App speichert das Login Kürzel der Person, um sie später wieder zuordnen zu können, sowie um darauf die Pfade zu den hochgeladenen Dateien zu generieren.

Die gespeicherten Daten sind ausschließlich innerhalb der App einsehbar und werden nicht gezielt mit Dritten geteilt (die generierten URLs mit den Login Kürzeln sind öffentlich erreichbar und können damit von Dritten gesammelt werden). Es werden keine analytischen Daten erhoben.

### Hosting

Diese App wird von den Servern des Fachschaftsrats Informatik & Medien der HTWK Leipzig gehostet. Es werden bestimmte technische Daten (z. B. IP-Adressen) zur Bereitstellung und Absicherung der App verarbeitet.

### Ihre Rechte

- Sie haben das Recht: gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu verlangen.
- gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.
- gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.
- gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.
- gemäß Art. 20 DSGVO Ihre personenbezogenen Daten, die Sie uns bereitgestellt haben, in einem strukturierten, gängigen und maschinenlesebaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu verlangen.
- gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu beschweren.

### Änderungen dieser Datenschutzrichtlinie

Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht oder um Änderungen der HTWK Pages App in der Datenschutzerklärung umzusetzen. Für Ihren erneuten Besuch gilt dann die neue Datenschutzerklärung.
