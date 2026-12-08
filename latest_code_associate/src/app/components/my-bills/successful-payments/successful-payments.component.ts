import { Component, OnInit } from '@angular/core';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { RsbService } from 'src/app/service/rsb.service';

@Component({
  selector: 'app-successful-payments',
  templateUrl: './successful-payments.component.html',
  styleUrls: ['./successful-payments.component.css']
})
export class SuccessfulPaymentsComponent implements OnInit {

  successfulPayments: any[] = [];

  constructor(
    private rsbService: RsbService,
    public lookupModel: RsbLookupModel
  ) {}

  ngOnInit(): void {
    this.sucessPayments();
  }

  sucessPayments(): void {
    this.rsbService.getMyBills(1).subscribe((res: any) => {

      console.log('Successful Payments API Response:', res);

      this.successfulPayments = res.contents;

      console.log(
        'Successful Payments Table Data:',
        this.successfulPayments
      );
    });
  }
getInvoice(paymentId: string, amount: number): void {

  this.rsbService.generateInvoice(paymentId, amount)
    .subscribe({
      next: (res: any) => {

        console.log('Invoice response:', res);

        const blob = new Blob(
          [res],
          { type: 'application/pdf' }
        );

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `invoice.pdf`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        window.URL.revokeObjectURL(url);
      },

      error: (error) => {
        console.error('Invoice download failed:', error);
      }
    });
}
}