/**
 * Sign-in hand-off. OAuth providers redirect back to "/", so before leaving
 * we remember which platform the sign-in was for and the language it was
 * started in: the return then lands on that platform's page (see App) in that
 * language (see i18n), instead of the English home page. Cleared once the
 * page has loaded (see Unfollowers).
 */
const PLATFORM_KEY = 'pendingAuthPlatform'
const LANG_KEY = 'pendingAuthLang'

const storage = () => {
  try {
    return window.localStorage
  } catch {
    return null // private mode / storage disabled
  }
}

export const rememberPendingAuth = (platform: string, lang: string): void => {
  try {
    storage()?.setItem(PLATFORM_KEY, platform)
    storage()?.setItem(LANG_KEY, lang)
  } catch {
    // storage full or disabled — fall back to the default landing page
  }
}

export const readPendingAuth = (): {
  platform: string
  lang: string | null
} | null => {
  try {
    const platform = storage()?.getItem(PLATFORM_KEY)
    return platform
      ? { platform, lang: storage()?.getItem(LANG_KEY) ?? null }
      : null
  } catch {
    return null
  }
}

export const clearPendingAuth = (): void => {
  try {
    storage()?.removeItem(PLATFORM_KEY)
    storage()?.removeItem(LANG_KEY)
  } catch {
    // storage unavailable — nothing to clear
  }
}
