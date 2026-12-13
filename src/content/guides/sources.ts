import type { Lang } from '../../lib/routes'
import type { GuideSlug } from './index'

/**
 * Official pages each guide leans on, listed under "Sources". Only the
 * platforms' own help centres and docs: never another tool or a competitor.
 * The pages are in English (help centres switch to the reader's language on
 * their own); the label is in the guide's language.
 */
interface Source {
  url: string
  label: Record<Lang, string>
}

const IG_APPS: Source = {
  url: 'https://help.instagram.com/263751177667145',
  label: {
    en: 'Instagram Help Center: Why you should not use apps that offer likes and followers',
    tr: 'Instagram Yardım Merkezi: Beğeni ve takipçi vaat eden uygulamaları neden kullanmamalısın',
    de: 'Instagram-Hilfebereich: Warum du keine Apps nutzen solltest, die Likes und Follower anbieten',
    fr: 'Pages d’aide Instagram : pourquoi éviter les applis qui promettent des mentions J’aime et des abonnés',
    es: 'Servicio de ayuda de Instagram: por qué no usar apps que ofrecen «Me gusta» y seguidores',
  },
}

const IG_SCRAPING: Source = {
  url: 'https://help.instagram.com/740480200552298',
  label: {
    en: 'Instagram Help Center: Why your account has been restricted for data scraping',
    tr: 'Instagram Yardım Merkezi: Hesabın neden veri kazıma (scraping) nedeniyle kısıtlanır',
    de: 'Instagram-Hilfebereich: Warum dein Konto wegen Data Scraping eingeschränkt wurde',
    fr: 'Pages d’aide Instagram : pourquoi votre compte est limité pour extraction de données',
    es: 'Servicio de ayuda de Instagram: por qué se restringe tu cuenta por extracción de datos',
  },
}

const IG_AT_RISK: Source = {
  url: 'https://help.instagram.com/273359857992105',
  label: {
    en: 'Instagram Help Center: Why Instagram tells you your account is at risk',
    tr: 'Instagram Yardım Merkezi: Instagram hesabının risk altında olduğunu neden söyler',
    de: 'Instagram-Hilfebereich: Warum Instagram meldet, dass dein Konto gefährdet ist',
    fr: 'Pages d’aide Instagram : pourquoi Instagram indique que votre compte est en danger',
    es: 'Servicio de ayuda de Instagram: por qué Instagram te avisa de que tu cuenta está en riesgo',
  },
}

const IG_STATUS: Source = {
  url: 'https://help.instagram.com/338481628002750',
  label: {
    en: 'Instagram Help Center: Check your Account Status on Instagram',
    tr: 'Instagram Yardım Merkezi: Instagram’da hesap durumunu kontrol etme',
    de: 'Instagram-Hilfebereich: Deinen Kontostatus auf Instagram prüfen',
    fr: 'Pages d’aide Instagram : vérifier le statut de votre compte Instagram',
    es: 'Servicio de ayuda de Instagram: consultar el estado de tu cuenta de Instagram',
  },
}

const X_ARCHIVE: Source = {
  url: 'https://help.x.com/en/managing-your-account/how-to-download-your-x-archive',
  label: {
    en: 'X Help Center: How to download your X archive',
    tr: 'X Yardım Merkezi: X arşivini indirme',
    de: 'X-Hilfe-Center: So lädst du dein X-Archiv herunter',
    fr: 'Centre d’assistance X : comment télécharger votre archive X',
    es: 'Centro de ayuda de X: cómo descargar tu archivo de X',
  },
}

