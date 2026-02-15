import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PricingService, PricingRecord } from '../../services/pricing';

@Component({
  selector: 'app-pricing-edit',
  imports: [CommonModule, FormsModule],
  templateUrl: './pricing-edit.html',
  styleUrl: './pricing-edit.scss',
})
export class PricingEdit implements OnInit {
  record: PricingRecord | null = null;
  isLoading = true;
  isSaving = false;
  error: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pricingService: PricingService
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.pricingService.getPricingById(Number(id)).subscribe({
        next: (data) => {
          this.record = data;
          this.isLoading = false;
        },
        error: (err) => {
          this.error = 'Failed to load record';
          this.isLoading = false;
          console.error(err);
        }
      });
    } else {
      this.error = 'Invalid ID';
      this.isLoading = false;
    }
  }

  onSave() {
    if (!this.record) return;
    this.isSaving = true;
    this.pricingService.updatePricing(this.record.id, this.record).subscribe({
      next: () => {
        this.isSaving = false;
        this.router.navigate(['/pricing']);
      },
      error: (err) => {
        this.error = 'Failed to save record';
        this.isSaving = false;
        console.error(err);
      }
    });
  }

  onCancel() {
    this.router.navigate(['/pricing']);
  }
}
