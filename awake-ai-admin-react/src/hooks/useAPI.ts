import { useMemo } from 'react'
import { API } from '../api'
import { useAtomValue } from 'jotai'
import { JWTAtom } from './useLogin'
import { IS_MOCK } from '../constants/env.ts'
import { APIMock } from '../api/mock'

export const useAPI = () => {
  const jwt = useAtomValue(JWTAtom)
  return useMemo(() => {
    return IS_MOCK
      ? new APIMock({ jwt: jwt ?? undefined })
      : new API({ jwt: jwt ?? undefined })
  }, [jwt])
}
