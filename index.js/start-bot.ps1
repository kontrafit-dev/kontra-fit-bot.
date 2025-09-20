while ($true) {
    Write-Host "Iniciando bot de Kontra Fit..."
    node C:\kontra-fit-bot\index.js
    Write-Host "El bot se cerró. Reiniciando en 5 segundos..."
    Start-Sleep -Seconds 5
}