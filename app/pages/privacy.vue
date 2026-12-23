<script setup lang="ts">
definePageMeta({
  isInfoPage: true,
});
</script>

<template>
  <main>
    <h2>Datenschutzerklärung</h2>

    <section>
      <p>
        Diese Datenschutzerklärung informiert Sie über die Art, den Umfang und den Zweck der Erhebung und Verwendung
        personenbezogener Daten der HTWK Pages App. Die App verarbeitet nur die zum Betrieb notwendigen und sichtbaren Daten.
        Es werden keinerlei analytische Daten erhoben. Das Hosting erfolgt über die Server des Fachschaftsrats
        Informatik & Medien der HTWK Leipzig.
      </p>
    </section>

    <section>
      <h3>Erhebung und Speicherung personenbezogener Daten sowie Art und Zweck von deren Verwendung</h3>

      <h4>Nutzung der App</h4>

      <p>Folgende personenbezogenen Daten werden gespeichert:</p>
      <ul>
        <li>Nutzername (Login Kürzel)</li>
        <li>Alle hochgeladenen Dateien</li>
      </ul>

      <p>Der Login erfolgt über den Keycloak Server der HTWK über das OpenID Connect Protokoll.</p>
      <p>Der Server der App speichert das Login Kürzel der Person, um sie später wieder zuordnen zu können.</p>
      <p>
        Die gespeicherten Daten sind ausschließlich innerhalb der App einsehbar und werden nicht mit Dritten geteilt. Es
        werden keine analytischen Daten erhoben.
      </p>

      <h4>Hosting</h4>

      <p>
        Diese App wird von den Servern des Fachschaftsrats Informatik & Medien der HTWK Leipzig gehostet. Es werden
        bestimmte technische Daten (z. B. IP-Adressen) zur Bereitstellung und Absicherung der App verarbeitet.
      </p>

      <h4>Ihre Rechte</h4>

      <ul>
        <li>
          Sie haben das Recht: gemäß Art. 15 DSGVO Auskunft über Ihre von uns verarbeiteten personenbezogenen Daten zu
          verlangen.
        </li>
        <li>
          gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger oder Vervollständigung Ihrer bei uns
          gespeicherten personenbezogenen Daten zu verlangen.
        </li>
        <li>gemäß Art. 17 DSGVO die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen.</li>
        <li>gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen.</li>
        <li>
          gemäß Art. 20 DSGVO Ihre personenbezogenen Daten, die Sie uns bereitgestellt haben, in einem strukturierten,
          gängigen und maschinenlesebaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu
          verlangen.
        </li>
        <li>gemäß Art. 77 DSGVO sich bei einer Aufsichtsbehörde zu beschweren.</li>
      </ul>

      <h4>Änderungen dieser Datenschutzrichtlinie</h4>

      <p>
        Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen
        Anforderungen entspricht oder um Änderungen der HTWK Pages App in der Datenschutzerklärung umzusetzen. Für Ihren
        erneuten Besuch gilt dann die neue Datenschutzerklärung.
      </p>
    </section>
  </main>
</template>

<style scoped>
main {
  padding-block-end: 5rem;
}
</style>
