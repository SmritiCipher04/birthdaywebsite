export const PASSCODE_STORAGE_KEY = 'jay-birthday-passcode-v2'
export const DEFAULT_PASSCODE = '132402'

export function getSavedPasscode(): string {
  try {
    const saved = localStorage.getItem(PASSCODE_STORAGE_KEY)
    if (saved && /^\d{6}$/.test(saved)) return saved
  } catch {
    // ignore storage errors
  }
  return DEFAULT_PASSCODE
}

export function savePasscode(code: string): void {
  try {
    if (/^\d{6}$/.test(code)) {
      localStorage.setItem(PASSCODE_STORAGE_KEY, code)
    }
  } catch {
    // ignore storage errors
  }
}
