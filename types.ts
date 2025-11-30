
export interface Part {
  type: string;
  subject: string;
  topic: string;
  source?: string;
  tests?: string;
  notes?: string;
}

export interface Day {
  dayName: string;
  parts: Part[];
}

export interface Week {
  weekNumber: number;
  days: Day[];
}

export interface PlanData {
  summary?: string;
  weeks: Week[];
}

export interface HeaderInfo {
  studentName: string;
  consultantName: string;
  startDate: string;
  orgName: string;
}
