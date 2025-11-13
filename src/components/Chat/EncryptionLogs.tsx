import { EncryptionLog } from '../../lib/crypto'

interface EncryptionLogsProps {
  logs: EncryptionLog[]
}

export function EncryptionLogs({ logs }: EncryptionLogsProps) {
  return (
    <div className="w-96 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">
          Encryption Logs
        </h2>
        <span className="text-xs text-gray-500">
          {logs.length} entries
        </span>
      </div>
      
      <div className="space-y-3">
        {logs.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">
            No encryption operations yet
          </p>
        ) : (
          [...logs].reverse().map((log, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border ${
                log.success
                  ? 'bg-green-50 border-green-200'
                  : 'bg-red-50 border-red-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs font-semibold ${
                  log.operation === 'encrypt' 
                    ? 'text-blue-600' 
                    : 'text-purple-600'
                }`}>
                  {log.operation === 'encrypt' ? '🔐 ENCRYPT' : '🔓 DECRYPT'}
                </span>
                <span className={`text-xs px-2 py-1 rounded ${
                  log.success
                    ? 'bg-green-200 text-green-800'
                    : 'bg-red-200 text-red-800'
                }`}>
                  {log.success ? '✓' : '✗'}
                </span>
              </div>
              
              {log.plainText && (
                <div className="mb-2">
                  <div className="text-xs font-medium text-gray-600 mb-1">
                    Plain Text:
                  </div>
                  <div className="text-xs bg-white p-2 rounded border border-gray-200 break-words">
                    {log.plainText}
                  </div>
                </div>
              )}
              
              {log.cipherText && (
                <div className="mb-2">
                  <div className="text-xs font-medium text-gray-600 mb-1">
                    Cipher Text (Base64):
                  </div>
                  <div className="text-xs bg-white p-2 rounded border border-gray-200 break-all font-mono">
                    {log.cipherText.substring(0, 100)}
                    {log.cipherText.length > 100 && '...'}
                  </div>
                </div>
              )}
              
              {log.iv && (
                <div className="mb-2">
                  <div className="text-xs font-medium text-gray-600 mb-1">
                    IV (hex):
                  </div>
                  <div className="text-xs bg-white p-2 rounded border border-gray-200 break-all font-mono">
                    {log.iv}
                  </div>
                </div>
              )}
              
              <div className="text-xs text-gray-500 mt-2">
                {new Date(log.timestamp).toLocaleTimeString()} • {log.algorithm}-256 • {log.mode}
              </div>
              
              {log.error && (
                <div className="mt-2 text-xs text-red-600">
                  Error: {log.error}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

