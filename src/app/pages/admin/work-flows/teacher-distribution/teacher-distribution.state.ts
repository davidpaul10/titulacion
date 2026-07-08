export interface TeacherDistributionState {
  selectedTeacher: TeacherOption | null;
  distributions: DistributionItem[];
  savedDistributions: SavedDistribution[];
}

export interface TeacherOption {
  id: string;
  name: string;
  email?: string;
}

export interface OptionItem {
  id: string;
  name: string;
}

export interface DistributionItem {
  id: string;

  teacherId: string;
  teacherName: string;

  schoolPeriodId: string;
  schoolPeriodName: string;

  workdayId: string;
  workdayName: string;

  parallelId: string;
  parallelName: string;

  subjectId: string;
  subjectName: string;

  hours: number;
}

export const INITIAL_STATE: TeacherDistributionState = {
  selectedTeacher: null,
  distributions: [],
  savedDistributions: []
};

export interface SavedDistribution {
  teacherId: string;
  teacherName: string;
  items: DistributionItem[];
}