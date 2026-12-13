import type { Guide } from './types'

export const de: Guide[] = [
  {
    slug: 'see-who-unfollowed-you-on-instagram',
    title: 'Instagram: So siehst du, wer dir nicht zurückfolgt',
    description:
      'Instagram zeigt nicht, wer dir entfolgt hat. So listest du kostenlos alle auf, die dir nicht zurückfolgen – ohne einer App dein Passwort zu geben.',
    published: '2026-11-13',
    updated: '2026-11-30',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Instagram benachrichtigt dich nicht, wenn dir jemand entfolgt, und es gibt keine eingebaute Liste der Personen, die dir nicht zurückfolgen. Herausfinden kannst du es nur, indem du zwei Listen vergleichst: die Konten, denen du folgst, und die Konten, die dir folgen.',
          'Bei einem kleinen Konto geht das noch von Hand, aber ab ein paar Hundert wird es unpraktisch. Diese Anleitung zeigt dir einen kostenlosen Weg, das automatisch zu erledigen – ohne eine App zu installieren und ohne dein Passwort an irgendjemanden weiterzugeben.',
        ],
      },
      {
        heading: 'Was du brauchst',
        bullets: [
          'Einen Computer mit einem Desktop-Browser wie Chrome, Edge, Firefox oder Safari.',
          'Du musst in diesem Browser bei instagram.com angemeldet sein.',
          'Etwa fünf Minuten. Bei größeren Konten dauert der Scan länger.',
        ],
      },
      {
        heading: 'Schritt für Schritt',
        steps: [
          'Öffne die Instagram-Seite von Unfollowers Checker und klicke auf „Code kopieren“.',
          'Gehe im selben Browser auf instagram.com und stelle sicher, dass du angemeldet bist.',
          'Öffne die Entwicklerkonsole: F12 oder Strg+Umschalt+J unter Windows und Linux, Cmd+Option+J auf dem Mac. Klicke auf den Tab „Console“.',
          'Füge das Skript ein und drücke Enter. In der Ecke der Seite erscheint ein Panel.',
          'Klicke auf „Jetzt scannen“. Das Panel lädt deine Follower, gleicht dann alle, denen du folgst, mit ihnen ab und listet alle auf, die dir nicht zurückfolgen.',
          'Optional kannst du Konten auswählen und ihnen entfolgen. Das Panel verteilt die Anfragen zeitlich und prüft jedes Entfolgen bei Instagram nach.',
        ],
      },
      {
        heading: 'Warum ein Konsolen-Skript statt einer App?',
        paragraphs: [
          'Instagram hat keine öffentliche API für Follower-Listen. Apps, die das versprechen, verlangen meist deinen Benutzernamen und dein Passwort und melden sich auf ihren eigenen Servern an – das bringt dein Konto in Gefahr.',
          'Ein Skript, das du auf instagram.com ausführst, nutzt die Sitzung, mit der du ohnehin angemeldet bist. Dein Passwort verlässt nie deinen Browser, und nichts wird an einen Server von Drittanbietern gesendet. Das Skript ist Open Source, du kannst also genau nachlesen, was es tut, bevor du es ausführst.',
        ],
      },
      {
        heading: 'Das Skript auf GitHub',
        paragraphs: [
          'Das Skript ist Open Source und liegt auf GitHub unter github.com/emreerdendev/Unfollowers-Checker in public/instagram-unfollower.js. Du brauchst weder ein GitHub-Konto noch Node.js oder Python und musst nichts klonen: Die Instagram-Seite kopiert dir die aktuelle Version.',
          'Es ermittelt, wer dir im Moment nicht zurückfolgt. Wann dir jemand entfolgt ist, kann es nicht sagen.',
        ],
      },
      {
        heading: 'Tipps',
        bullets: [
          'Bricht der Scan mittendrin ab, öffne das Panel erneut: Der Fortschritt wird nach jeder Seite gespeichert, du kannst also weitermachen, statt von vorn zu beginnen.',
          'Behalte die Standard-Timings bei. Sie sind bewusst langsam, damit es wie normale Nutzung aussieht.',
          'Entfolge nicht Hunderten Konten auf einmal. Verteile große Aufräumaktionen auf ein paar Tage.',
        ],
      },
    ],
  },
  {
    slug: 'are-instagram-unfollower-apps-safe',
    title: 'Sind Instagram-Unfollower-Apps sicher? So prüfst du es',
    description:
      'Viele „Wer hat mir entfolgt“-Apps verlangen dein Instagram-Passwort. So erkennst du riskante von sicheren Tools und senkst das Risiko einer Aktionssperre.',
    published: '2026-11-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Wer nach „Wer hat mir auf Instagram entfolgt“ sucht, findet Dutzende Apps. Manche sind harmlos, andere bringen dein Konto ernsthaft in Gefahr. Der Unterschied liegt meist an einer Sache: was das Tool von dir verlangt.',
        ],
      },
      {
        heading: 'Warnsignale',
        bullets: [
          'Es verlangt dein Instagram-Passwort. Wenn sich ein Drittanbieter als du anmeldet, kann das als verdächtig eingestuft werden, und du hast keine Kontrolle darüber, was er mit der Sitzung macht.',
          'Es zeigt nur einen Teil der Liste und will ein Abo, um den Rest „freizuschalten“.',
          'Es verspricht zu zeigen, wer dein Profil oder deine Storys angesehen hat. Instagram gibt diese Daten nicht heraus, die Behauptung ist also falsch.',
          'Es ist unklar, wer dahintersteckt, was gespeichert wird oder wohin deine Daten gehen.',
        ],
      },
      {
        heading: 'Sicherere Wege',
        bullets: [
          'Tools, die in deiner eigenen Browser-Sitzung auf instagram.com laufen, sodass dein Passwort nie dein Gerät verlässt.',
          'Tools, die mit dem offiziellen Datenexport von Instagram arbeiten, den du selbst herunterlädst.',
          'Open-Source-Tools, bei denen jeder den Code lesen und prüfen kann, was er tut.',
        ],
      },
      {
        heading: 'Eine Aktionssperre vermeiden',
        paragraphs: [
          'Auch ein Tool, das dein Passwort nie sieht, kann die Limits von Instagram auslösen, wenn es zu schnell handelt. Instagram kann dann Aktionen wie Folgen und Entfolgen vorübergehend sperren.',
        ],
        bullets: [
          'Entfolge in kleinen Gruppen, mit Pausen zwischen den einzelnen Konten.',
          'Hör auf, wenn Instagram eine Warnung anzeigt, und warte ein bis zwei Tage, bevor du weitermachst.',
          'Nutze nicht mehrere Automatisierungs-Tools gleichzeitig.',
        ],
      },
      {
        heading: 'So geht Unfollowers Checker damit um',
        paragraphs: [
          'Unfollowers Checker läuft als Skript in deiner eigenen Browser-Sitzung, fragt nie nach deinem Passwort und sendet nichts an eigene Server. Es fügt zufällige Verzögerungen und Abkühlphasen ein, pausiert automatisch, wenn Instagram um eine Verlangsamung bittet, und prüft jedes Entfolgen nach. Jede automatisierte Aktivität birgt ein gewisses Risiko, nutze es also mit Bedacht.',
        ],
      },
    ],
  },
  {
    slug: 'bluesky-who-doesnt-follow-you-back',
    title: 'Bluesky: So findest du heraus, wer dir nicht zurückfolgt',
    description:
      'Ein schneller, kostenloser Weg, die Bluesky-Konten aufzulisten, die dir nicht zurückfolgen – und ihnen per offizieller Bluesky-Anmeldung gesammelt zu entfolgen.',
    published: '2026-11-13',
    updated: '2026-12-13',
    platform: 'bluesky',
    sections: [
      {
        paragraphs: [
          'Bluesky zeigt dir, wie viele Follower du hast und wie vielen du folgst, aber nicht, wer in der einen oder anderen Liste fehlt. Da Follow-Listen auf Bluesky öffentlich sind, kannst du sie ohne Anmeldung vergleichen.',
        ],
      },
      {
        heading: 'Schritt für Schritt',
        steps: [
          'Öffne die Bluesky-Seite von Unfollowers Checker.',
          'Gib dein Handle ein, zum Beispiel name.bsky.social oder deine eigene Domain. Du kannst auch deinen bsky.app-Profillink einfügen.',
          'Klicke auf „Prüfen“. Du siehst alle Konten, denen du folgst, die dir aber nicht zurückfolgen.',
          'Zum Entfolgen klicke auf „Mit Bluesky anmelden“. Die Anmeldung nutzt das offizielle OAuth von Bluesky, du gibst also nie ein Passwort oder App-Passwort ein.',
          'Wähle die gewünschten Konten aus und klicke auf „Ausgewählte entfolgen“.',
        ],
      },
      {
        heading: 'Kannst du sehen, wer dir auf Bluesky entfolgt ist?',
        paragraphs: [
          'Nicht direkt: Bluesky benachrichtigt dich, wenn dir jemand folgt, aber nicht, wenn jemand entfolgt. Der Vergleich deiner beiden Listen zeigt alle, denen du folgst und die dir gerade nicht folgen – darunter auch alle, die dir entfolgt sind.',
        ],
      },
      {
        heading: 'Gut zu wissen',
        bullets: [
          'Du kannst jedes öffentliche Handle prüfen, nicht nur dein eigenes. Entfolgen betrifft immer nur dein eigenes Konto.',
          'Nichts wird gespeichert: Die Listen werden für diese eine Anfrage abgerufen, verglichen und zurückgegeben.',
          'Sehr große Konten werden bis zu einer Grenze verglichen, ihre Ergebnisse können daher unvollständig sein.',
          'Follows sind auf Bluesky öffentlich und lassen sich nicht verbergen: Jeder kann sehen, wem du folgst und wer dir folgt.',
        ],
      },
    ],
  },
  {
    slug: 'download-your-x-twitter-archive',
    title: 'So lädst du dein X-(Twitter-)Datenarchiv herunter',
    description:
      'Schritt für Schritt: Fordere dein X-Datenarchiv an, finde following.js und follower.js darin und sieh, wer dir nicht zurückfolgt – ganz ohne X-API.',
    published: '2026-11-13',
    platform: 'twitter',
    sections: [
      {
        paragraphs: [
          'X bietet Tools keinen kostenlosen Zugriff mehr auf Follower-Listen, aber deine eigenen Listen bekommst du trotzdem: Jedes Konto kann bei X ein Archiv seiner Daten herunterladen. Zwei Dateien in diesem Archiv, following.js und follower.js, reichen aus, um herauszufinden, wer dir nicht zurückfolgt.',
        ],
      },
      {
        heading: 'Archiv anfordern',
        steps: [
          'Öffne auf X „Mehr“ (oder dein Profilmenü) und gehe zu „Einstellungen und Datenschutz“.',
          'Wähle „Dein Konto“ und dann „Archiv deiner Daten herunterladen“.',
          'Bestätige dein Passwort. X schickt dir eventuell zusätzlich einen Bestätigungscode per E-Mail oder auf dein Telefon.',
          'Klicke auf „Archiv anfordern“.',
        ],
      },
      {
        heading: 'Abwarten',
        paragraphs: [
          'X erstellt das Archiv im Hintergrund. Das dauert meist etwa einen Tag, bei großen Konten manchmal länger. Sobald es bereit ist, bekommst du eine E-Mail und eine Benachrichtigung in der App, und der Download bleibt ein paar Tage lang verfügbar.',
        ],
      },
      {
        heading: 'Die zwei Dateien finden',
        steps: [
          'Lade das Archiv (eine .zip-Datei) herunter und entpacke es.',
          'Öffne darin den Ordner data.',
          'Suche following.js und follower.js. Große Konten haben eventuell weitere Teile wie following-part1.js – behalte diese ebenfalls.',
        ],
      },
      {
        heading: 'Vergleichen',
        paragraphs: [
          'Öffne die X-Seite von Unfollowers Checker und zieh die beiden Dateien (und eventuelle Teildateien) darauf. Der Vergleich läuft komplett in deinem Browser – die Dateien werden nie hochgeladen. Jedes Ergebnis verlinkt auf das Profil bei X, wo du entfolgen kannst.',
        ],
      },
      {
        heading: 'Gut zu wissen',
        bullets: [
          'Das Archiv enthält nur Konto-IDs, keine Benutzernamen, daher zeigen die Ergebnisse IDs. Ein Klick darauf öffnet das richtige Profil.',
          'Das Archiv ist eine Momentaufnahme. Um später erneut zu prüfen, fordere ein neues an.',
          'Der Rest des Archivs (Posts, Nachrichten, Einstellungen) wird nicht gelesen – nur die beiden Follow-Dateien werden verwendet.',
        ],
      },
    ],
  },
  {
    slug: 'github-who-doesnt-follow-you-back',
    title: 'GitHub: So siehst du, wer dir nicht zurückfolgt',
    description:
      'GitHub zeigt nicht, wer dir nicht zurückfolgt. So listest du sie kostenlos für jeden Benutzernamen auf – und entfolgst ihnen gesammelt von deinem eigenen Konto.',
    published: '2026-11-13',
    platform: 'github',
    sections: [
      {
        paragraphs: [
          'GitHub zeigt, wie viele Personen dir folgen und wie vielen du folgst, aber nicht, wer in der einen oder anderen Liste fehlt. Da Follow-Listen auf GitHub öffentlich sind, lassen sie sich ohne Anmeldung vergleichen.',
        ],
      },
      {
        heading: 'Schritt für Schritt',
        steps: [
          'Öffne die GitHub-Seite von Unfollowers Checker.',
          'Gib einen GitHub-Benutzernamen ein – deinen oder den von jemand anderem. Ein Profillink funktioniert auch.',
          'Klicke auf „Prüfen“. Du siehst alle Konten, denen dieser Nutzer folgt, die ihm aber nicht zurückfolgen.',
          'Um deine eigene Liste aufzuräumen, klicke oben auf „Anmelden“. Die Anmeldung nutzt das offizielle OAuth von GitHub; das Zugriffstoken bleibt auf dem Server.',
          'Wähle die gewünschten Konten aus und klicke auf „Ausgewählte entfolgen“.',
        ],
      },
      {
        heading: 'Gut zu wissen',
        bullets: [
          'Zum Ansehen eines öffentlichen Kontos ist keine Anmeldung nötig. Entfolgen betrifft immer nur dein eigenes Konto und muss vorher von dir bestätigt werden.',
          'Nichts wird gespeichert: Die Listen werden für diese eine Anfrage abgerufen, verglichen und zurückgegeben.',
          'Sehr große Konten werden bis zu einer Grenze verglichen, ihre Ergebnisse können daher unvollständig sein – die Seite weist dich darauf hin.',
        ],
      },
    ],
  },
  {
    slug: 'instagram-action-blocked',
    title: 'Instagram Aktion blockiert: Wie lange dauert es?',
    description:
      'Wie lange eine Aktionssperre auf Instagram meist dauert, warum sie passiert, ob sie sich früher aufheben lässt und wie du sie beim Entfolgen vermeidest.',
    published: '2026-11-13',
    updated: '2026-12-07',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Die meisten Aktionssperren auf Instagram werden innerhalb weniger Stunden bis zu ein paar Tagen aufgehoben. Stoppe die blockierte Aktion, warte mindestens einen Tag und versuche es nicht ständig erneut: Das verlängert die Sperre eher.',
          '„Aktion blockiert“ (oder „Versuche es später erneut“) ist eine vorübergehende Einschränkung, die Instagram einem Konto auferlegt, das etwas zu oft und zu schnell tut. Sie betrifft meist Aktionen wie Folgen, Entfolgen, Liken oder Kommentieren, während der Rest der App weiter funktioniert.',
        ],
      },
      {
        heading: 'Warum es passiert',
        bullets: [
          'Viele Follows oder Unfollows in kurzer Zeit, was automatisiert wirkt.',
          'Eine Aktion zu wiederholen, direkt nachdem Instagram sie abgelehnt hat.',
          'Apps von Drittanbietern, die sich als du anmelden oder in deinem Namen handeln.',
          'Ein neues oder kürzlich geändertes Konto, das Instagram genauer beobachtet.',
        ],
      },
      {
        heading: 'Diese Meldungen kannst du sehen',
        bullets: [
          '„Aktion blockiert“ oder „Versuche es später erneut“: Instagram hat eine Art von Aktion, etwa Folgen oder Liken, für eine Weile pausiert. Alles andere funktioniert weiter.',
          '„Wir schränken bestimmte Aktivitäten ein, um unsere Gemeinschaft zu schützen“: dieselbe Art vorübergehender Grenze, die erscheint, wenn die Aktivität automatisiert oder nach Spam aussah.',
          'Eine Meldung, dass dein Konto gesperrt oder deaktiviert wurde, ist etwas anderes: Das ist keine Aktionssperre, und Warten hebt sie nicht auf. Folge dann den Schritten in dieser Meldung.',
        ],
      },
      {
        heading: 'Wie lange es dauert',
        paragraphs: [
          'Instagram veröffentlicht keine genauen Limits oder Zeiträume. Die meisten Sperren werden innerhalb weniger Stunden bis zu ein paar Tagen aufgehoben.',
          'Wird dasselbe Konto kurz danach erneut gesperrt, kann die nächste Sperre länger dauern. Wer es während der Sperre weiter versucht, verlängert die Wartezeit eher.',
        ],
      },
      {
        heading: 'Lässt sich die Sperre früher aufheben?',
        paragraphs: [
          'Eigentlich nicht: Keine Einstellung und kein Knopf hebt sie auf. Die App neu zu installieren, dich ab- und wieder anzumelden oder das Netzwerk zu wechseln, setzt sie ebenfalls nicht zurück, denn die Grenze gilt für dein Konto, nicht für dein Handy.',
          'Was hilft: Instagram keinen neuen Grund geben, sie beizubehalten. Stoppe die blockierte Aktion, entferne Apps, die du nicht nutzt, und nutze das Konto ein, zwei Tage ganz normal (scrollen, posten, Nachrichten beantworten), bevor du wieder folgst oder entfolgst.',
        ],
      },
      {
        heading: 'Was du tun kannst',
        steps: [
          'Stoppe die blockierte Aktion und versuche es nicht immer wieder.',
          'Warte – gib dem Ganzen mindestens einen Tag, bevor du es erneut versuchst.',
          'Öffne Einstellungen und Aktivität → Kontostatus und sieh nach, ob Instagram noch etwas anderes an deinem Konto eingeschränkt hat.',
          'Prüfe Einstellungen → Apps und Websites und entferne jede App, die du nicht kennst oder nicht mehr nutzt.',
          'Wenn du glaubst, dass jemand anderes dein Konto genutzt hat, ändere dein Passwort und aktiviere die Zwei-Faktor-Authentifizierung.',
          'Wenn du meinst, dass es sich um einen Fehler handelt, kannst du das Instagram direkt im Dialog mitteilen.',
        ],
      },
      {
        heading: 'Wenn es länger als ein paar Tage dauert',
        paragraphs: [
          'Such im Kontostatus nach einem Grund und prüfe, dass kein Gerät angemeldet ist, das du nicht kennst: Kontenübersicht → Passwort und Sicherheit → Wo du angemeldet bist.',
          'Wenn nichts davon es erklärt, melde es über Einstellungen und Aktivität → Hilfe → Ein Problem melden und lass die blockierte Aktion pausiert, bis die Sperre aufgehoben ist.',
        ],
      },
      {
        heading: 'Entfolgen, ohne gesperrt zu werden',
        bullets: [
          'Entfolge in kleinen Gruppen, mit Pausen zwischen den einzelnen Konten.',
          'Verteile eine große Aufräumaktion auf mehrere Tage.',
          'Meide Tools, die nach deinem Passwort fragen.',
        ],
      },
      {
        heading: 'So geht Unfollowers Checker damit um',
        paragraphs: [
          'Das Instagram-Panel von Unfollowers Checker läuft in deiner eigenen Browser-Sitzung, fügt zufällige Verzögerungen und Abkühlphasen ein und pausiert automatisch, wenn Instagram um eine Verlangsamung bittet. Jede automatisierte Aktivität birgt ein gewisses Risiko, behalte also die Standard-Timings bei.',
        ],
      },
    ],
  },
  {
    slug: 'gitlab-who-doesnt-follow-you-back',
    title: 'GitLab: So siehst du, wer dir nicht zurückfolgt',
    description:
      'GitLab listet deine Follower und wem du folgst, vergleicht sie aber nicht. So siehst du kostenlos, wer dir auf gitlab.com nicht zurückfolgt.',
    published: '2026-12-02',
    platform: 'gitlab',
    sections: [
      {
        paragraphs: [
          'Ein GitLab-Profil hat die Tabs „Followers“ und „Following“, zeigt aber nicht, wer in der einen Liste steht und in der anderen fehlt. Die GitLab-API gibt diese Listen nur an angemeldete Nutzer heraus. Deshalb meldest du dich mit GitLab an und prüfst dein eigenes Konto.',
        ],
      },
      {
        heading: 'Schritt für Schritt',
        steps: [
          'Öffne die GitLab-Seite von Unfollowers Checker.',
          'Klicke auf „Mit GitLab anmelden“. Die Anmeldung nutzt das offizielle OAuth von GitLab, du gibst dein Passwort also nie auf dieser Seite ein.',
          'Bestätige den Zugriff auf gitlab.com. Deine eigene Liste wird geladen: alle Konten, denen du folgst, die dir aber nicht zurückfolgen.',
          'Wähle die gewünschten Konten aus und klicke auf „Ausgewählte entfolgen“. Bevor sich etwas ändert, wirst du um Bestätigung gebeten.',
        ],
      },
      {
        heading: 'Was du bei der Anmeldung erlaubst',
        paragraphs: [
          'Zum Entfolgen ist die GitLab-Berechtigung „api“ nötig. Sie ist weit gefasst, aber GitLab bietet dafür keine engere an. Unfollowers Checker nutzt sie nur, um deine beiden Listen zu lesen und den ausgewählten Konten zu entfolgen.',
          'Du kannst den Zugriff jederzeit zurücknehmen: Öffne in deinen GitLab-Benutzereinstellungen „Applications“ und widerrufe Unfollowers Checker unter „Authorized applications“ (Revoke).',
        ],
      },
      {
        heading: 'Von Hand entfolgen',
        paragraphs: [
          'Für ein oder zwei Konten brauchst du kein Tool: Öffne das GitLab-Profil der Person oder fahre mit der Maus über ihren Namen und klicke auf „Unfollow“.',
        ],
      },
      {
        heading: 'Gut zu wissen',
        bullets: [
          'Es funktioniert mit gitlab.com-Konten, auch mit kostenlosen. Selbst gehostetes GitLab wird noch nicht unterstützt.',
          'GitLab begrenzt, wie vielen Personen ein Konto folgen kann. Alte Follows aufzuräumen schafft also auch Platz für neue.',
          '„Enable follow users“ in den GitLab-Einstellungen abzuschalten ist kein Weg, die Liste zu verbergen: GitLab löscht dann alle deine bisherigen Follower und Follows.',
          'Nichts wird gespeichert: Die Listen werden für diese eine Anfrage abgerufen, verglichen und zurückgegeben.',
        ],
      },
    ],
  },
  {
    slug: 'mastodon-who-doesnt-follow-you-back',
    title: 'Mastodon: So siehst du, wer dir nicht zurückfolgt',
    description:
      'Mastodon zeigt gegenseitige Follows, aber nicht, wer dir nicht zurückfolgt. So listest du sie auf jeder Instanz kostenlos auf und entfolgst ihnen.',
    published: '2026-12-02',
    platform: 'mastodon',
    sections: [
      {
        paragraphs: [
          'Mastodon hat in den Einstellungen die Seite „Follower und Folge ich“. Sie kann Follower, gefolgte oder gegenseitig folgende Konten anzeigen, hat aber keinen Filter für Konten, die dir nicht zurückfolgen. Sind deine Listen öffentlich, lassen sie sich ohne Anmeldung vergleichen.',
        ],
      },
      {
        heading: 'Schritt für Schritt',
        steps: [
          'Öffne die Mastodon-Seite von Unfollowers Checker.',
          'Gib dein vollständiges Handle im Format user@instanz ein, zum Beispiel name@mastodon.social. Die Instanz gehört dazu, weil es denselben Benutzernamen auf vielen Servern geben kann.',
          'Klicke auf „Prüfen“. Du siehst alle Konten, denen du folgst, die dir aber nicht zurückfolgen.',
          'Zum Entfolgen klicke auf „Mit Mastodon anmelden“. Die Anmeldung nutzt das offizielle OAuth von Mastodon und funktioniert derzeit für Konten auf mastodon.social.',
          'Wähle die gewünschten Konten aus und klicke auf „Ausgewählte entfolgen“.',
        ],
      },
      {
        heading: 'Wenn du auf einer anderen Instanz bist',
        paragraphs: [
          'Dein Konto kannst du trotzdem prüfen, nur die Anmeldung ist auf mastodon.social beschränkt. Zum Entfolgen öffne in den Einstellungen deiner Instanz „Follower und Folge ich“, markiere die Konten aus der Liste und wähle „Ausgewählten Profilen entfolgen“.',
        ],
      },
      {
        heading: 'Wenn deine Listen verborgen sind',
        paragraphs: [
          'Mastodon lässt dich deine Follower und die Konten, denen du folgst, im Profil verbergen. Dann lassen sie sich nicht vergleichen, und die Seite weist dich statt eines Ergebnisses darauf hin. Zeige die Listen im Profil an, führe die Prüfung durch und verbirg sie danach wieder, wenn du möchtest.',
        ],
      },
      {
        heading: 'Gut zu wissen',
        bullets: [
          'Du kannst jedes Konto mit öffentlichen Listen prüfen, nicht nur dein eigenes. Entfolgen betrifft immer nur dein eigenes Konto.',
          'Manche Server lehnen anonyme Anfragen ab. Dann zeigt die Seite statt einer Liste einen Fehler.',
          'Sehr große Konten werden bis zu einer Grenze verglichen, ihre Ergebnisse können daher unvollständig sein.',
          'Nichts wird gespeichert: Die Listen werden für diese eine Anfrage abgerufen, verglichen und zurückgegeben.',
        ],
      },
    ],
  },
  {
    slug: 'unfollower-apps-scripts-or-by-hand',
    title: 'Unfollower-App, Skript oder von Hand: Was passt zu dir?',
    description:
      'Vier Wege, um zu sehen, wer dir nicht zurückfolgt: von Hand, Datenexport, Browser-Skript oder App. Was jeder von dir verlangt und welches Risiko er birgt.',
    published: '2026-12-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Es gibt vier Wege, um herauszufinden, wer dir nicht zurückfolgt: von Hand prüfen, deine Daten von der Plattform herunterladen, ein Skript im Browser ausführen oder eine App bzw. Website nutzen. Sie unterscheiden sich darin, was du dafür herausgeben musst, wie aktuell das Ergebnis ist und wie viel Risiko sie mit sich bringen.',
          'Den einen besten Weg für alles gibt es nicht. Was passt, hängt von der Plattform, der Größe deines Kontos und davon ab, wie sehr du dem Tool vertraust. Hier ein ehrlicher Vergleich – auch mit den Fällen, in denen sich ein Tool nicht lohnt.',
        ],
      },
      {
        heading: 'Von Hand prüfen',
        paragraphs: [
          'Öffne die Liste der Konten, denen du folgst, und prüfe bei jedem, ob es auch in deiner Follower-Liste steht. Die meisten Plattformen haben eine Suche in der Follower-Liste, das geht schneller.',
        ],
        bullets: [
          'Gut: kein Tool, nichts zu installieren, kein Risiko für dein Konto.',
          'Schlecht: langsam und ab etwa hundert Konten fehleranfällig.',
          'Am besten für: kleine Konten oder um ein paar bestimmte Personen zu prüfen.',
        ],
      },
      {
        heading: 'Der Datenexport der Plattform',
        paragraphs: [
          'Bei Instagram (Kontenübersicht → Deine Informationen und Berechtigungen → Deine Informationen herunterladen) und X („Einstellungen und Datenschutz“ → „Dein Konto“ → „Archiv deiner Daten herunterladen“) kannst du eine Kopie deiner Daten herunterladen, einschließlich der Listen, wem du folgst und wer dir folgt. Die beiden Listen vergleichst du dann selbst oder mit einem Tool, das die Dateien liest.',
        ],
        bullets: [
          'Gut: offiziell, und niemand meldet sich in deinem Namen an.',
          'Schlecht: Du wartest auf den Export (bei X meist etwa einen Tag), und das Ergebnis ist eine Momentaufnahme.',
          'Am besten für: X, wo es der einzige kostenlose Weg ist, und alle, die keinen Code ausführen möchten.',
        ],
      },
      {
        heading: 'Ein Skript im Browser',
        paragraphs: [
          'Ein Skript läuft auf der Website der Plattform selbst, in der Sitzung, in der du schon angemeldet bist. Es liest deine Listen so, wie die Website es auch tut, und vergleicht sie auf deinem Gerät.',
        ],
        bullets: [
          'Gut: Dein Passwort wird nie weitergegeben, und die Liste ist aktuell.',
          'Schlecht: Du brauchst einen Desktop-Browser, und zu schnelles Vorgehen kann Ratenlimits oder eine vorübergehende Aktionssperre auslösen.',
          'Führe nur ein Skript aus, dessen Quellcode du lesen kannst. In die Konsole eingefügter Code hat vollen Zugriff auf dein Konto – genau deshalb bitten Betrüger Leute, Code einzufügen.',
          'Am besten für: Instagram, das keine öffentliche API für Follower-Listen hat.',
        ],
      },
      {
        heading: 'Apps und Websites',
        paragraphs: [
          'Entscheidend ist hier, wie das Tool an deine Listen kommt. Auf GitHub, Bluesky und bei den meisten Mastodon-Konten sind Follower-Listen öffentlich: Ein Tool braucht nur einen Benutzernamen und liest sie über die offizielle API der Plattform. Auf GitLab sind die Listen nicht öffentlich, daher sollte ein Tool die offizielle Anmeldung „Mit GitLab anmelden“ nutzen. In beiden Fällen gibst du nie ein Passwort in das Tool ein.',
          'Instagram und X haben keine kostenlose API für Follower-Listen. Eine App, die sie trotzdem verspricht, fragt meist nach deinem Passwort und meldet sich von ihren eigenen Servern aus an – das kann dein Konto auffällig machen.',
        ],
        bullets: [
          'Sie fragt nach deinem Instagram- oder X-Passwort.',
          'Sie zeigt nur einen Teil der Liste und will Geld, um den Rest „freizuschalten“.',
          'Sie verspricht, zu zeigen, wer dein Profil besucht hat. Das teilt keine Plattform.',
          'Sie sagt nicht, wer dahintersteht, was gespeichert wird oder wohin deine Daten gehen.',
        ],
      },
      {
        heading: 'Welcher Weg für welche Plattform',
        bullets: [
          'Instagram: von Hand bei kleinen Konten, der Datenexport, wenn du warten kannst, oder ein Open-Source-Browser-Skript für eine aktuelle Liste. Finger weg von Apps, die dein Passwort wollen.',
          'X (Twitter): das Datenarchiv. Die kostenlose X-API liest keine Follower-Listen, also ist es die einzige kostenlose Quelle.',
          'GitHub, Bluesky und Mastodon: ein Tool, das die öffentliche API nutzt. Ein Benutzername reicht.',
          'GitLab: ein Tool mit der offiziellen GitLab-Anmeldung, weil die Listen nicht öffentlich sind.',
        ],
      },
      {
        heading: 'Fünf Fragen an jedes Tool',
        steps: [
          'Fragt es nach meinem Passwort? Wenn ja, such weiter.',
          'Kann ich den Quellcode lesen?',
          'Speichert es meine Listen, und wo?',
          'Wer steckt dahinter, und wie erreiche ich die Person?',
          'Verspricht es etwas, das die Plattform nicht teilt, etwa Profilbesucher?',
        ],
      },
      {
        heading: 'Wo Unfollowers Checker steht',
        paragraphs: [
          'Unfollowers Checker nutzt den Weg, der zur jeweiligen Plattform passt: die öffentliche API auf GitHub, Bluesky und Mastodon, die offizielle Anmeldung auf GitLab, dein Datenarchiv bei X und ein Open-Source-Konsolenskript auf Instagram. Es fragt nie nach einem Passwort und speichert nichts auf seinen Servern.',
          'Es zeigt, wer dir gerade nicht zurückfolgt; wann dir jemand entfolgt ist, kann es nicht sagen. Und wenn du nur ein paar Dutzend Konten folgst, klappt es von Hand genauso gut.',
        ],
      },
    ],
  },
]
