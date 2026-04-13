import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Auto } from '../interfaces/auto.interface';

@Injectable({
    providedIn: 'root'
})
export class AutoService {

    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/autos';

    getAutos() {
        return this.http.get<Auto[]>(this.apiUrl);
    }

    getAutoById(id: number) {
        return this.http.get<Auto>(`${this.apiUrl}/${id}`);
    }

    createAuto(auto: Auto) {
        return this.http.post(this.apiUrl, auto);
    }

    updateAuto(id: number, auto: Auto) {
        return this.http.put(`${this.apiUrl}/${id}`, auto);
    }

    deleteAuto(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`);
    }
}