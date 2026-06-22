import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

// Bug #3 fix: persist auth state to localStorage so it survives page refresh
export const authAtom = atomWithStorage('auth', false)
