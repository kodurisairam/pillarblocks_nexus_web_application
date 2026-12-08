import { Component, OnInit } from '@angular/core';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { RsbService } from 'src/app/service/rsb.service';

@Component({
  selector: 'app-failed-payments',
  templateUrl: './failed-payments.component.html',
  styleUrls: ['./failed-payments.component.css']
})
export class FailedPaymentsComponent implements OnInit {

  failedPayments: any[] = [];

  constructor(
    private rsbService: RsbService,
    public lookupModel: RsbLookupModel
  ) {}

  ngOnInit(): void {
    this.failedPaymentsList();
  }

  failedPaymentsList(): void {
    this.rsbService.getMyBills(2).subscribe((res: any) => {

      console.log('Failed Payments API Response:', res);

      this.failedPayments = res.contents;

      console.log('Failed Payments Table Data:', this.failedPayments);
    });
  }
}