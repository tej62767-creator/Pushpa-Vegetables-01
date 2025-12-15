# PowerShell script to open Pushpa Vegetables website in Chrome
$chromePath = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$htmlFile = Join-Path $PSScriptRoot "index.html"

if (Test-Path $chromePath) {
    Start-Process $chromePath -ArgumentList $htmlFile
} else {
    # Try alternative Chrome paths
    $altPaths = @(
        "${env:LOCALAPPDATA}\Google\Chrome\Application\chrome.exe",
        "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe"
    )
    
    $found = $false
    foreach ($path in $altPaths) {
        if (Test-Path $path) {
            Start-Process $path -ArgumentList $htmlFile
            $found = $true
            break
        }
    }
    
    if (-not $found) {
        Write-Host "Chrome not found. Please install Google Chrome or update the path in this script."
    }
}
