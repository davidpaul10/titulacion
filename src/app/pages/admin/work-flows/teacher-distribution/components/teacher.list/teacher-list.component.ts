import { Component, computed, inject, signal } from '@angular/core';
import { Button } from 'primeng/button';
import { Card } from 'primeng/card';
import { Avatar } from 'primeng/avatar';
import { Dialog } from 'primeng/dialog';
import { ProgressBar } from 'primeng/progressbar';
import { InputText } from 'primeng/inputtext';
import { InputGroup } from 'primeng/inputgroup';
import { RouterLink } from '@angular/router';

import { TeacherDistributionStore } from '../../teacher-distrinution.store';
import { TeacherOption } from '../../teacher-distribution.state';

@Component({
  selector: 'app-teacher-list',
  imports: [
    Button,
    Card,
    Avatar,
    Dialog,
    ProgressBar,
    InputText,
    InputGroup,
    RouterLink
  ],
  templateUrl: './teacher-list.component.html'
})
export class TeacherListComponent {
  private readonly store = inject(TeacherDistributionStore);

  protected loading = signal(false);
  protected search = signal('');

  teachers = signal<TeacherOption[]>([
    { id: '1', name: 'Juan Pérez', email: 'juan@email.com' },
    { id: '2', name: 'María López', email: 'maria@email.com' },
    { id: '3', name: 'Carlos Andrade', email: 'carlos@email.com' }
  ]);

  protected filteredTeachers = computed(() => {
    const term = this.search().toLowerCase().trim();

    if (!term) return this.teachers();

    return this.teachers().filter(teacher =>
      teacher.name.toLowerCase().includes(term)
    );
  });

  protected onSearchInput(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }

  selectTeacher(teacher: TeacherOption) {
    this.loading.set(true);

    setTimeout(() => {
      this.store.selectTeacher(teacher);
      this.loading.set(false);
    }, 1000);
  }
}