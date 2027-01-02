<# :
@echo off
title Typography Theater
set "THEATER_BRIDGE=%~f0"
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -Command "& ([ScriptBlock]::Create([IO.File]::ReadAllText($env:THEATER_BRIDGE, [Text.Encoding]::UTF8)))"
pause
exit /b
#>
# Apple Music and Spotify on Windows for Typography Theater. A double click starts it;
# there is nothing to install. It reads what these apps show in the media controls of
# Windows, and passes on four commands. It speaks only to the Theater page, on this
# computer: nothing is sent anywhere, and nothing is kept. The same questions and
# answers as music-bridge.py, which does this on a Mac.
$ErrorActionPreference = 'Stop'
$Port = 8765
$Address = "127.0.0.1:$Port"
$Origin = 'https://yamaguchiyoshito.github.io'
$MaxArtBytes = 8MB

# ---- What Windows knows of the two apps

try { Add-Type -AssemblyName System.Runtime.WindowsRuntime } catch {}
$AsTask = if ('System.WindowsRuntimeSystemExtensions' -as [type]) {
  [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
    $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
  } | Select-Object -First 1
}
function Wait-For($Operation, [type]$Type) {
  $task = $AsTask.MakeGenericMethod($Type).Invoke($null, @($Operation))
  if (-not $task.Wait(4000)) { throw 'No answer from Windows' }
  $task.Result
}
function Get-Manager {
  $type = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager, Windows.Media.Control, ContentType = WindowsRuntime]
  Wait-For ($type::RequestAsync()) $type
}

# How each app names itself to Windows, from the Store or not, and its process.
$Players = @{
  music   = @{App = 'Apple Music'; Session = 'AppleMusic|iTunes'; Process = 'AppleMusic', 'iTunes'}
  spotify = @{App = 'Spotify'; Session = 'Spotify'; Process = , 'Spotify'}
}
function Get-Session($Player) {
  $all = @($script:Manager.GetSessions() | Where-Object { $_.SourceAppUserModelId -match $Player.Session })
  $playing = @($all | Where-Object { "$($_.GetPlaybackInfo().PlaybackStatus)" -eq 'Playing' })
  if ($playing.Count) { $playing[0] } elseif ($all.Count) { $all[0] }
}
function Get-Properties($Session) {
  Wait-For ($Session.TryGetMediaPropertiesAsync()) ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties, Windows.Media.Control, ContentType = WindowsRuntime])
}

# Apple Music puts the album behind the artist: 'Artist - Album', with a long dash.
function Split-Names([string]$Title, [string]$Artist, [string]$Album) {
  $dash = " $([char]0x2014) "
  $at = $Artist.LastIndexOf($dash)
  if (-not $Album -and $at -gt 0) {
    $Album = $Artist.Substring($at + $dash.Length)
    $Artist = $Artist.Substring(0, $at)
  }
  @{title = $Title.Trim(); artist = $Artist.Trim(); album = $Album.Trim()}
}
# Windows is told the position now and then, with the time at which it was right.
function Get-Position([double]$Position, [double]$Duration, [double]$Age, [bool]$Playing, [double]$Rate) {
  if ($Playing -and $Age -gt 0 -and $Age -lt 86400) { $Position += $Age * $Rate }
  [Math]::Round([Math]::Max(0, [Math]::Min($Position, $Duration)), 3)
}

