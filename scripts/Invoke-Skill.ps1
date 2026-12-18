<#
.SYNOPSIS
PowerShell runner for standalone skill repository agr-iso14001-ems-implementation.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/agr-iso14001-ems-implementation'
)

$ErrorActionPreference = 'Stop'
$SkillId = '392'
$SkillSlug = 'agr-iso14001-ems-implementation'
$RepoUrl = 'https://github.com/vbc-official/agr-iso14001-ems-implementation.git'

$RequiredInputs = @(
    @{ Field = 'Quy trình sản xuất & công suất'; Detail = 'Sơ đồ quy trình công nghệ từ nhập nguyên liệu đến thành phẩm, công suất thiết kế và các công đoạn phụ trợ (lò hơi, máy nén lạnh, trạm xử lý nước thải).' },
    @{ Field = 'Hồ sơ pháp lý môi trường hiện có'; Detail = 'ĐTM / Giấy phép môi trường / Đăng ký môi trường, sổ giao nhận chất thải nguy hại (CTNH), báo cáo công tác bảo vệ môi trường hàng năm.' },
    @{ Field = 'Nguồn thải & sự cố tiềm ẩn'; Detail = 'Các dòng nước thải, khí thải, rác thải sinh hoạt/công nghiệp/nguy hại, hóa chất sử dụng và nguy cơ cháy nổ, tràn đổ hóa chất.' },
    @{ Field = 'Cơ cấu nhân sự EMS'; Detail = 'Đại diện lãnh đạo hoặc Ban ISO/EHS phụ trách vận hành hệ thống.' }
)
$Checklist = @(
    'Bảng nhận diện và chấm điểm Khía cạnh môi trường (Environmental Aspects Register)',
    'Sổ đăng ký và Đánh giá tuân thủ pháp luật môi trường Việt Nam',
    'Bộ SOP kiểm soát kho hóa chất, kho chất thải nguy hại và kịch bản diễn tập sự cố',
    'Checklist chuẩn bị đánh giá nội bộ và đánh giá chứng nhận ISO 14001:2015 Stage 1 & 2'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Triển khai Hệ thống quản lý môi trường ISO 14001 cho cơ sở sản xuất'
            Category = 'Nông nghiệp, OCOP, HTX & ESG Xanh'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
