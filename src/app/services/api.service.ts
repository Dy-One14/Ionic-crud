import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface Mahasiswa {
id?: number;
nama: string;
nim: string;
jurusan: string;
}
@Injectable({
providedIn: 'root',
})
export class ApiService {
private baseUrl = 'http://localhost/api/mahasiswa.php';
constructor(private http: HttpClient) {}
getMahasiswa(): Observable<Mahasiswa[]> {
return this.http.get<Mahasiswa[]>(this.baseUrl);
}
getMahasiswaById(id: number): Observable<Mahasiswa> {
return this.http.get<Mahasiswa>(`${this.baseUrl}?id=${id}`);
}
addMahasiswa(data: Mahasiswa): Observable<any> {
return this.http.post<any>(this.baseUrl, data);
}
updateMahasiswa(id: number, data: Mahasiswa): Observable<any> {
return this.http.put<any>(`${this.baseUrl}?id=${id}`, data);
}
deleteMahasiswa(id: number): Observable<any> {
return this.http.delete<any>(`${this.baseUrl}?id=${id}`);
}
}

