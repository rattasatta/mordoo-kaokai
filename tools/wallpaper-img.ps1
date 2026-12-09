# ย่อและครอปภาพวอลเปเปอร์ต้นฉบับใน art/wallpaper (ไม่เข้า git) ให้เป็นไฟล์เว็บใน img/wp
#   <ชื่อ>.jpg    1290x2796 ขนาดจอ iPhone ใช้ตอนบันทึก
#   <ชื่อ>-s.jpg  360x780 รูปย่อในหน้าเลือก
# ใช้: powershell -ExecutionPolicy Bypass -File tools/wallpaper-img.ps1
Add-Type -AssemblyName System.Drawing
$root = Split-Path $PSScriptRoot -Parent
$src = Join-Path $root 'art\wallpaper'
$out = Join-Path $root 'img\wp'
New-Item -ItemType Directory -Force $out | Out-Null
$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }

function Save-Cover($img, $w, $h, $path, $quality) {
  # ครอปแบบ cover ตรงกลาง ให้ได้สัดส่วนจอมือถือพอดี
  $scale = [Math]::Max($w / $img.Width, $h / $img.Height)
  $sw = $w / $scale; $sh = $h / $scale
  $sx = ($img.Width - $sw) / 2; $sy = ($img.Height - $sh) / 2
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.SmoothingMode = 'HighQuality'; $g.PixelOffsetMode = 'HighQuality'
  $g.DrawImage($img, (New-Object System.Drawing.RectangleF 0, 0, $w, $h), (New-Object System.Drawing.RectangleF $sx, $sy, $sw, $sh), 'Pixel')
  $p = New-Object System.Drawing.Imaging.EncoderParameters 1
  $p.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), ([long]$quality)
  $bmp.Save($path, $jpeg, $p)
  $g.Dispose(); $bmp.Dispose()
}

Get-ChildItem $src -Include *.png, *.jpg, *.jpeg, *.webp -File -Recurse | ForEach-Object {
  $img = [System.Drawing.Image]::FromFile($_.FullName)
  $name = $_.BaseName
  Save-Cover $img 1290 2796 (Join-Path $out "$name.jpg") 88
  Save-Cover $img 360 780 (Join-Path $out "$name-s.jpg") 80
  "{0}  {1}x{2}{3}" -f $name, $img.Width, $img.Height, $(if ($img.Width -lt 1200) { '  (smaller than the phone screen: upscale it)' } else { '' })
  $img.Dispose()
}
