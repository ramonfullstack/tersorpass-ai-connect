import { AiConnect } from '@tensorpass/aiconnect'

export function createAiConnectClient(siteKey: string): AiConnect {
  return new AiConnect({
    siteKey: siteKey || undefined,
    signInCallback: '/callback.html',
  })
}
