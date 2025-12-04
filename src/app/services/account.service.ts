import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable } from 'rxjs';
import { Department } from '../models/department';
import { environment } from '../../environments/environment';

 @Injectable({
  providedIn: "root"
})
export class AccountService {
  constructor(private http: HttpClient) {}

  async getDepartments(): Promise<Observable<Department[]>> {
    return await this.http.get<Department[]>(`${environment.apiUrl}/api/departments`);
  }

  //async getAllDepartments(): Promise<any> {
  getAllDepartments(): Observable<Department[]> {
    return  this.http.get<Department[]>(`${environment.apiUrl}/api/departments`)
    .pipe(
      catchError((error) => {
        throw error.message || 'Server Error';
      })
    );
  }

  getDepartmentById(id: number): Observable<Department> {
    return this.http.get<Department>(`${environment.apiUrl}/api/departments/${id}`);
  }
  
  updateDepartment(department: Department): Observable<Department> {
    return this.http.put<Department>(`${environment.apiUrl}/api/departments/${department.Id}`, department);
  }

  addDepartment(department: Department): Observable<Department> {
    return this.http.post<Department>(`${environment.apiUrl}/api/departments`, department);
  }

  deleteDepartment(id: number): Observable<void> {
    return this.http.delete<void>(`${environment.apiUrl}/api/departments/${id}`);
  }
}
