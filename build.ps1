# 스토어 업로드용 zip 생성: dist/hide-youtube-related-<버전>-chrome.zip / -firefox.zip
# 사용: powershell -ExecutionPolicy Bypass -File build.ps1
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$dist = Join-Path $root 'dist'
$files = @('manifest.json', '_locales/ko/messages.json', '_locales/en/messages.json', 'content.js', 'content.css', 'popup.html', 'popup.js',
           'icons/icon16.png', 'icons/icon32.png', 'icons/icon48.png', 'icons/icon128.png')

Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$utf8 = New-Object System.Text.UTF8Encoding $false

$manifestText = [IO.File]::ReadAllText((Join-Path $root 'manifest.json'), $utf8)
$version = ([regex]::Match($manifestText, '"version"\s*:\s*"([^"]+)"')).Groups[1].Value

# Firefox용 manifest: 공통 manifest에 manifest.firefox.json을 합침
$ffManifest = & node -e @"
const fs = require('fs');
const base = JSON.parse(fs.readFileSync(process.argv[1], 'utf8'));
const ff = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
process.stdout.write(JSON.stringify({ ...base, ...ff }, null, 2) + '\n');
"@ (Join-Path $root 'manifest.json') (Join-Path $root 'manifest.firefox.json')
if ($LASTEXITCODE -ne 0) { throw 'Firefox manifest 생성 실패' }
$ffManifest = ($ffManifest -join "`n") + "`n"

function New-Package([string]$zipPath, [string]$manifest) {
  if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
  $zip = [IO.Compression.ZipFile]::Open($zipPath, 'Create')
  try {
    foreach ($f in $files) {
      $entry = $zip.CreateEntry($f, 'Optimal')   # 항상 '/' 구분자
      $out = $entry.Open()
      try {
        if ($f -eq 'manifest.json') { $bytes = $utf8.GetBytes($manifest) }
        else { $bytes = [IO.File]::ReadAllBytes((Join-Path $root $f)) }
        $out.Write($bytes, 0, $bytes.Length)
      } finally { $out.Dispose() }
    }
  } finally { $zip.Dispose() }
  Write-Host "생성: $zipPath"
}

New-Item -ItemType Directory -Force $dist | Out-Null
New-Package (Join-Path $dist "hide-youtube-related-$version-chrome.zip") $manifestText
New-Package (Join-Path $dist "hide-youtube-related-$version-firefox.zip") $ffManifest
