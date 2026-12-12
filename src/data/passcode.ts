export const PASSCODE_STORAGE_KEY = 'jay-birthday-passcode'
export const DEFAULT_PASSCODE = '1212'

export function getSavedPasscode(): string {
  try {
    const saved = localStorage.getItem(PASSCODE_STORAGE_KEY)
    if (saved && /^\d{4}$/.test(saved)) return saved
  } catch {
    // ignore storage errors
  }
  return DEFAULT_PASSCODE
}

export function savePasscode(code: string): void {
  try {
    if (/^\d{4}$/.test(code)) {
      localStorage.setItem(PASSCODE_STORAGE_KEY, code)
    }
  } catch {
    // ignore storage errors
  }
}
