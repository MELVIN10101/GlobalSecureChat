import CryptoJS from 'crypto-js'

const AES_KEY_SIZE = 256
const AES_IV_SIZE = 128

export interface EncryptionLog {
  timestamp: string
  operation: 'encrypt' | 'decrypt'
  plainText?: string
  cipherText?: string
  key: string
  iv?: string
  algorithm: string
  mode: string
  success: boolean
  error?: string
}

export class CryptoService {
  private static logs: EncryptionLog[] = []

  static getLogs(): EncryptionLog[] {
    return [...this.logs]
  }

  static clearLogs(): void {
    this.logs = []
  }

  static generateAESKey(): string {
    const key = CryptoJS.lib.WordArray.random(AES_KEY_SIZE / 8)
    const keyHex = key.toString(CryptoJS.enc.Hex)
    console.log('🔑 Generated AES-256 Key:', keyHex)
    return keyHex
  }

  static encryptAES(message: string, key: string): string {
    const log: EncryptionLog = {
      timestamp: new Date().toISOString(),
      operation: 'encrypt',
      plainText: message,
      key: key.substring(0, 16) + '...',
      algorithm: 'AES',
      mode: 'CBC',
      success: false
    }

    try {
      console.log('\n🔐 === ENCRYPTION START ===')
      console.log('📝 Plain Text:', message)
      console.log('🔑 Key (hex):', key)

      const keyWordArray = CryptoJS.enc.Hex.parse(key)
      const iv = CryptoJS.lib.WordArray.random(AES_IV_SIZE / 8)
      const ivHex = iv.toString(CryptoJS.enc.Hex)
      
      log.iv = ivHex
      console.log('🎲 IV (hex):', ivHex)

      const encrypted = CryptoJS.AES.encrypt(message, keyWordArray, {
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      })

      const ciphertext = iv.concat(encrypted.ciphertext).toString(CryptoJS.enc.Base64)
      
      log.cipherText = ciphertext
      log.success = true

      console.log('🔒 Cipher Text (Base64):', ciphertext)
      console.log('✅ Encryption successful')
      console.log('🔐 === ENCRYPTION END ===\n')

      this.logs.push(log)
      return ciphertext
    } catch (error: any) {
      log.success = false
      log.error = error.message
      console.error('❌ Encryption failed:', error)
      this.logs.push(log)
      throw error
    }
  }

  static decryptAES(encryptedData: string, key: string): string {
    const log: EncryptionLog = {
      timestamp: new Date().toISOString(),
      operation: 'decrypt',
      cipherText: encryptedData,
      key: key.substring(0, 16) + '...',
      algorithm: 'AES',
      mode: 'CBC',
      success: false
    }

    try {
      console.log('\n🔓 === DECRYPTION START ===')
      console.log('🔒 Cipher Text (Base64):', encryptedData)
      console.log('🔑 Key (hex):', key)

      const keyWordArray = CryptoJS.enc.Hex.parse(key)
      const ciphertext = CryptoJS.enc.Base64.parse(encryptedData)
      
      const iv = ciphertext.clone()
      iv.sigBytes = AES_IV_SIZE / 8
      iv.clamp()
      const ivHex = iv.toString(CryptoJS.enc.Hex)
      
      log.iv = ivHex
      console.log('🎲 IV (hex):', ivHex)

      const encrypted = ciphertext.clone()
      encrypted.words.splice(0, AES_IV_SIZE / 32)
      encrypted.sigBytes -= AES_IV_SIZE / 8

      const cipherParams = CryptoJS.lib.CipherParams.create({
        ciphertext: encrypted
      })

      const decrypted = CryptoJS.AES.decrypt(
        cipherParams,
        keyWordArray,
        {
          iv: iv,
          mode: CryptoJS.mode.CBC,
          padding: CryptoJS.pad.Pkcs7
        }
      )

      const plainText = decrypted.toString(CryptoJS.enc.Utf8)
      
      log.plainText = plainText
      log.success = true

      console.log('📝 Plain Text:', plainText)
      console.log('✅ Decryption successful')
      console.log('🔓 === DECRYPTION END ===\n')

      this.logs.push(log)
      return plainText
    } catch (error: any) {
      log.success = false
      log.error = error.message
      console.error('❌ Decryption failed:', error)
      this.logs.push(log)
      throw error
    }
  }

  static getOrCreateAESKey(): string {
    const stored = localStorage.getItem('aes_key')
    if (stored) {
      console.log('🔑 Using existing AES key from storage')
      return stored
    }
    
    const key = this.generateAESKey()
    localStorage.setItem('aes_key', key)
    console.log('🔑 Generated and stored new AES key')
    return key
  }
}

