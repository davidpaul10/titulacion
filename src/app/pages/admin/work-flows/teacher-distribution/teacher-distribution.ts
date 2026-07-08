import { Component, inject } from '@angular/core';
import { Button } from 'primeng/button';
import { TeacherDistributionStore } from './teacher-distrinution.store';
import { TeacherDistributionService } from './teacher-distribution.service';
import { RouterLink } from '@angular/router';
import { TeacherListComponent } from '../teacher-distribution/components/teacher.list/teacher-list.component';
import { DistributionFormComponent } from './components/distribution-form/distribution-form.component';
import { DistributionListComponent } from './components/distribution-list/distribution-list.component';
import { TableModule } from 'primeng/table';
import { Card } from 'primeng/card';

@Component({
  selector: 'app-teacher-distribution',
  imports: [
    Button,
    TeacherListComponent,
    DistributionFormComponent,
    DistributionListComponent,
    TableModule,
    Card,
    RouterLink
  ],
  templateUrl: './teacher-distribution.html',
})
export class TeacherDistribution {
  protected readonly store = inject(TeacherDistributionStore);
  private readonly service = inject(TeacherDistributionService);

  save() {
    const payload = {
      teacherId: this.store.selectedTeacher()?.id,
      subjects: this.store.distributions().map(item => ({
        schoolPeriodId: item.schoolPeriodId,
        workdayId: item.workdayId,
        parallelId: item.parallelId,
        subjectId: item.subjectId,
        hours: item.hours
      }))
    };

    console.log('Payload distribución:', payload);

    // Cuando tengas endpoint real:
    // this.service.saveDistribution(payload).subscribe();
  }
}