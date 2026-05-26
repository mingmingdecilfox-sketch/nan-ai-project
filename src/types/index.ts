export type CharacterId = "nan" | "thanwa";

export interface Character {
  id: CharacterId;
  name: string;
  title: string;
  description: string;
  expertise: string[];
  color: string;
  emoji: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export interface UserSession {
  studentId: string;
  displayName: string;
  isAuthenticated: boolean;
}

export interface CollegeInfo {
  college: {
    name: string;
    name_en: string;
    motto: string;
    address: string;
    phone: string;
    fax: string;
    email: string;
    website: string;
    office_hours: string;
  };
  departments: Array<{
    id: string;
    name: string;
    description: string;
    duration_years: number;
    qualification: string;
  }>;
  registration: {
    new_student_period: string;
    required_documents: string[];
    tuition_note: string;
    contact_office: string;
  };
  activities: Array<{
    name: string;
    schedule: string;
    location: string;
  }>;
  rules: string[];
  continuing_education: {
    pathways: string[];
    scholarships: string;
  };
}
