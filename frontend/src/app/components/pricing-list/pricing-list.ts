import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { PricingService, PricingRecord, SearchResponse } from '../../services/pricing';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-pricing-list',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './pricing-list.html',
  styleUrl: './pricing-list.scss',
})
export class PricingList implements OnInit {
  pricingRecords: PricingRecord[] = [];
  totalRecords: number = 0;
  currentPage: number = 1;
  pageSize: number = 10;
  totalPages: number = 0;

  searchFilters: any = {
    storeId: '',
    sku: '',
    productName: '',
    dateFrom: '',
    dateTo: ''
  };

  private searchSubject = new Subject<void>();

  constructor(private pricingService: PricingService, private router: Router) {
    this.searchSubject.pipe(
      debounceTime(500)
    ).subscribe(() => {
      this.currentPage = 1;
      this.loadPricing();
    });
  }

  ngOnInit() {
    this.loadPricing();
  }

  onSearchChange() {
    this.searchSubject.next();
  }

  loadPricing() {
    this.pricingService.searchPricing(this.searchFilters, this.currentPage, this.pageSize)
      .subscribe({
        next: (response: SearchResponse) => {
          this.pricingRecords = response.data;
          this.totalRecords = response.meta.total;
          this.totalPages = response.meta.totalPages;
        },
        error: (error) => console.error(error)
      });
  }

  onPageChange(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadPricing();
    }
  }

  editRecord(id: number) {
    this.router.navigate(['/edit', id]);
  }

  protected min(a: number, b: number): number {
    return Math.min(a, b);
  }
}
