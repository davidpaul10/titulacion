import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Select } from 'primeng/select';
import { InputNumber } from 'primeng/inputnumber';
import { Button } from 'primeng/button';
import { Dialog } from 'primeng/dialog';
import { TeacherDistributionStore } from '../../teacher-distrinution.store';
import { DistributionItem, OptionItem } from '../../teacher-distribution.state';

@Component({
  selector: 'app-distribution-form',
  imports: [
    FormsModule,
    Select,
    InputNumber,
    Button,
    Dialog
  ],
  templateUrl: './distribution-form.component.html'
})
export class DistributionFormComponent {
  private readonly store = inject(TeacherDistributionStore);
  protected errorModal = signal(false);
  protected errors = signal<string[]>([]);

  schoolPeriods = signal<OptionItem[]>([
    { id: '1', name: '2025-2026' },
    { id: '2', name: '2026-2027' }
  ]);

  workdays = signal<OptionItem[]>([
    { id: '1', name: '07:00 - 12:00' },
    { id: '2', name: '12:00 - 17:00' },
    { id: '3', name: '17:00 - 21:00' }
  ]);

  parallels = signal<OptionItem[]>([
    { id: '1', name: 'A' },
    { id: '2', name: 'B' },
    { id: '3', name: 'C' }
  ]);

  subjects = signal<OptionItem[]>([
    { id: '1', name: 'Programación I' },
    { id: '2', name: 'Base de Datos' },
    { id: '3', name: 'Arquitectura de Software' }
  ]);

  selectedSchoolPeriod = signal<OptionItem | null>(null);
  selectedWorkday = signal<OptionItem | null>(null);
  selectedParallel = signal<OptionItem | null>(null);
  selectedSubject = signal<OptionItem | null>(null);
  hours = signal<number>(0);

  addDistribution() {
    const errors: string[] = [];
    const teacher = this.store.selectedTeacher();

    if (!teacher) {
      errors.push('Debe seleccionar un docente.');
    }

    if (!this.selectedSchoolPeriod()) {
      errors.push('El período es requerido.');
    }

    if (!this.selectedWorkday()) {
      errors.push('La jornada es requerida.');
    }

    if (!this.selectedParallel()) {
      errors.push('El paralelo es requerido.');
    }

    if (!this.selectedSubject()) {
      errors.push('La asignatura es requerida.');
    }

    if (!this.hours() || this.hours() <= 0) {
      errors.push('Las horas deben ser mayores a 0.');
    }

    if (errors.length > 0) {
      this.errors.set(errors);
      this.errorModal.set(true);
      return;
    }

    const distribution: DistributionItem = {
      id: crypto.randomUUID(),

      teacherId: teacher!.id,
      teacherName: teacher!.name,

      schoolPeriodId: this.selectedSchoolPeriod()!.id,
      schoolPeriodName: this.selectedSchoolPeriod()!.name,

      workdayId: this.selectedWorkday()!.id,
      workdayName: this.selectedWorkday()!.name,

      parallelId: this.selectedParallel()!.id,
      parallelName: this.selectedParallel()!.name,

      subjectId: this.selectedSubject()!.id,
      subjectName: this.selectedSubject()!.name,

      hours: this.hours()
    };

    this.store.addDistribution(distribution);

    this.selectedSchoolPeriod.set(null);
    this.selectedWorkday.set(null);
    this.selectedParallel.set(null);
    this.selectedSubject.set(null);
    this.hours.set(0);
  }
}