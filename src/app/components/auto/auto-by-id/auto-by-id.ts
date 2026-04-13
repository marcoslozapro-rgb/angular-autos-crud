import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AutoService } from '../../../services/auto.service';

@Component({
    selector: 'app-auto-by-id',
    imports: [ReactiveFormsModule],
    templateUrl: './auto-by-id.html',
})
export default class AutoById implements OnInit {

    private fb = inject(FormBuilder);
    private autoService = inject(AutoService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    public autoId: number = 0;

    autoForm = this.fb.group({
        id: [0],
        marca: ['', Validators.required],
        modelo: ['', Validators.required],
        year: [0, Validators.required],
        color: ['', Validators.required],
    });

    ngOnInit(): void {
        this.autoId = Number(this.route.snapshot.paramMap.get('id'));

        this.autoService.getAutoById(this.autoId).subscribe(auto => {
            this.autoForm.patchValue(auto);
        });
    }

    onSubmit() {
        this.autoService.updateAuto(this.autoId, this.autoForm.getRawValue() as any)
            .subscribe(() => {
                this.router.navigate(['/autos']);
            });
    }

    onCancel() {
        this.router.navigate(['/autos']);
    }
}