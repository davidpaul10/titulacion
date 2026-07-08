import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputNumber } from 'primeng/inputnumber';
import { Button } from 'primeng/button';
import { TeacherDistributionStore } from '../../teacher-distrinution.store';
import { forkJoin } from 'rxjs';
import { TeacherDistributionService } from '../../teacher-distribution.service';
import { TableModule } from 'primeng/table';
import { Card } from 'primeng/card';
import { Dialog } from 'primeng/dialog';
import { ProgressBar } from 'primeng/progressbar';
import { signal } from '@angular/core';

@Component({
  selector: 'app-distribution-list',
  imports: [FormsModule, InputNumber, Button, TableModule, Card, Dialog, ProgressBar],
  templateUrl: './distribution-list.component.html',
})
export class DistributionListComponent {
  protected readonly store = inject(TeacherDistributionStore);
  private readonly service = inject(TeacherDistributionService);
  protected loading = signal(false);
  protected successModal = signal(false);
  protected savedTeacherName = signal('');
  
  groupedDistributions = computed(() => {
    const groups: any[] = [];

    this.store.distributions().forEach(item => {
      let group = groups.find(g => g.teacherId === item.teacherId);

      if (!group) {
        group = {
          teacherId: item.teacherId,
          teacherName: item.teacherName,
          items: []
        };
        groups.push(group);
      }

      group.items.push(item);
    });

    return groups;
  });

  updateHours(id: string, hours: number) {
    this.store.updateHours(id, hours);
  }

  remove(id: string) {
    this.store.removeDistribution(id);
  }

  removeTeacher(teacherId: string) {
    this.store.removeTeacherDistributions(teacherId);
  }
  saveTeacher(teacherId: string) {
    const group = this.groupedDistributions().find(
      item => item.teacherId === teacherId
    );

    if (!group) return;

    this.loading.set(true);

    setTimeout(() => {
      this.store.saveTeacherDistribution(teacherId);

      this.savedTeacherName.set(group.teacherName);
      this.loading.set(false);
      this.successModal.set(true);
    }, 1500);
  }
}