const MIN_ID_LENGTH = 5;
const MAX_ID_LENGTH = 12;

export interface AuthValidation {
  valid: boolean;
  error?: string;
}

export function validateStudentId(studentId: string): AuthValidation {
  const trimmed = studentId.trim();

  if (!trimmed) {
    return { valid: false, error: "กรุณากรอกรหัสนักเรียน" };
  }

  if (!/^[a-zA-Z0-9]+$/.test(trimmed)) {
    return { valid: false, error: "รหัสนักเรียนต้องเป็นตัวอักษรหรือตัวเลขเท่านั้น" };
  }

  if (trimmed.length < MIN_ID_LENGTH || trimmed.length > MAX_ID_LENGTH) {
    return {
      valid: false,
      error: `รหัสนักเรียนต้องมีความยาว ${MIN_ID_LENGTH}-${MAX_ID_LENGTH} ตัวอักษร`,
    };
  }

  return { valid: true };
}

export function validateDisplayName(name: string): AuthValidation {
  const trimmed = name.trim();

  if (trimmed.length > 50) {
    return { valid: false, error: "ชื่อแสดงยาวเกินไป (สูงสุด 50 ตัวอักษร)" };
  }

  return { valid: true };
}

/**
 * Mock authentication — accepts demo IDs or any valid-format ID for development.
 */
export async function mockAuthenticate(
  studentId: string,
  displayName: string
): Promise<{ success: boolean; error?: string }> {
  const idCheck = validateStudentId(studentId);
  if (!idCheck.valid) return { success: false, error: idCheck.error };

  const nameCheck = validateDisplayName(displayName);
  if (!nameCheck.valid) return { success: false, error: nameCheck.error };

  await new Promise((r) => setTimeout(r, 600));
  return { success: true };
}