function Read-Player($Player) {
  try {
    $session = Get-Session $Player
    if (-not $session) {
      if (Get-Process -Name $Player.Process -ErrorAction SilentlyContinue) { return @{state = 'stopped'} }
      return @{state = 'not-running'}
    }
    $info = $session.GetPlaybackInfo()
    $status = "$($info.PlaybackStatus)"
    $playing = $status -eq 'Playing'
    if (-not $playing -and $status -ne 'Paused') { return @{state = 'stopped'} }
    $properties = Get-Properties $session
    if (-not $properties.Title) { return @{state = 'stopped'} }
    $track = Split-Names $properties.Title $properties.Artist $properties.AlbumTitle
    $track.state = if ($playing) { 'playing' } else { 'paused' }
    $track.app = $Player.App
    # An advertisement has no song of its own. Theater keeps what was there before it.
    $track.id = if ($Player.App -eq 'Spotify' -and ($track.artist -eq 'Spotify' -or $track.title -in 'Advertisement', '広告')) { 'spotify:ad' } else { '' }
    $genre = @($properties.Genres) | Select-Object -First 1
    if ($genre) { $track.genre = "$genre" }
    $time = $session.GetTimelineProperties()
    $duration = ($time.EndTime - $time.StartTime).TotalSeconds
    if ($duration -gt 0) {
      $rate = if ($info.PlaybackRate) { $info.PlaybackRate } else { 1 }
      $track.duration = [Math]::Round($duration, 3)
      $track.position = Get-Position ($time.Position - $time.StartTime).TotalSeconds $duration ([DateTimeOffset]::UtcNow - $time.LastUpdatedTime).TotalSeconds $playing $rate
    }
    $track
  } catch { @{state = 'error'; reason = 'music-unavailable'} }
}

function Get-ImageType([byte[]]$Bytes) {
  if ($Bytes.Length -lt 8) { return }
  $head = [BitConverter]::ToString($Bytes, 0, 4)
  if ($head -eq '89-50-4E-47') { 'image/png' } elseif ($head.StartsWith('FF-D8-FF')) { 'image/jpeg' } elseif ($head -eq '47-49-46-38') { 'image/gif' }
}
function Read-Cover($Player) {
  $thumbnail = (Get-Properties (Get-Session $Player)).Thumbnail
  if (-not $thumbnail) { return }
  $random = Wait-For ($thumbnail.OpenReadAsync()) ([Windows.Storage.Streams.IRandomAccessStreamWithContentType, Windows.Storage.Streams, ContentType = WindowsRuntime])
  $open = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1
  $stream = $open.Invoke($null, @($random))
  $memory = New-Object IO.MemoryStream
  try { $stream.CopyTo($memory) } finally { $stream.Dispose() }
  $bytes = $memory.ToArray()
  if (-not (Get-ImageType $bytes)) {
    Add-Type -AssemblyName System.Drawing
    $image = [Drawing.Image]::FromStream((New-Object IO.MemoryStream (, $bytes)))
    $memory = New-Object IO.MemoryStream
    try { $image.Save($memory, [Drawing.Imaging.ImageFormat]::Png) } finally { $image.Dispose() }
    $bytes = $memory.ToArray()
  }
  if ($bytes.Length -le $MaxArtBytes) { , $bytes }
}
function Get-Identity($Track) { 'id', 'title', 'artist', 'album' | ForEach-Object { $Track[$_] } | Out-String }

# One cover is kept at a time. A song is named before its cover arrives: a cover which
# is still that of another album is asked for again, for a moment.
function Get-Artwork($Player, $Track) {
  if ($Track.state -notin 'playing', 'paused') { return @{available = $false} }
  $identity = Get-Identity $Track
  $kept = $Player.Cover
  if (-not $kept -or $kept.Identity -ne $identity) {
    $bytes = $null
    for ($try = 0; $try -lt 6; $try++) {
      if ($try) { Start-Sleep -Milliseconds 400 }
      try { $bytes = Read-Cover $Player } catch { $bytes = $null }
      $text = if ($bytes) { [Convert]::ToBase64String($bytes) }
      if ($text -and -not ($kept -and $kept.Album -ne $Track.album -and $kept.Image -eq $text)) { break }
    }
    if (-not $text -or (Get-Identity (Read-Player $Player)) -ne $identity) { return @{available = $false} }
    $kept = $Player.Cover = @{Identity = $identity; Album = $Track.album; Image = $text; Mime = Get-ImageType $bytes}
  }
  @{available = $true; id = $Track.id; title = $Track.title; artist = $Track.artist; album = $Track.album; mime = $kept.Mime; image = $kept.Image}
}

