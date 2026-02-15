import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PricingService } from '../../services/pricing';

@Component({
  selector: 'app-pricing-upload',
  imports: [CommonModule],
  templateUrl: './pricing-upload.html',
  styleUrl: './pricing-upload.scss',
})
export class PricingUpload {
  selectedFile: File | null = null;
  uploadStatus: string = '';
  isUploading: boolean = false;

  constructor(private pricingService: PricingService) { }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onUpload() {
    if (!this.selectedFile) return;

    this.isUploading = true;
    this.uploadStatus = 'Uploading...';

    this.pricingService.uploadPricing(this.selectedFile).subscribe({
      next: (response) => {
        this.isUploading = false;
        this.uploadStatus = `Upload started! Job ID: ${response.jobId}`;
      },
      error: (error) => {
        this.isUploading = false;
        this.uploadStatus = 'Upload failed.';
        console.error(error);
      }
    });
  }
}
