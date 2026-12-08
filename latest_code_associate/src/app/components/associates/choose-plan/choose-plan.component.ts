import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { RsbService } from 'src/app/service/rsb.service';
import { UploadProgressComponent } from 'src/app/shared/components/upload-progress/upload-progress.component';
import { MessageService, BUS_EVENTS } from 'src/app/common/events/message.service';
import { Message } from 'src/app/common/events/message';

declare var Razorpay: any;



@Component({
  selector: 'app-choose-plan',
  templateUrl: './choose-plan.component.html',
  styleUrls: ['./choose-plan.component.css']
})
export class ChoosePlanComponent implements OnInit {
  razorPayOptions = {
    key: 'rzp_live_TRWUkWkp6Cnhw7',
    // key: 'rzp_test_LHeG5ETncPB4Pv',
    amount: 0,
    currency: 'INR',
    planId: '',
    subPlanId: '',
    name: '',
    description: "Live Transaction",
    order_id: '',
    handler: (response) => {
      this.responseHandler(response);
    },
    prefill: {},
    modal: {}
    
  }
  isMobileLayout:boolean=false;
  associateId:any;
  profession: string = '';

selectedProfession: string = '';
activePlans: any[] = [];
selectedTab: 'monthly' | 'yearly' = 'monthly';
currentPlanId: string | null = null;
currentPlanName: string = 'No Plan';
hasPaidPlan: boolean = false;
currentPlanExpiryDate: string = 'N/A';

@ViewChild('professionModal') professionModal!: TemplateRef<any>;

professionForm = this.fb.group({
  profession: ['', Validators.required]
});
  

  constructor(
    private fb: FormBuilder,
    public lookupModel: RsbLookupModel,
    private rsbService: RsbService,
    private toastrService: ToastrService,
    private modalService: NgbModal,
    private messageService: MessageService,
  ) { }

  ngOnInit(): void {
    this.isMobileLayout = window.innerWidth <= 1024;
    window.onresize = () => this.isMobileLayout = window.innerWidth <= 1024;

this.getActivePlans();


  }
  getActivePlans(): void {
  this.rsbService.activeWithAssociateProfile().subscribe(
    (res) => {
      console.log('Active Plans Response:', res);

      // Get all available plans dynamically
      this.activePlans = res?.contents?.activePlans || [];

      console.log('Active Plans:', this.activePlans);

      // Get current selected/paid plan
      const selectedPlan = res?.contents?.selectedActivePlan;

      if (
        selectedPlan &&
        selectedPlan.hasPaidPlan === true &&
        selectedPlan.isExpired === false
      ) {
        this.currentPlanId = selectedPlan.planId;
        this.currentPlanName = selectedPlan.planName;
        this.hasPaidPlan = true;

        if (selectedPlan.expiryDate) {
          const date = new Date(selectedPlan.expiryDate);

          this.currentPlanExpiryDate =
            date.toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            });
        }
      } else {
        // User has no active paid plan
        this.currentPlanId = null;
        this.currentPlanName = 'No Plan';
        this.hasPaidPlan = false;
        this.currentPlanExpiryDate = 'N/A';
      }

      console.log('Current Plan ID:', this.currentPlanId);
      console.log('Current Plan Name:', this.currentPlanName);
      console.log('Has Paid Plan:', this.hasPaidPlan);
      console.log('Current Plan Expiry:', this.currentPlanExpiryDate);

      // Get profession
      const personalDetails =
        res?.contents?.associateProfileInfo?.[0]?.personalDetails;

      this.profession = personalDetails?.profession;

      console.log('Profession:', this.profession);

      // Show profession popup only when profession is missing
      if (!this.profession) {
        this.openProfessionPopup();
      }
    },
    (error) => {
      console.error('Active Plans API error:', error);
    }
  );
}
//  getActivePlans(): void {
//   this.rsbService.activeWithAssociateProfile().subscribe((res) => {
//       console.log('Active Plans Response:', res);

//       const personalDetails =
//         res?.contents?.associateProfileInfo?.[0]?.personalDetails;

//       this.profession = personalDetails?.profession;

//       console.log('Profession:', this.profession);

//       if (!this.profession) {
//         this.openProfessionPopup();
//       }
//     },
//     (error) => {
//       console.error('Active Plans API error:', error);
//     }
//   );
// }

openProfessionPopup(): void {
  this.professionForm.reset();

  this.modalService.open(this.professionModal, {
    centered: true,
    backdrop: 'static',
    keyboard: false
  });
}

onProfessionChange(event: any): void {
  const profession = event.target.value;

  this.professionForm.patchValue({
    profession: profession
  });

  console.log('Selected profession:', profession);
}

saveProfession(modal: any): void {
  const profession = this.professionForm.get('profession')?.value;

  if (!profession) {
    return;
  }

  console.log('Saving profession:', profession);

  this.rsbService.updateProfessionalInfo(profession).subscribe(
    (res) => {
      console.log('Update profession response:', res);

      if (res.statusCode === 0) {
        // Update local value
        this.profession = profession;

        // Close popup only after successful update
        modal.close();
      }
    },
    (error) => {
      console.error('Update profession API error:', error);
      // Keep popup open if update fails
    }
  );
}

// getDiscount(plan: any): number {
//   if (
//     !plan.planActualCost ||
//     !plan.planCurrentCost ||
//     plan.planActualCost <= plan.planCurrentCost
//   ) {
//     return 0;
//   }

//   return Math.round(
//     ((plan.planActualCost - plan.planCurrentCost) /
//       plan.planActualCost) * 100
//   );
// }

