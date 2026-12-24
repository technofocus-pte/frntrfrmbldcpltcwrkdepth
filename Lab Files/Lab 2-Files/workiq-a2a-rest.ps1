<#
.SYNOPSIS
  Lab 2 - Exercise 5, Task 5.5: call Work IQ over A2A and REST from one script.

.DESCRIPTION
  1. Signs you in once with the device code flow (delegated, as you), using the
     Work IQ app you registered in Task 5.1 (public client, WorkIQAgent.Ask).
  2. A2A: sends two JSON-RPC SendMessage calls to the Work IQ agent. The second
     reuses the contextId from the first, so it is one conversation.
  3. REST: creates a conversation and sends one chat message with web grounding off.
  4. Prints each answer, and the sources the REST answer used.

.EXAMPLE
  powershell -ExecutionPolicy Bypass -File .\workiq-a2a-rest.ps1 -TenantId <TENANT_ID> -ClientId <APP_ID>
  (Replace both placeholders, including the < >, with your IDs. Runs in Windows PowerShell 5.1 or PowerShell 7.)
#>
param(
    [Parameter(Mandatory = $true)] [string] $TenantId,
    [Parameter(Mandatory = $true)] [string] $ClientId,
    [string] $A2AQuestion1 = "Which projects in the Caldova Project table are Red?",
    [string] $A2AQuestion2 = "Which of those has the oldest Last status update?",
    [string] $RestQuestion = "Find the email 'Week 51 portfolio review - exceptions by Friday'. List exactly what it asks for and the due date.",
    [switch] $UseBeta
)

$ErrorActionPreference = "Stop"
$scope    = "api://workiq.svc.cloud.microsoft/WorkIQAgent.Ask offline_access"
$authUrl  = "https://login.microsoftonline.com/$TenantId/oauth2/v2.0"
$a2aUrl   = "https://workiq.svc.cloud.microsoft/a2a/"
$restBase = if ($UseBeta) { "https://workiq.svc.cloud.microsoft/rest/beta/conversations" } else { "https://workiq.svc.cloud.microsoft/rest/conversations" }

# Works in Windows PowerShell 5.1 and PowerShell 7.
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

$tz       = [System.TimeZoneInfo]::Local
$tzOffset = [int]$tz.GetUtcOffset([DateTime]::Now).TotalMinutes
$ianaTz   = $null
# Map the Windows time zone to the IANA name Work IQ expects (no .NET 6 APIs needed).
if (-not $ianaTz) {
    $map = @{
        "India Standard Time"        = "Asia/Kolkata"
        "UTC"                        = "Etc/UTC"
        "GMT Standard Time"          = "Europe/London"
        "Eastern Standard Time"      = "America/New_York"
        "Central Standard Time"      = "America/Chicago"
        "Pacific Standard Time"      = "America/Los_Angeles"
        "Singapore Standard Time"    = "Asia/Singapore"
        "AUS Eastern Standard Time"  = "Australia/Sydney"
        "W. Europe Standard Time"    = "Europe/Berlin"
    }
    if ($map.ContainsKey($tz.Id)) { $ianaTz = $map[$tz.Id] } else { $ianaTz = "Etc/UTC" }
}

# --- 1. Sign in once (device code flow) ----------------------------------------
$dc = Invoke-RestMethod -Method Post -Uri "$authUrl/devicecode" -Body @{ client_id = $ClientId; scope = $scope }
Write-Host ""
Write-Host $dc.message -ForegroundColor Yellow
Write-Host ""
$token = $null
$deadline = (Get-Date).AddSeconds([int]$dc.expires_in)
while (-not $token -and (Get-Date) -lt $deadline) {
    Start-Sleep -Seconds ([int]$dc.interval)
    try {
        $t = Invoke-RestMethod -Method Post -Uri "$authUrl/token" -Body @{
            grant_type  = "urn:ietf:params:oauth:grant-type:device_code"
            client_id   = $ClientId
            device_code = $dc.device_code
        }
        $token = $t.access_token
    } catch {
        $err = $null
        try { $err = ($_.ErrorDetails.Message | ConvertFrom-Json).error } catch {}
        if ($err -ne "authorization_pending" -and $err -ne "slow_down") { throw }
    }
}
if (-not $token) { throw "Sign-in timed out. Run the script again." }
Write-Host "Signed in." -ForegroundColor Green

# --- 2. A2A: two turns in one context -----------------------------------------
function Send-A2A([string] $text, [string] $contextId) {
    $message = @{
        role      = "ROLE_USER"
        messageId = [guid]::NewGuid().ToString()
        parts     = @(@{ text = $text })
        metadata  = @{ Location = @{ timeZoneOffset = $tzOffset; timeZone = $ianaTz } }
    }
    if ($contextId) { $message.contextId = $contextId }
    $body = @{
        jsonrpc = "2.0"
        id      = [guid]::NewGuid().ToString()
        method  = "SendMessage"
        params  = @{ message = $message }
    } | ConvertTo-Json -Depth 10
    $headers = @{ Authorization = "Bearer $token"; "A2A-Version" = "1.0" }
    $r = Invoke-RestMethod -Method Post -Uri $a2aUrl -Headers $headers -ContentType "application/json" -Body $body
    if ($r.error) { throw "A2A error $($r.error.code): $($r.error.message)" }
    $task = $r.result.task
    $answer = ($task.artifacts | ForEach-Object { $_.parts | ForEach-Object { $_.text } }) -join "`n"
    return @{ Answer = $answer; ContextId = $task.contextId; State = $task.status.state }
}

Write-Host ""
Write-Host "=== A2A turn 1: $A2AQuestion1 ===" -ForegroundColor Cyan
$a1 = Send-A2A $A2AQuestion1 $null
Write-Host $a1.Answer
Write-Host "(state: $($a1.State), contextId: $($a1.ContextId))"

Write-Host ""
Write-Host "=== A2A turn 2 (same contextId): $A2AQuestion2 ===" -ForegroundColor Cyan
$a2 = Send-A2A $A2AQuestion2 $a1.ContextId
Write-Host $a2.Answer

# --- 3. REST: create a conversation, then chat --------------------------------
$headers = @{ Authorization = "Bearer $token" }
$conv = Invoke-RestMethod -Method Post -Uri $restBase -Headers $headers -ContentType "application/json" -Body "{}"
$body = @{
    message             = @{ text = $RestQuestion }
    locationHint        = @{ timeZone = $ianaTz }
    contextualResources = @{ webContext = @{ isWebEnabled = $false } }
} | ConvertTo-Json -Depth 6
$reply = Invoke-RestMethod -Method Post -Uri "$restBase/$($conv.id)/chat" -Headers $headers -ContentType "application/json" -Body $body
$answer = $reply.messages | Select-Object -Last 1

Write-Host ""
Write-Host "=== REST (conversation $($conv.id)): $RestQuestion ===" -ForegroundColor Cyan
Write-Host $answer.text
Write-Host ""
Write-Host "Sources:" -ForegroundColor Cyan
$answer.attributions |
    Where-Object { $_.attributionSource -eq "grounding" } |
    ForEach-Object { "- {0}  {1}" -f $_.providerDisplayName, $_.seeMoreWebUrl }
