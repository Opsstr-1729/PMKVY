export interface Course {
  sNo: number;
  district: string;
  institutionName: string;
  address: string;
  sector: string;
  jobRole: string;
  qpCode: string;
  level: string;
  version: string;
  durationHours: number;
}

export interface FilterState {
  district: string;
  sector: string;
  searchQuery: string;
}
