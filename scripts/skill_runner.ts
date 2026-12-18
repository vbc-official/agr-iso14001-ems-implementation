import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "392",
  "slug": "agr-iso14001-ems-implementation",
  "title": "Triển khai Hệ thống quản lý môi trường ISO 14001 cho cơ sở sản xuất",
  "description": "Hướng dẫn từng bước xây dựng, vận hành và đánh giá nội bộ Hệ thống quản lý môi trường (EMS) theo tiêu chuẩn ISO 14001:2015 cho nhà máy chế biến nông sản, thực phẩm và cơ sở sản xuất công nghiệp.",
  "category": "Nông nghiệp, OCOP, HTX & ESG Xanh",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Quy trình sản xuất & công suất",
      "detail": "Sơ đồ quy trình công nghệ từ nhập nguyên liệu đến thành phẩm, công suất thiết kế và các công đoạn phụ trợ (lò hơi, máy nén lạnh, trạm xử lý nước thải)."
    },
    {
      "field": "Hồ sơ pháp lý môi trường hiện có",
      "detail": "ĐTM / Giấy phép môi trường / Đăng ký môi trường, sổ giao nhận chất thải nguy hại (CTNH), báo cáo công tác bảo vệ môi trường hàng năm."
    },
    {
      "field": "Nguồn thải & sự cố tiềm ẩn",
      "detail": "Các dòng nước thải, khí thải, rác thải sinh hoạt/công nghiệp/nguy hại, hóa chất sử dụng và nguy cơ cháy nổ, tràn đổ hóa chất."
    },
    {
      "field": "Cơ cấu nhân sự EMS",
      "detail": "Đại diện lãnh đạo hoặc Ban ISO/EHS phụ trách vận hành hệ thống."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Phân tích bối cảnh tổ chức (Điều khoản 4) và Chính sách môi trường (Điều khoản 5)",
      "actions": [
        "Xác định các vấn đề nội bộ/bên ngoài và yêu cầu của các bên quan tâm (cơ quan môi trường, cộng đồng dân cư, khách hàng); xác định rõ Phạm vi áp dụng của EMS.",
        "Ban hành Chính sách môi trường có cam kết bảo vệ môi trường, ngăn ngừa ô nhiễm, tuân thủ nghĩa vụ pháp luật và cải tiến liên tục."
      ]
    },
    {
      "stepTitle": "Nhận diện Khía cạnh môi trường và Sổ đăng ký nghĩa vụ tuân thủ (Điều khoản 6)",
      "actions": [
        "Lập Bảng đánh giá Khía cạnh môi trường (Environmental Aspects & Impacts) cho từng công đoạn ở 3 trạng thái: Bình thường, Bất thường (bảo trì, khởi động lò), và Khẩn cấp (rò rỉ amoniac/dầu, cháy nổ).",
        "Xây dựng Danh mục cập nhật các văn bản pháp luật môi trường Việt Nam áp dụng cho nhà máy và thiết lập Mục tiêu môi trường đo lường được (ví dụ: giảm 10% lượng nước dùng/tấn sản phẩm)."
      ]
    },
    {
      "stepTitle": "Thiết lập Kiểm soát vận hành và Ứng phó tình huống khẩn cấp (Điều khoản 8)",
      "actions": [
        "Soạn các quy trình kiểm soát vận hành (SOP) cho khu vực lưu giữ chất thải nguy hại (mái che, gờ chống tràn, nhãn mác), kho hóa chất (có MSDS tiếng Việt) và trạm xử lý nước thải.",
        "Xây dựng Kế hoạch ứng phó sự cố tràn đổ hóa chất/rò rỉ môi chất lạnh/cháy nổ và tổ chức diễn tập thực tế hàng năm (có biên bản và hình ảnh)."
      ]
    },
    {
      "stepTitle": "Đo lường, Đánh giá tuân thủ pháp luật và Đánh giá nội bộ (Điều khoản 9)",
      "actions": [
        "Thực hiện quan trắc môi trường định kỳ đúng tần suất trong Giấy phép môi trường và lập Biên bản đánh giá sự tuân thủ nghĩa vụ pháp luật.",
        "Đào tạo đội ngũ đánh giá viên nội bộ và thực hiện Đánh giá nội bộ (Internal Audit) toàn bộ các điều khoản từ 4 đến 10 của ISO 14001:2015."
      ]
    },
    {
      "stepTitle": "Họp Xem xét của lãnh đạo và Đánh giá chứng nhận Stage 1 & Stage 2",
      "actions": [
        "Tổ chức cuộc họp Xem xét của lãnh đạo (Management Review) tổng kết hiệu lực hệ thống, kết quả quan trắc và các hành động khắc phục (CAR).",
        "Phối hợp với Tổ chức chứng nhận thực hiện đánh giá tài liệu (Stage 1) và đánh giá thực địa nhà máy (Stage 2) để nhận chứng chỉ ISO 14001:2015."
      ]
    }
  ],
  "rules": [
    "Nguyên tắc chấm điểm Khía cạnh môi trường có ý nghĩa (SEA): `Điểm rủi ro = Mức độ nghiêm trọng (S) x Tần suất xảy ra (F) + Mức độ tuân thủ pháp luật (L)`. Các khía cạnh vượt ngưỡng điểm chuẩn phải được kiểm soát bằng SOP hoặc mục tiêu cải tiến.",
    "Quy định lưu giữ Chất thải nguy hại (Thông tư 02/2022/TT-BTNMT): Kho CTNH phải có nền chống thấm, mái che kín mưa, đê/gờ bao chống tràn dung tích >= 110% thể tích thùng chứa lớn nhất, có biển cảnh báo và chứng từ giao cho đơn vị có giấy phép xử lý.",
    "Chu kỳ PDCA (Plan - Do - Check - Act) của ISO 14001:2015 đòi hỏi bằng chứng vận hành thực tế tối thiểu 3 tháng trước khi đánh giá chứng nhận Stage 2."
  ],
  "pitfalls": [
    "Bỏ sót nghĩa vụ tuân thủ pháp luật Việt Nam (ví dụ hết hạn Giấy phép môi trường, không có hợp đồng thu gom CTNH hoặc chậm nộp Báo cáo công tác bảo vệ môi trường trước 15/01 hàng năm) - đây là lỗi nặng (Major NC) khiến trượt chứng nhận ngay.",
    "Kho hóa chất không có bảng chỉ dẫn an toàn hóa chất (MSDS) bằng tiếng Việt và không có bộ dụng cụ ứng cứu tràn đổ (Spill Kit).",
    "Không tổ chức diễn tập ứng phó sự cố môi trường thực tế mà chỉ có kế hoạch trên giấy."
  ],
  "checklist": [
    "Bảng nhận diện và chấm điểm Khía cạnh môi trường (Environmental Aspects Register)",
    "Sổ đăng ký và Đánh giá tuân thủ pháp luật môi trường Việt Nam",
    "Bộ SOP kiểm soát kho hóa chất, kho chất thải nguy hại và kịch bản diễn tập sự cố",
    "Checklist chuẩn bị đánh giá nội bộ và đánh giá chứng nhận ISO 14001:2015 Stage 1 & 2"
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
