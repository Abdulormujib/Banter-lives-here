param(
  [string]$WorkbookPath = "$env:USERPROFILE\Downloads\FPL_Trophy_Cabinet.xlsx",
  [string]$OutputPath = "$PSScriptRoot\data.json"
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $WorkbookPath)) {
  throw "Workbook not found: $WorkbookPath"
}

function Read-Rows {
  param(
    [object]$Worksheet,
    [int]$StartRow,
    [int]$StartColumn,
    [int]$ColumnCount
  )

  $rows = @()
  $usedRows = $Worksheet.UsedRange.Rows.Count

  for ($row = $StartRow; $row -le $usedRows; $row++) {
    $firstValue = $Worksheet.Cells.Item($row, $StartColumn).Value2
    if ($null -eq $firstValue -or "$firstValue".Trim() -eq "") {
      continue
    }

    $values = @()
    for ($col = $StartColumn; $col -lt ($StartColumn + $ColumnCount); $col++) {
      $values += $Worksheet.Cells.Item($row, $col).Value2
    }
    $rows += ,$values
  }

  return $rows
}

$excel = $null
$workbook = $null

try {
  $excel = New-Object -ComObject Excel.Application
  $excel.Visible = $false
  $excel.DisplayAlerts = $false

  $workbook = $excel.Workbooks.Open($WorkbookPath)
  $excel.CalculateFullRebuild()

  $championsSheet = $workbook.Worksheets.Item("Current Champions")
  $historySheet = $workbook.Worksheets.Item("Trophy History")
  $hallSheet = $workbook.Worksheets.Item("Hall of Fame")

  $currentChampions = @(Read-Rows $championsSheet 4 1 3 | ForEach-Object {
    [ordered]@{
      competition = [string]$_[0]
      champion = [string]$_[1]
      year = [int]$_[2]
    }
  })

  $trophyHistory = @(Read-Rows $historySheet 4 1 3 | ForEach-Object {
    [ordered]@{
      year = [int]$_[0]
      competition = [string]$_[1]
      winner = [string]$_[2]
    }
  })

  $managers = @(Read-Rows $hallSheet 4 1 4 | ForEach-Object {
    [ordered]@{
      rank = [int]$_[0]
      manager = [string]$_[1]
      total = [int]$_[2]
      lastYear = [int]$_[3]
    }
  })

  $data = [ordered]@{
    groupName = "Banter Lives Here"
    sourceWorkbook = Split-Path -Leaf $WorkbookPath
    lastUpdated = (Get-Date).ToString("yyyy-MM-dd")
    currentChampions = $currentChampions
    trophyHistory = $trophyHistory
    managers = $managers
  }

  $json = $data | ConvertTo-Json -Depth 6
  Set-Content -LiteralPath $OutputPath -Value $json -Encoding UTF8

  $dataJsPath = Join-Path (Split-Path -Parent $OutputPath) "data.js"
  Set-Content -LiteralPath $dataJsPath -Value "window.TROPHY_DATA = $json;" -Encoding UTF8

  Write-Host "Updated $OutputPath"
  Write-Host "Updated $dataJsPath"
}
finally {
  if ($workbook -ne $null) {
    $workbook.Close($false) | Out-Null
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($workbook) | Out-Null
  }
  if ($excel -ne $null) {
    $excel.Quit()
    [System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel) | Out-Null
  }
  [GC]::Collect()
  [GC]::WaitForPendingFinalizers()
}
