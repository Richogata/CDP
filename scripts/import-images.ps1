param(
  [string]$SourceDir = "public/images",
  [string]$IncomingDir = "public/images/incoming",
  [int]$CampusCount = 12,
  [int]$StudentCount = 3
)

$ErrorActionPreference = "Stop"

function Ensure-Dir([string]$Path) {
  if (-not (Test-Path $Path)) {
    New-Item -ItemType Directory -Force -Path $Path | Out-Null
  }
}

function Save-Jpeg([string]$src, [string]$dest, [int]$quality = 85) {
  Add-Type -AssemblyName System.Drawing
  $img = [System.Drawing.Image]::FromFile($src)
  try {
    $jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" } | Select-Object -First 1
    if (-not $jpegCodec) {
      throw "JPEG encoder not found"
    }

    $encoder = [System.Drawing.Imaging.Encoder]::Quality
    $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
    $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter($encoder, [long]$quality)

    $img.Save($dest, $jpegCodec, $encParams)
  } finally {
    $img.Dispose()
  }
}

Ensure-Dir $IncomingDir

# Collect candidates from both the root and incoming folder.
$candidates = @()
$candidates += Get-ChildItem -Path $SourceDir -File -Force -ErrorAction SilentlyContinue | Where-Object { $_.Extension -match "^\.(png|jpg|jpeg|webp)$" }
$candidates += Get-ChildItem -Path $IncomingDir -File -Force -ErrorAction SilentlyContinue | Where-Object { $_.Extension -match "^\.(png|jpg|jpeg|webp)$" }

if (-not $candidates -or $candidates.Count -eq 0) {
  Write-Host "No image files found in $SourceDir or $IncomingDir."
  exit 1
}

# Exclude already-generated outputs so re-running is stable.
$filtered = $candidates | Where-Object {
  $_.Name -notmatch "^fallback-" -and
  $_.Name -notmatch "^README\.txt$" -and
  $_.Name -notmatch "^campus-\d+\." -and
  $_.Name -notmatch "^student-\d+\." -and
  $_.Name -notmatch "^admission-flyer\."
}

# Prefer larger images first (good default for campus photos).
$sorted = $filtered | Sort-Object Length, LastWriteTime -Descending

if (-not $sorted -or $sorted.Count -eq 0) {
  Write-Host "Only fallback/README files found; nothing to import."
  exit 1
}

# Pick campus images from the sorted list.
$campusSources = $sorted | Select-Object -First ([Math]::Min($CampusCount, $sorted.Count))
if ($campusSources.Count -lt 1) {
  Write-Host "Not enough images to create campus assets."
  exit 1
}

# Create campus-N.jpg (convert when possible).
for ($i = 1; $i -le $CampusCount; $i++) {
  # If we have fewer sources than requested, reuse the last source so campus-12.jpg etc still exist.
  $idx = [Math]::Min($i - 1, $campusSources.Count - 1)
  $src = $campusSources[$idx].FullName
  $dest = Join-Path $SourceDir ("campus-$i.jpg")
  try {
    Save-Jpeg -src $src -dest $dest -quality 85
    Write-Host "Created $dest from $src"
  } catch {
    # Fallback: keep as PNG if conversion fails.
    $fallbackDest = Join-Path $SourceDir ("campus-$i" + $campusSources[$idx].Extension.ToLower())
    if ($src -ieq $fallbackDest) {
      Write-Host "Skipped copy (source equals destination): $fallbackDest"
    } else {
      Copy-Item -Force $src $fallbackDest
      Write-Host "Copied $fallbackDest from $src (no JPEG conversion)"
    }
  }
}

# Create student-1..3.jpg (reuse first 3 campus sources for now).
$studentSources = $campusSources | Select-Object -First ([Math]::Min($StudentCount, $campusSources.Count))
for ($i = 1; $i -le $StudentCount; $i++) {
  if ($i -gt $studentSources.Count) { break }
  $src = $studentSources[$i - 1].FullName
  $dest = Join-Path $SourceDir ("student-$i.jpg")
  try {
    Save-Jpeg -src $src -dest $dest -quality 85
    Write-Host "Created $dest from $src"
  } catch {
    $fallbackDest = Join-Path $SourceDir ("student-$i" + $studentSources[$i - 1].Extension.ToLower())
    if ($src -ieq $fallbackDest) {
      Write-Host "Skipped copy (source equals destination): $fallbackDest"
    } else {
      Copy-Item -Force $src $fallbackDest
      Write-Host "Copied $fallbackDest from $src (no JPEG conversion)"
    }
  }
}

# Admission flyer (optional): pick the largest original as the flyer PNG.
$flyerSource = $sorted | Sort-Object Length -Descending | Select-Object -First 1
if ($flyerSource) {
  $flyerDest = Join-Path $SourceDir "admission-flyer.png"
  if ($flyerSource.FullName -ieq $flyerDest) {
    Write-Host "Skipped copy (source equals destination): $flyerDest"
  } else {
    Copy-Item -Force $flyerSource.FullName $flyerDest
    Write-Host "Created $flyerDest from $($flyerSource.FullName)"
  }
}

Write-Host "Import completed."
