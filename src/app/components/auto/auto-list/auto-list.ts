import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { AutoService } from '../../../services/auto.service';
import { Auto } from '../../../interfaces/auto.interface';

@Component({
    selector: 'app-auto-list',
    imports: [AsyncPipe],
    templateUrl: './auto-list.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AutoList {

    private autoService = inject(AutoService);
    private router = inject(Router);

    public autos$: Observable<Auto[]> = this.autoService.getAutos();
    public isDeleting = signal<number | null>(null);

    onAddAuto(): void {
        this.router.navigate(['/autos/create-auto']);
    }

    onEditAuto(id: number): void {
        this.router.navigate(['/autos', id]);
    }

    onDeleteAuto(id: number): void {
        if (confirm('Eliminar auto?')) {
            this.autoService.deleteAuto(id).subscribe(() => {
                this.autos$ = this.autoService.getAutos();
            });
        }
    }
}