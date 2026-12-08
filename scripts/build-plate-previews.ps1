$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$images = Join-Path $PSScriptRoot '../public/images'
$out = New-Item -ItemType Directory -Force -Path (Join-Path $images 'previews')
foreach ($file in Get-ChildItem -LiteralPath $images -File | Where-Object Extension -in '.png', '.jpg') {
    $src = [Drawing.Image]::FromFile($file.FullName)
    try {
        $width = [Math]::Min(600, $src.Width)
        $height = [int][Math]::Round($src.Height * $width / $src.Width)
        $preview = [Drawing.Bitmap]::new($width, $height)
        try {
            $g = [Drawing.Graphics]::FromImage($preview)
            try {
                $g.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $g.DrawImage($src, 0, 0, $width, $height)
            } finally { $g.Dispose() }
            $preview.Save((Join-Path $out.FullName ($file.BaseName + '.jpg')), [Drawing.Imaging.ImageFormat]::Jpeg)
        } finally { $preview.Dispose() }
    } finally { $src.Dispose() }
}
