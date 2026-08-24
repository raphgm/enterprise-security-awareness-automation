param location string = 'eastus'
param keyVaultName string = 'kv-sec-awareness'

resource keyVault 'Microsoft.KeyVault/vaults@2023-07-01' = {
  name: keyVaultName
  location: location
  properties: { sku: { family: 'A', name: 'standard' }, tenantId: subscription().tenantId }
}
