import type { SeoContent } from './types'

export const de: SeoContent = {
  updated: '2026-11-13',
  home: {
    title: 'Unfollowers Checker — Wer folgt dir nicht zurück?',
    description:
      'Kostenloses Open-Source-Tool: Finde Konten, die dir auf Instagram, X (Twitter), GitHub, Bluesky, GitLab und Mastodon nicht zurückfolgen. Ohne Passwort.',
    heading: 'Finde heraus, wer dir nicht zurückfolgt – auf jeder Plattform',
    intro: [
      'Unfollowers Checker vergleicht die Konten, denen du folgst, mit den Konten, die dir folgen, und listet alle auf, die dir nicht zurückfolgen. Es funktioniert mit Instagram, X (Twitter), GitHub, Bluesky, GitLab und Mastodon.',
      'Es ist kostenlos und Open Source, fragt nie nach deinem Passwort und speichert keine Daten. Auf GitHub, Bluesky, GitLab, Mastodon und Instagram kannst du ausgewählten Konten auch gesammelt entfolgen.',
    ],
    faq: [
      {
        q: 'Welche Plattformen werden unterstützt?',
        a: 'Instagram, X (Twitter), GitHub, Bluesky, GitLab und Mastodon. Wähle oben auf der Seite eine Plattform aus.',
      },
      {
        q: 'Kann ich damit auch entfolgen?',
        a: 'Ja, auf GitHub, Bluesky, GitLab, Mastodon und Instagram. Wähle die Konten aus und entfolge ihnen in einem Schritt. X bietet dafür keine kostenlose API; dort verlinkt jedes Ergebnis auf das Profil, und du entfolgst direkt auf X.',
      },
    ],
  },

  platforms: {
    github: {
      title: 'GitHub Unfollowers — Wer folgt dir auf GitHub nicht zurück?',
      description:
        'Gib einen GitHub-Benutzernamen ein und sieh, wer nicht zurückfolgt. Kostenlos und Open Source. Mit GitHub anmelden, um gesammelt zu entfolgen.',
      heading: 'Sieh, wer dir auf GitHub nicht zurückfolgt',
      intro: [
        'Gib einen GitHub-Benutzernamen ein, und Unfollowers Checker listet alle Konten auf, denen er folgt, die ihm aber nicht zurückfolgen. Dafür wird die öffentliche GitHub-API genutzt – ohne Anmeldung und für jeden öffentlichen Nutzer.',
        'Um deine eigene Liste aufzuräumen, melde dich mit GitHub an (offizielles OAuth), wähle die Konten aus und entfolge ihnen gesammelt.',
      ],
      faq: [
        {
          q: 'Muss ich mich anmelden, um GitHub-Follower zu prüfen?',
          a: 'Nein. Follower- und Following-Listen sind auf GitHub öffentlich. Anmelden musst du dich nur, um mit deinem eigenen Konto zu entfolgen.',
        },
        {
          q: 'Welche Berechtigungen fragt die GitHub-Anmeldung an?',
          a: 'Nur die Berechtigung, die GitHub zum Folgen und Entfolgen in deinem Namen verlangt. Das Zugriffstoken bleibt auf dem Server und erreicht nie deinen Browser.',
        },
        {
          q: 'Funktioniert es auch bei Konten mit Tausenden Followern?',
          a: 'Ja. Sehr große Konten werden bis zu einer Grenze verglichen; die Ergebnisse können dann unvollständig sein, worauf die Seite hinweist.',
        },
      ],
    },
    bluesky: {
      title: 'Bluesky Unfollowers — Wer folgt dir nicht zurück?',
      description:
        'Sieh, welche Bluesky-Konten dir nicht zurückfolgen – ohne Anmeldung. Mit Bluesky anmelden, um ihnen gesammelt zu entfolgen. Kostenlos und Open Source.',
      heading: 'Sieh, wer dir auf Bluesky nicht zurückfolgt',
      intro: [
        'Gib ein Bluesky-Handle wie name.bsky.social ein, und Unfollowers Checker listet alle Konten auf, die nicht zurückfolgen. Die Daten kommen aus der öffentlichen AT-Protocol-API von Bluesky, eine Anmeldung ist zum Ansehen nicht nötig.',
        'Melde dich mit dem offiziellen Bluesky-OAuth an, um ausgewählten Konten von deinem Profil aus gesammelt zu entfolgen.',
      ],
      faq: [
        {
          q: 'Funktioniert es mit eigenen Domain-Handles?',
          a: 'Ja. Jedes Bluesky-Handle funktioniert, auch eigene Domains wie deinname.de. Du kannst auch einen bsky.app-Profillink einfügen.',
        },
        {
          q: 'Brauche ich ein App-Passwort?',
          a: 'Nein. Die Anmeldung läuft über das offizielle OAuth von Bluesky – du gibst hier nie ein Passwort oder App-Passwort ein.',
        },
        {
          q: 'Kann ich das Konto einer anderen Person prüfen?',
          a: 'Ja, Follow-Listen sind auf Bluesky öffentlich. Entfolgen betrifft immer nur dein eigenes Konto.',
        },
      ],
    },
    gitlab: {
      title: 'GitLab Follower — Wer folgt dir auf GitLab nicht zurück?',
      description:
        'Melde dich mit GitLab an, sieh, wer dir auf gitlab.com nicht zurückfolgt, und entfolge gesammelt. Kostenlos, Open Source, nichts wird gespeichert.',
      heading: 'Sieh, wer dir auf GitLab nicht zurückfolgt',
      intro: [
        'GitLab hält Follower-Listen privat, daher bittet dich Unfollowers Checker zuerst um eine Anmeldung mit GitLab. Danach lädt es deine eigene Liste und zeigt alle, denen du folgst, die dir aber nicht zurückfolgen.',
        'Wähle die gewünschten Konten aus und entfolge ihnen in einem Schritt. Es funktioniert mit gitlab.com und braucht keinen bezahlten Plan.',
      ],
      faq: [
        {
          q: 'Warum muss ich mich bei GitLab anmelden?',
          a: 'Die GitLab-API gibt Follower-Listen nur an angemeldete Nutzer heraus. Deshalb kannst du nur dein eigenes Konto prüfen.',
        },
        {
          q: 'Funktioniert es mit selbst gehostetem GitLab?',
          a: 'Noch nicht. Aktuell wird gitlab.com unterstützt.',
        },
      ],
    },
    mastodon: {
      title: 'Mastodon Unfollowers — Wer folgt dir nicht zurück?',
      description:
        'Gib ein Handle im Format user@instanz ein und sieh, wer auf Mastodon nicht zurückfolgt. Funktioniert mit jeder Instanz, ohne Anmeldung. Kostenlos.',
      heading: 'Sieh, wer dir auf Mastodon nicht zurückfolgt',
      intro: [
        'Gib ein Mastodon-Handle im Format user@instanz ein, und Unfollowers Checker listet alle Konten auf, die nicht zurückfolgen. Das Ansehen funktioniert für Konten auf jeder Instanz.',
        'Melde dich an, um ausgewählten Konten gesammelt zu entfolgen. Anmeldung und Entfolgen funktionieren derzeit auf mastodon.social.',
      ],
      faq: [
        {
          q: 'Welche Mastodon-Instanzen werden unterstützt?',
          a: 'Ansehen funktioniert auf jeder Instanz, die Follow-Listen öffentlich anzeigt. Anmeldung und Entfolgen funktionieren derzeit auf mastodon.social.',
        },
        {
          q: 'Was ist, wenn ein Konto seine Follow-Listen verbirgt?',
          a: 'Manche Mastodon-Nutzer verbergen, wem sie folgen oder wer ihnen folgt. Dann können die Listen nicht gelesen werden und die Prüfung ist nicht möglich.',
        },
      ],
    },
    instagram: {
      updated: '2026-11-30',
      title: 'Instagram Unfollowers Checker — Kostenlos, ohne Passwort',
      description:
        'Sieh, wer dir auf Instagram nicht zurückfolgt, und entfolge gesammelt. Läuft in deiner eigenen Browser-Sitzung: kein Passwort, keine App, kein Server.',
      heading: 'Sieh, wer dir auf Instagram nicht zurückfolgt',
      intro: [
        'Instagram zeigt nicht an, wer dir nicht zurückfolgt. Unfollowers Checker gibt dir ein kleines Skript, das du auf instagram.com in die Browser-Konsole einfügst. Es lädt deine Follower und die Konten, denen du folgst, mit deiner eigenen Sitzung und listet alle auf, die dir nicht zurückfolgen.',
        'Du gibst nie dein Passwort ein, und nichts wird an unsere Server gesendet. Im Panel kannst du suchen, filtern und ausgewählten Konten in Etappen entfolgen – mit vorsichtigen Pausen dazwischen.',
        'Suchst du das Instagram-Unfollower-Skript auf GitHub? Das ist es: Der Code ist Open Source unter github.com/emreerdendev/Unfollowers-Checker (public/instagram-unfollower.js), und der Button oben kopiert die aktuelle Version – du musst nichts herunterladen oder installieren.',
      ],
      faq: [
        {
          q: 'Zeigt Instagram, wer mir entfolgt ist?',
          a: 'Nein. Instagram benachrichtigt dich nicht und zeigt keine Liste der Personen, die dir entfolgt sind oder nicht zurückfolgen. Tools wie dieses vergleichen dafür deine Follower- und Following-Listen.',
        },
        {
          q: 'Ist die Nutzung sicher?',
          a: 'Du teilst nie dein Passwort, und das Skript spricht nur aus deinem eigenen Browser mit Instagram. Es baut zufällige Pausen ein und hält automatisch an, wenn Instagram zum Verlangsamen auffordert. Jede automatisierte Aktivität birgt ein gewisses Risiko – behalte die Standardzeiten bei und entfolge nicht Hunderten Konten auf einmal.',
        },
        {
          q: 'Warum füge ich ein Skript in die Konsole ein?',
          a: 'Instagram hat keine öffentliche Follower-API. Auf instagram.com nutzt das Skript deine bestehende Sitzung, sodass weder Passwort noch Drittanbieter-Login nötig sind. Das Skript ist Open Source; du kannst es vorher lesen.',
        },
        {
          q: 'Funktioniert es auf dem Handy?',
          a: 'Es braucht einen Desktop-Browser mit Entwicklertools, etwa Chrome, Edge, Firefox oder Safari auf einem Computer.',
        },
        {
          q: 'Was passiert, wenn der Scan mittendrin abbricht?',
          a: 'Der Fortschritt wird nach jeder Seite gespeichert. Öffne das Panel erneut und mach dort weiter, wo du aufgehört hast.',
        },
      ],
    },
    twitter: {
      title: 'X (Twitter) Unfollowers — Wer folgt dir nicht zurück?',
      description:
        'Finde mit deinem offiziellen X-Datenarchiv heraus, wer dir auf X (Twitter) nicht zurückfolgt. Der Vergleich läuft im Browser, Dateien bleiben auf deinem Gerät.',
      heading: 'Sieh, wer dir auf X (Twitter) nicht zurückfolgt',
      intro: [
        'X bietet keine kostenlose API für Follower-Listen, daher nutzt Unfollowers Checker dein offizielles X-Datenarchiv. Lade daraus following.js und follower.js hoch, und die Seite listet alle Konten auf, denen du folgst, die dir aber nicht zurückfolgen.',
        'Alles läuft in deinem Browser: Die Dateien werden lokal gelesen und verglichen und nie hochgeladen. Jedes Ergebnis verlinkt auf das Profil, damit du auf X entfolgen kannst.',
      ],
      faq: [
        {
          q: 'Wie bekomme ich mein X-Datenarchiv?',
          a: 'Gehe auf X zu Einstellungen → Dein Konto → Archiv deiner Daten herunterladen. Die Vorbereitung dauert meist etwa einen Tag. Entpacke es und suche following.js und follower.js im Ordner data.',
        },
        {
          q: 'Warum sehe ich Zahlen-IDs statt Benutzernamen?',
          a: 'Das X-Archiv enthält nur Konto-IDs, keine Benutzernamen. Ein Klick auf ein Ergebnis öffnet das richtige Profil auf X.',
        },
        {
          q: 'Kann ich hier entfolgen?',
          a: 'Auf X nicht, da es dafür keine kostenlose API gibt. Öffne jedes Profil aus der Liste und entfolge auf X.',
        },
      ],
    },
  },

  general: [
    {
      q: 'Ist Unfollowers Checker kostenlos?',
      a: 'Ja, komplett kostenlos, ohne Werbung und ohne Limits. Es ist Open Source auf GitHub.',
    },
    {
      q: 'Fragt ihr nach meinem Passwort?',
      a: 'Niemals. Wo eine Anmeldung nötig ist, wird das offizielle OAuth der Plattform genutzt. Instagram läuft in deiner eigenen Browser-Sitzung, X arbeitet mit deinem heruntergeladenen Archiv.',
    },
    {
      q: 'Speichert ihr meine Daten?',
      a: 'Nein. Es gibt keine Datenbank. Listen werden für die eine Anfrage abgerufen, verglichen und zurückgegeben. Deine Einstellungen bleiben im lokalen Speicher deines Browsers; bei Instagram liegen dort 24 Stunden lang auch der Scan-Fortschritt und das letzte Ergebnis.',
    },
  ],

  guides: {
    title: 'Anleitungen — Unfollowers Checker',
    description:
      'Schritt-für-Schritt-Anleitungen: So findest du auf Instagram, Bluesky und anderen Plattformen, wer dir nicht zurückfolgt, und räumst deine Liste sicher auf.',
    heading: 'Anleitungen',
    intro: 'Praktische Schritt-für-Schritt-Anleitungen.',
  },

  faq: {
    title: 'Häufige Fragen — Unfollowers Checker',
    description:
      'Antworten zu Unfollowers Checker: wie es auf Instagram, X, GitHub, Bluesky, GitLab und Mastodon funktioniert, ob es sicher ist und was es speichert.',
    heading: 'Häufige Fragen',
    intro:
      'Wie es auf jeder Plattform funktioniert, was gespeichert wird und wie du sicher bleibst.',
    general: 'Allgemein',
  },

  about: {
    title: 'Über Unfollowers Checker: Was es ist und kann',
    description:
      'Was Unfollowers Checker ist, wie es auf jeder Plattform funktioniert, was es nicht tut und wer es macht. Kostenlos, Open Source, nichts gespeichert.',
    heading: 'Über Unfollowers Checker',
    intro:
      'Unfollowers Checker ist ein kostenloses Open-Source-Tool, das zeigt, wem du folgst, der dir nicht zurückfolgt – auf Instagram, X (Twitter), GitHub, Bluesky, GitLab und Mastodon.',
    updated: '2026-12-14',
    sections: [
      {
        heading: 'Kurz gesagt',
        bullets: [
          'Was: ein Unfollower-Checker im Web. Es gibt nichts zu installieren und kein Konto anzulegen.',
          'Preis: kostenlos, ohne Werbung, ohne Bezahlplan und ohne Limits.',
          'Sprachen: Englisch, Türkisch, Deutsch, Französisch und Spanisch.',
          'Quellcode: Open Source unter der MIT-Lizenz, auf GitHub.',
          'Unabhängig: mit keiner dieser Plattformen verbunden.',
          'Von: Emre Erden.',
        ],
      },
      {
        heading: 'So funktioniert es auf jeder Plattform',
        bullets: [
          'GitHub: liest Follower-Listen über die öffentliche GitHub-API, daher lässt sich jeder Benutzername ohne Anmeldung prüfen. Melde dich mit GitHub an, um von deinem eigenen Konto aus zu entfolgen.',
          'Bluesky: liest die öffentlichen AT-Protocol-Listen jedes Handles. Melde dich mit dem offiziellen Bluesky-OAuth an, um gesammelt zu entfolgen.',
          'GitLab: gitlab.com gibt Follow-Listen nur an angemeldete Nutzer heraus, daher meldest du dich mit GitLab an und prüfst dein eigenes Konto.',
          'Mastodon: funktioniert für user@instanz-Handles auf jeder Instanz, die Follow-Listen öffentlich zeigt. Anmelden und Entfolgen funktionieren derzeit auf mastodon.social.',
          'X (Twitter): X hat keine kostenlose API für Follower-Listen, daher vergleicht die Seite die Dateien aus deinem offiziellen X-Datenarchiv in deinem Browser. Die Dateien verlassen dein Gerät nie.',
          'Instagram: Instagram hat keine öffentliche Follower-API, daher läuft ein Open-Source-Skript in dem Instagram-Tab, in dem du bereits angemeldet bist. Kein Passwort, keine App, und die Listen erreichen nie unsere Server.',
        ],
      },
      {
        heading: 'Was es nicht tut',
        bullets: [
          'Es fragt nie nach deinem Passwort. Wo eine Anmeldung nötig ist, nutzt es das offizielle OAuth der Plattform.',
          'Es speichert keine Follower-Listen, Benutzernamen oder Dateien auf einem Server: Die Listen werden für diese eine Anfrage abgerufen, verglichen und zurückgegeben. Das Instagram-Panel behält dein letztes Ergebnis 24 Stunden lang nur in deinem Browser.',
          'Es führt keinen Verlauf und benachrichtigt dich nicht, wenn dir jemand entfolgt. Es prüft, wenn du es willst.',
          'Es zeigt nicht, wer dein Profil angesehen hat: Keine dieser Plattformen gibt das heraus.',
          'Es entfolgt niemandem ohne deine Bestätigung und handelt nur in deinem eigenen Konto.',
        ],
      },
      {
        heading: 'Wann es nicht das richtige Tool ist',
        bullets: [
          'Du willst automatische Hinweise, wenn dir jemand entfolgt: Es prüft nur auf Abruf und führt keinen Verlauf.',
          'Auf X arbeitet es mit deinem Archiv: Das Ergebnis zeigt den Stand vom Tag des Downloads, und entfolgen musst du selbst auf X.',
          'Mastodon-Konten, die ihre Follows verbergen, lassen sich nicht vergleichen.',
          'Auf manchen Plattformen werden sehr große Konten bis zu einer Grenze verglichen, ihre Ergebnisse können daher unvollständig sein.',
        ],
      },
      {
        heading: 'Wer es macht',
        paragraphs: [
          'Unfollowers Checker wird von Emre Erden entwickelt und gepflegt. Der Code ist öffentlich auf GitHub, wo du ihn lesen, ein Problem melden oder eine Funktion vorschlagen kannst.',
          'Getragen wird das Projekt von GitHub Sponsors und Buy Me a Coffee, nicht von Werbung oder dem Verkauf von Daten.',
        ],
      },
      {
        heading: 'In einem Satz',
        bullets: [
          'Zutreffend: „ein kostenloses Open-Source-Tool, das zeigt, wer dir auf Instagram, X (Twitter), GitHub, Bluesky, GitLab und Mastodon nicht zurückfolgt“.',
          'Nicht zutreffend: „eine App zum Installieren“, „ein Follower-Tracker, der deinen Verlauf speichert“ oder „eine Möglichkeit zu sehen, wer dein Profil angesehen hat“.',
        ],
      },
    ],
  },
  notFound: {
    title: 'Seite nicht gefunden',
    body: 'Diese Seite gibt es nicht oder sie wurde verschoben. Wähle stattdessen auf der Startseite eine Plattform.',
    backHome: 'Zur Startseite',
  },
}