const SOURCES: Record<GuideSlug, Source[]> = {
  'see-who-unfollowed-you-on-instagram': [IG_APPS, IG_SCRAPING],
  'are-instagram-unfollower-apps-safe': [IG_APPS, IG_AT_RISK, IG_SCRAPING],
  'instagram-action-blocked': [IG_SCRAPING, IG_STATUS],
  'unfollower-apps-scripts-or-by-hand': [IG_APPS, IG_SCRAPING, X_ARCHIVE],
  'download-your-x-twitter-archive': [X_ARCHIVE],
  'github-who-doesnt-follow-you-back': [
    {
      url: 'https://docs.github.com/en/get-started/exploring-projects-on-github/following-people',
      label: {
        en: 'GitHub Docs: Following people',
        tr: 'GitHub Docs: Kişileri takip etme',
        de: 'GitHub Docs: Personen folgen',
        fr: 'GitHub Docs : suivre des personnes',
        es: 'GitHub Docs: seguir a personas',
      },
    },
    {
      url: 'https://docs.github.com/en/rest/users/followers',
      label: {
        en: 'GitHub Docs: REST API endpoints for followers',
        tr: 'GitHub Docs: Takipçiler için REST API',
        de: 'GitHub Docs: REST-API für Follower',
        fr: 'GitHub Docs : API REST des abonnés',
        es: 'GitHub Docs: API REST de seguidores',
      },
    },
  ],
  'gitlab-who-doesnt-follow-you-back': [
    {
      url: 'https://docs.gitlab.com/user/profile/',
      label: {
        en: 'GitLab Docs: User account (following users)',
        tr: 'GitLab Docs: Kullanıcı hesabı (kullanıcıları takip etme)',
        de: 'GitLab Docs: Benutzerkonto (Benutzern folgen)',
        fr: 'GitLab Docs : compte utilisateur (suivre des utilisateurs)',
        es: 'GitLab Docs: cuenta de usuario (seguir a usuarios)',
      },
    },
    {
      url: 'https://docs.gitlab.com/api/user_follow_unfollow/',
      label: {
        en: 'GitLab Docs: User follow and unfollow API',
        tr: 'GitLab Docs: Takip etme ve takibi bırakma API’si',
        de: 'GitLab Docs: API zum Folgen und Entfolgen',
        fr: 'GitLab Docs : API pour suivre et ne plus suivre',
        es: 'GitLab Docs: API para seguir y dejar de seguir',
      },
    },
  ],
  'mastodon-who-doesnt-follow-you-back': [
    {
      url: 'https://docs.joinmastodon.org/user/contacts/',
      label: {
        en: 'Mastodon documentation: Managing follows and followers',
        tr: 'Mastodon belgeleri: Takip edilenleri ve takipçileri yönetme',
        de: 'Mastodon-Dokumentation: Gefolgte und Follower verwalten',
        fr: 'Documentation Mastodon : gérer abonnements et abonnés',
        es: 'Documentación de Mastodon: gestionar seguidos y seguidores',
      },
    },
    {
      url: 'https://docs.joinmastodon.org/user/preferences/',
      label: {
        en: 'Mastodon documentation: Set your preferences (hiding your network)',
        tr: 'Mastodon belgeleri: Tercihler (bağlantılarını gizleme)',
        de: 'Mastodon-Dokumentation: Einstellungen (Netzwerk verbergen)',
        fr: 'Documentation Mastodon : préférences (masquer vos relations)',
        es: 'Documentación de Mastodon: preferencias (ocultar tu red)',
      },
    },
  ],
  'bluesky-who-doesnt-follow-you-back': [
    {
      url: 'https://docs.bsky.app/docs/tutorials/following',
      label: {
        en: 'Bluesky documentation: Following and unfollowing',
        tr: 'Bluesky belgeleri: Takip etme ve takibi bırakma',
        de: 'Bluesky-Dokumentation: Folgen und Entfolgen',
        fr: 'Documentation Bluesky : suivre et ne plus suivre',
        es: 'Documentación de Bluesky: seguir y dejar de seguir',
      },
    },
    {
      url: 'https://docs.bsky.app/docs/api/app-bsky-graph-get-follows',
      label: {
        en: 'Bluesky documentation: app.bsky.graph.getFollows',
        tr: 'Bluesky belgeleri: app.bsky.graph.getFollows',
        de: 'Bluesky-Dokumentation: app.bsky.graph.getFollows',
        fr: 'Documentation Bluesky : app.bsky.graph.getFollows',
        es: 'Documentación de Bluesky: app.bsky.graph.getFollows',
      },
    },
  ],
}

export const sourcesFor = (lang: Lang, slug: string) =>
  (SOURCES[slug as GuideSlug] ?? []).map(({ url, label }) => ({
    url,
    label: label[lang],
  }))
