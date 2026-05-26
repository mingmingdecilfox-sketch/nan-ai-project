import { readFile } from "fs/promises";
import path from "path";
import type { CollegeInfo } from "@/types";

function formatCollegeInfo(info: CollegeInfo): string {
  const { college, departments, registration, activities, rules, continuing_education } =
    info;

  const deptLines = departments
    .map(
      (d) =>
        `- แผนก${d.name}: ${d.description} (${d.qualification}, ${d.duration_years} ปี)`
    )
    .join("\n");

  const docLines = registration.required_documents.map((d) => `- ${d}`).join("\n");
  const activityLines = activities
    .map((a) => `- ${a.name}: ${a.schedule} @ ${a.location}`)
    .join("\n");
  const ruleLines = rules.map((r) => `- ${r}`).join("\n");
  const pathwayLines = continuing_education.pathways
    .map((p) => `- ${p}`)
    .join("\n");

  return [
    "## ข้อมูลทั่วไป",
    `- ชื่อ: ${college.name} (${college.name_en})`,
    `- คติพจน์: ${college.motto}`,
    `- ที่อยู่: ${college.address}`,
    `- โทร: ${college.phone} | แฟกซ์: ${college.fax}`,
    `- อีเมล: ${college.email}`,
    `- เว็บไซต์: ${college.website}`,
    `- เวลาทำการ: ${college.office_hours}`,
    "",
    "## การสมัครและทะเบียน",
    `- รับสมัครนักเรียนใหม่: ${registration.new_student_period}`,
    `- เอกสารที่ต้องใช้:\n${docLines}`,
    `- ค่าเล่าเรียน: ${registration.tuition_note}`,
    `- ติดต่อ: ${registration.contact_office}`,
    "",
    "## แผนกวิชา",
    deptLines,
    "",
    "## กิจกรรม",
    activityLines,
    "",
    "## กฎระเบียบ",
    ruleLines,
    "",
    "## เรียนต่อ",
    pathwayLines,
    `- ทุนการศึกษา: ${continuing_education.scholarships}`,
  ].join("\n");
}

export async function readCollegeKnowledge(): Promise<string> {
  const dataDir = path.join(process.cwd(), "data");
  const txtPath = path.join(dataDir, "college-info.txt");

  try {
    return (await readFile(txtPath, "utf-8")).trim();
  } catch {
    const jsonPath = path.join(dataDir, "college_info.json");
    const raw = await readFile(jsonPath, "utf-8");
    return formatCollegeInfo(JSON.parse(raw) as CollegeInfo);
  }
}