function Invoke-Command-Of($Player, [string]$Command) {
  try {
    $session = Get-Session $Player
    if (-not $session) { return @{ok = $false; reason = 'not-running'} }
    $operation = switch ($Command) {
      'previous' { $session.TrySkipPreviousAsync() }
      'next' { $session.TrySkipNextAsync() }
      'pause' { $session.TryPauseAsync() }
      'play' { $session.TryPlayAsync() }
    }
    if (Wait-For $operation ([bool])) { @{ok = $true; state = ''} } else { @{ok = $false; reason = 'music-unavailable'} }
  } catch { @{ok = $false; reason = 'music-unavailable'} }
}

# ---- The Theater page asks

function Send-Answer($Stream, [int]$Status, $Headers, [byte[]]$Body = @()) {
  $reason = @{200 = 'OK'; 204 = 'No Content'; 400 = 'Bad Request'; 403 = 'Forbidden'; 409 = 'Conflict'; 415 = 'Unsupported Media Type'}[$Status]
  $lines = @("HTTP/1.1 $Status $reason", 'Connection: close', "Content-Length: $($Body.Length)") + @($Headers | Where-Object { $_ }) + '', ''
  $head = [Text.Encoding]::ASCII.GetBytes($lines -join "`r`n")
  $Stream.Write($head, 0, $head.Length)
  if ($Body.Length) { $Stream.Write($Body, 0, $Body.Length) }
}
$Cors = "Access-Control-Allow-Origin: $Origin", 'Vary: Origin', 'Cache-Control: no-store', 'X-Content-Type-Options: nosniff'
function Send-Json($Stream, [int]$Status, $Data) {
  $Data.version = 1
  $Data.bridge = 4
  $body = [Text.Encoding]::UTF8.GetBytes((ConvertTo-Json $Data -Compress))
  Send-Answer $Stream $Status ($Cors + 'Content-Type: application/json; charset=utf-8') $body
}

function Read-Request($Stream) {
  $text = New-Object Text.StringBuilder
  $buffer = New-Object byte[] 4096
  do {
    $count = $Stream.Read($buffer, 0, $buffer.Length)
    if (-not $count) { return }
    [void]$text.Append([Text.Encoding]::ASCII.GetString($buffer, 0, $count))
    $end = $text.ToString().IndexOf("`r`n`r`n")
  } while ($end -lt 0 -and $text.Length -lt 32768)
  if ($end -lt 0) { return }
  $lines = $text.ToString().Substring(0, $end) -split "`r`n"
  $request = @{Headers = @{}; Body = $text.ToString().Substring($end + 4)}
  $request.Method, $request.Path, $null = $lines[0] -split ' '
  foreach ($line in $lines | Select-Object -Skip 1) {
    $name, $value = $line -split ':', 2
    $request.Headers[$name.Trim()] = "$value".Trim()
  }
  $size = 0
  if ([int]::TryParse($request.Headers['Content-Length'], [ref]$size) -and $size -le 128) {
    while ($request.Body.Length -lt $size) {
      $count = $Stream.Read($buffer, 0, $buffer.Length)
      if (-not $count) { break }
      $request.Body += [Text.Encoding]::ASCII.GetString($buffer, 0, $count)
    }
  } else { $request.Body = '' }
  $request
}

function Get-Track($Player) {
  # At most one look a second, however many pages ask.
  if (-not $Player.Seen -or $Player.Seen.ElapsedMilliseconds -ge 900) {
    $Player.Track = Read-Player $Player
    $Player.Seen = [Diagnostics.Stopwatch]::StartNew()
  }
  $Player.Track.Clone()
}

