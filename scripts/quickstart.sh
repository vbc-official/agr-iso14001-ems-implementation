#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="392"
SKILL_SLUG="agr-iso14001-ems-implementation"
REPO_URL="https://github.com/vbc-official/agr-iso14001-ems-implementation.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Quy trình sản xuất & công suất" "Sơ đồ quy trình công nghệ từ nhập nguyên liệu đến thành phẩm, công suất thiết kế và các công đoạn phụ trợ (lò hơi, máy nén lạnh, trạm xử lý nước thải)."
  printf '  - %s: %s\n' "Hồ sơ pháp lý môi trường hiện có" "ĐTM / Giấy phép môi trường / Đăng ký môi trường, sổ giao nhận chất thải nguy hại (CTNH), báo cáo công tác bảo vệ môi trường hàng năm."
  printf '  - %s: %s\n' "Nguồn thải & sự cố tiềm ẩn" "Các dòng nước thải, khí thải, rác thải sinh hoạt/công nghiệp/nguy hại, hóa chất sử dụng và nguy cơ cháy nổ, tràn đổ hóa chất."
  printf '  - %s: %s\n' "Cơ cấu nhân sự EMS" "Đại diện lãnh đạo hoặc Ban ISO/EHS phụ trách vận hành hệ thống."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng nhận diện và chấm điểm Khía cạnh môi trường (Environmental Aspects Register)"
  printf '%s\n' "2. [ ] Sổ đăng ký và Đánh giá tuân thủ pháp luật môi trường Việt Nam"
  printf '%s\n' "3. [ ] Bộ SOP kiểm soát kho hóa chất, kho chất thải nguy hại và kịch bản diễn tập sự cố"
  printf '%s\n' "4. [ ] Checklist chuẩn bị đánh giá nội bộ và đánh giá chứng nhận ISO 14001:2015 Stage 1 & 2"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