getPlanPrice(plan: any): number {
  if (!plan) {
    return 0;
  }

  if (this.selectedTab === 'monthly') {
    return plan.planCurrentCost * (plan.monthlyPaymentPercentage / 100);
  }

  // Yearly price after annual concession/discount
  return plan.planCurrentCost *
    (1 - plan.annualConcessionPercentage / 100);
}

getPlanDiscount(plan: any): number {
  if (!plan) {
    return 0;
  }

  if (this.selectedTab === 'yearly') {
    return plan.annualConcessionPercentage || 0;
  }

  return 0;
}
isCurrentPlan(plan: any): boolean {
  return this.hasPaidPlan && plan?.planId === this.currentPlanId;
}
  
    

  buyPlan(agentPlanId: string, amount:any): void {

    const args = {
      planId: agentPlanId,
      type: 1,
      amount: amount
      
    }

    this.lookupModel.setPaymentArguments(args)

    this.rsbService.updatePlan(args).subscribe((rsp) => {
      if (rsp.statusCode === 0) {
        const razorPay = rsp.contents[0];
        this.razorPayOptions.amount = amount;
        this.razorPayOptions.currency = 'INR';

        this.razorPayOptions.name = razorPay.name ? razorPay.name : 'pillarblocks.com';
        this.razorPayOptions.description = razorPay.description ? razorPay.description : 'Test Description';
        this.razorPayOptions.order_id = razorPay.razorPayOrderId;
        this.razorPayOptions.planId = agentPlanId;
        this.razorPayOptions.prefill = {
          name: this.lookupModel.getLoggedUser().personalDetails.firstName,
          email: this.lookupModel.getLoggedUser().personalDetails.email,
          contact: '+' + this.lookupModel.getLoggedUser().personalDetails.countryCode + this.lookupModel.getLoggedUser().personalDetails.mobile
        };
        this.razorPayOptions.modal = {
          escape: false,
          // ondismiss: (() => {
          //   // handle the case when user closes the form while transaction is in progress
          //   this.paymentCancelHandler();
          // })
        };
        let rzp = new Razorpay(this.razorPayOptions);
        rzp.open();
        rzp.on('payment.failed', (response) => {
          this.razorPaymentErrorHandler(response)
        });
      }
    });

  }
  paymentCancelHandler(): void {
    this.toastrService.error('Payment processing has been cancelled.');
  }

  responseHandler(response): void {
    this.messageService.sendMessage(new Message(BUS_EVENTS.SPINNER_LOAD, true));
    setTimeout(() => {
      this.razorPaymentHandler(response);
    }, 5000);
  }
  razorPaymentHandler(response): void {
    if (this.verifySignature(response.razorpay_order_id, response.razorpay_payment_id, response.razorpay_signature)) {
      if (this.lookupModel.getPaymentArguments().type === 1) {
        const args = {
          planId: this.lookupModel.getPaymentArguments().planId,
          amount: this.lookupModel.getPaymentArguments().amount,
          totalDays: this.lookupModel.getPaymentArguments().totalDays,
          minutes: this.lookupModel.getPaymentArguments().minutes,
          paymentStatus: 1,
          paymentId: response.razorpay_payment_id,
          paymentSignature: response.razorpay_signature,
          razorPayOrderId: response.razorpay_order_id ? response.razorpay_order_id : this.razorPayOptions.order_id,
          paymentInfo: response
        }
        this.rsbService.updatePaymentStatus(args).subscribe((rsp) => {
          if (rsp.statusCode === 0) {
            this.messageService.sendMessage(new Message(BUS_EVENTS.SPINNER_LOAD, true));
            this.lookupModel.setPaymentStatus(rsp.contents[0]);

            setTimeout(() => {
              // this.toastrService.success('Plan has been purchased successfully.');
              // this.nextPage.emit(4);


              this.messageService.sendMessage(new Message(BUS_EVENTS.SPINNER_LOAD, false));
            }, 1000);
            let url = window.location.origin + '/dashboard';
            window.open(url, '_self');
            // this.router.navigate(['home/listingSuccessPage']);
          }
        });
      }
    } else {
      const args = {
        paymentStatus: 2,
        paymentId: response.razorpay_payment_id,
        paymentSignature: response.razorpay_signature,
        razorPayOrderId: response.razorpay_order_id ? response.razorpay_order_id : this.razorPayOptions.order_id,
        paymentInfo: response
      };

      this.rsbService.updatePaymentStatus(args).subscribe((rsp) => {
        if (rsp.statusCode === 0) {
          // this.messageService.sendMessage(new Message(BUS_EVENTS.SPINNER_LOAD, true));
          this.lookupModel.setPaymentStatus(rsp.contents[0]);
          let url = window.location.origin + '/listingFailedPage';
          window.open(url, '_self');
          // this.router.navigate(['home/listingFailedPage']);
        }
        //this.toastrService.error('Error during payment. Please try again.')
      });
    }

  }

  razorPaymentErrorHandler(response): void {
    const args = {
      paymentStatus: 2,
      paymentId: response.error.metadata.payment_id,
      razorPayOrderId: response.error.metadata.order_id ? response.error.metadata.order_id : this.razorPayOptions.order_id,
      paymentInfo: response.error
    };

    this.rsbService.updatePaymentStatus(args).subscribe((rsp) => {

      this.toastrService.error('Error during payment. Please try again.')
      let url = window.location.origin + '/listingFailedPage';
      window.open(url, '_self');
    });
  }

  verifySignature(orderId: string, paymentId: string, signature: string): boolean {
    const key = 'DDJ3qdUDaP6WyqgYeqDEdWys';
    //  const generatedSignature = Base64.stringify(hmacSHA512(orderId + "|" + paymentId, key));
    //console.log(generatedSignature);
    // return generatedSignature === signature;
    return true;
  }

}