function Answer-Request($Stream) {
  $request = Read-Request $Stream
  if (-not $request) { return }
  $name, $path = if ($request.Path -clike '/v1/spotify/*') { 'spotify', $request.Path.Substring(11) } else { 'music', "$($request.Path)".Substring([Math]::Min(3, "$($request.Path)".Length)) }
  $player = $Players[$name]
  $method = switch -CaseSensitive ($path) { '/now-playing' { 'GET' } '/artwork' { 'GET' } '/control' { 'POST' } }
  # Only this page, only under this address: no other site, no other computer.
  if (-not $method -or $request.Path -cnotlike '/v1/*' -or $request.Headers['Host'] -cne $Address -or $request.Headers['Origin'] -cne $Origin) { return Send-Answer $Stream 403 }
  if ($request.Method -ceq 'OPTIONS') {
    if ($request.Headers['Access-Control-Request-Method'] -cne $method) { return Send-Answer $Stream 403 }
    return Send-Answer $Stream 204 ($Cors + "Access-Control-Allow-Methods: $method" + 'Access-Control-Allow-Headers: Content-Type' + 'Access-Control-Allow-Private-Network: true')
  }
  if ($request.Method -cne $method) { return Send-Answer $Stream 403 }
  if ($path -ceq '/now-playing') { return Send-Json $Stream 200 (Get-Track $player) }
  if ($path -ceq '/artwork') { return Send-Json $Stream 200 (Get-Artwork $player (Get-Track $player)) }
  if (($request.Headers['Content-Type'] -split ';')[0].Trim() -ne 'application/json') { return Send-Answer $Stream 415 }
  # One of four words, in exactly this form. Nothing else which is sent is used.
  if ($request.Body -cnotmatch '^\s*\{\s*"command"\s*:\s*"(previous|next|pause|play)"\s*\}\s*$') { return Send-Answer $Stream 400 }
  $result = Invoke-Command-Of $player $Matches[1]
  $player.Seen = $null
  Send-Json $Stream $(if ($result.ok) { 200 } else { 409 }) $result
}

function Start-Bridge {
  $listener = New-Object Net.Sockets.TcpListener ([Net.IPAddress]::Loopback), $Port
  $listener.Server.ExclusiveAddressUse = $true
  try { $listener.Start() } catch {
    Write-Host "もう起動しているか、ほかのプログラムが $Address を使っています。"
    return
  }
  Write-Host 'Typography Theater — Apple Music / Spotify'
  Write-Host 'https://yamaguchiyoshito.github.io/typography-lab/theater.html'
  Write-Host ''
  Write-Host '準備ができました。Theaterの音楽設定（Mキー）で Apple Music か Spotify を選んでください。'
  Write-Host 'この窓を閉じると連動が終わります。曲の情報は、このパソコンの外へ送りません。'
  # A browser may open a connection and say nothing for a while: it must not keep
  # the others waiting.
  $open = New-Object 'Collections.Generic.List[Net.Sockets.Socket]'
  try {
    while ($true) {
      $ready = New-Object 'Collections.Generic.List[Net.Sockets.Socket]'
      $ready.Add($listener.Server)
      foreach ($one in $open) { $ready.Add($one) }
      [Net.Sockets.Socket]::Select($ready, $null, $null, 1000000)
      foreach ($socket in @($ready)) {
        if ($socket -eq $listener.Server) { $open.Add($listener.AcceptSocket()); continue }
        [void]$open.Remove($socket)
        try {
          $socket.ReceiveTimeout = $socket.SendTimeout = 3000
          $stream = New-Object Net.Sockets.NetworkStream $socket, $true
          Answer-Request $stream
          $socket.Shutdown('Send')
        } catch {} finally { $socket.Close() }
      }
      while ($open.Count -gt 32) { $open[0].Close(); $open.RemoveAt(0) }
    }
  } finally { $listener.Stop() }
}

if ($env:THEATER_BRIDGE_TEST) { return }
try { $script:Manager = Get-Manager } catch {
  Write-Host 'このWindowsでは再生中の曲を読めません。Windows 10（1809以降）か Windows 11 が必要です。'
  return
}
Start-Bridge
