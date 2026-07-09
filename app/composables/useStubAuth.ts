export interface LoginPayload {
  username: string
  password: string
}

export function useStubAuth() {
  const isAuthenticated = useState('stub-authenticated', () => false)
  const username = useState('stub-username', () => '')

  function login(payload: LoginPayload) {
    username.value = payload.username
    isAuthenticated.value = true
    return {
      ok: true,
      message: 'Development stub only. No real authentication request was sent.'
    }
  }

  function logout() {
    username.value = ''
    isAuthenticated.value = false
  }

  return {
    isAuthenticated,
    username,
    login,
    logout
  }
}
