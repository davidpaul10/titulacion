import { computed, Injectable, signal } from '@angular/core';
import {
  DistributionItem,
  INITIAL_STATE,
  TeacherDistributionState,
  TeacherOption
} from './teacher-distribution.state';

@Injectable({ providedIn: 'root' })
export class TeacherDistributionStore {
  private loadSavedDistributions() {
    const saved = sessionStorage.getItem('savedTeacherDistributions');
    return saved ? JSON.parse(saved) : [];
  }

  readonly state = signal<TeacherDistributionState>({
    ...INITIAL_STATE,
    savedDistributions: this.loadSavedDistributions()
  });

  readonly selectedTeacher = computed(() => this.state().selectedTeacher);
  readonly distributions = computed(() => this.state().distributions);
  readonly savedDistributions = computed(() => this.state().savedDistributions);

  saveTeacherDistribution(teacherId: string) {
    const distributions = this.state().distributions.filter(
      item => item.teacherId === teacherId
    );

    if (distributions.length === 0) return;

    const teacherName = distributions[0].teacherName;

    const saved = {
      teacherId,
      teacherName,
      items: distributions
    };

    this.state.update(state => {
      const newState = {
        ...state,
        savedDistributions: [
          ...state.savedDistributions,
          saved
        ],
        selectedTeacher: null,
        distributions: state.distributions.filter(
          item => item.teacherId !== teacherId
        )
      };

      sessionStorage.setItem(
        'savedTeacherDistributions',
        JSON.stringify(newState.savedDistributions)
      );

      return newState;
    });
  }

  selectTeacher(teacher: TeacherOption) {
    this.state.update(state => ({
      ...state,
      selectedTeacher: teacher,
    }));
  }

  addDistribution(distribution: DistributionItem) {
    this.state.update(state => ({
      ...state,
      distributions: [...state.distributions, distribution]
    }));
  }

  updateHours(id: string, hours: number) {
    this.state.update(state => ({
      ...state,
      distributions: state.distributions.map(item =>
        item.id === id ? { ...item, hours } : item
      )
    }));
  }

  removeDistribution(id: string) {
    this.state.update(state => ({
      ...state,
      distributions: state.distributions.filter(item => item.id !== id)
    }));
  }

  clear() {
    this.state.set(INITIAL_STATE);
  }
  removeTeacherDistributions(teacherId: string) {
    this.state.update(state => ({
      ...state,
      distributions: state.distributions.filter(item => item.teacherId !== teacherId)
    }));
  }
}