export function login(credentials) {
  const { email, password } = credentials
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({ message: 'welcome back' })
      } else {
        reject(new Error('Missing credentials'))
      }
    }, 300)
  })
}

