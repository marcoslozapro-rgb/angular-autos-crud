import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AutoService } from '../../../services/auto.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-auto-create',
    imports: [ReactiveFormsModule],
    templateUrl: './auto-create.html',
})
export default class AutoCreate {

    private fb = inject(FormBuilder);
    private autoService = inject(AutoService);
    private router = inject(Router);

    autoForm = this.fb.group({
        id: [null],
        marca: ['', Validators.required],
        modelo: ['', Validators.required],
        year: [2020, Validators.required],
        color: ['', Validators.required],
    });

    onSubmit() {
        if (this.autoForm.valid) {

            const newAuto = this.autoForm.getRawValue() as any;

            delete newAuto.id;

            this.autoService.createAuto(newAuto)
                .subscribe(() => this.router.navigate(['/autos']));
        }
    }

    onCancel() {
        this.router.navigate(['/autos']);
    }
}