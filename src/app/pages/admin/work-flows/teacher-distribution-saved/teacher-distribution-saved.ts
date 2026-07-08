import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Card } from 'primeng/card';
import { Avatar } from 'primeng/avatar';
import { Button } from 'primeng/button';
import { InputNumber } from 'primeng/inputnumber';
import { TeacherDistributionStore } from '../teacher-distribution/teacher-distrinution.store';
import { computed } from '@angular/core';
import { InputText } from 'primeng/inputtext';
import { InputGroup } from 'primeng/inputgroup';

@Component({
  selector: 'app-teacher-distribution-saved',
  imports: [FormsModule, Card, Avatar, Button, InputNumber, InputText, InputGroup],
  templateUrl: './teacher-distribution-saved.html'
})
export class TeacherDistributionSaved {
  protected readonly store = inject(TeacherDistributionStore);
  protected editingId = signal<string | null>(null);

  startEditing(id: string) {
    this.editingId.set(id);
  }

  stopEditing() {
    this.editingId.set(null);
  }

  updateLocalHours(item: any, hours: number) {
    item.hours = hours;
  }
  protected search = signal('');

  protected filteredSavedDistributions = computed(() => {
    const term = this.search().toLowerCase().trim();

    if (!term) return this.store.savedDistributions();

    return this.store.savedDistributions().filter(group =>
      group.teacherName.toLowerCase().includes(term)
    );
  });

  protected onSearchInput(event: Event): void {
    this.search.set((event.target as HTMLInputElement).value);
  }
}