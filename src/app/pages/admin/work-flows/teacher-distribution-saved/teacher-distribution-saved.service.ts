import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TeacherDistributionSavedService {
  private readonly httpClient = inject(HttpClient);
  private readonly API_URL = `${environment.API_URL}/teacher-distributions`;

  findAll() {
    return this.httpClient.get<any>(this.API_URL).pipe(
      map(response => response.data)
    );
  }

  updateHours(id: string, hours: number) {
    return this.httpClient.put<any>(`${this.API_URL}/${id}`, { hours }).pipe(
      map(response => response.data)
    );
  }

  remove(id: string) {
    return this.httpClient.delete<any>(`${this.API_URL}/${id}`).pipe(
      map(response => response.data)
    );
  }
}