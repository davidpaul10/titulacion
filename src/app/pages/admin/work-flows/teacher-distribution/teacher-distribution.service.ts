import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class TeacherDistributionService {
  private readonly httpClient = inject(HttpClient);
  private readonly API_URL = `${environment.API_URL}/teacher-distributions`;

  create(payload: any) {
    return this.httpClient.post<any>(this.API_URL, payload).pipe(
      map(response => response.data)
    );
  }
}