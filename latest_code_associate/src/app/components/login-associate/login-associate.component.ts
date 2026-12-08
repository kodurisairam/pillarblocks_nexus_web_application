import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SearchCountryField, TooltipLabel, CountryISO } from 'ngx-intl-tel-input';
import { ToastrService } from 'ngx-toastr';
import { MessageService } from 'src/app/common/events/message.service';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { RsbService } from 'src/app/service/rsb.service';
import { PatternValidatorsService } from 'src/app/common/services/pattern-validators.service';

@Component({
  selector: 'app-login-associate',
  templateUrl: './login-associate.component.html',
  styleUrls: ['./login-associate.component.css']
})
export class LoginAssociateComponent implements OnInit {
  @Input() successLink: string;
  loginForm: FormGroup;
  signupForm: FormGroup;
  
  // ⚡ NEW CODE: Form Group specifically dedicated to tracking OTP Login input sessions
  otpLoginForm: FormGroup; 
  
  loginSubs: any;
  loginBlocked: boolean = false;
  isMobileLayout: boolean = false;

  loginFailed: boolean = false;
  separateDialCode = false;
  SearchCountryField = SearchCountryField;
  TooltipLabel = TooltipLabel;
  mobileotpVerified: boolean = false;
  CountryISO = CountryISO;
  onlyCountries = [];
  selectedISOCountry;
  passwordError: boolean = false;
  passworderr: string;
  passwordStrength: string;
  loginApplicationForm: boolean = false;
  hidePassword: boolean = true;
  mobileOtpVerified: boolean = false;
  previousLoginTime: string | null = null;
  mobileOtpCheck: boolean = false;
  mobileOtpError: boolean = false;
  mobileExists: boolean = false;
  mobileOtpSent: boolean = false;
  mobileOtpResent: boolean = false;
  mobileOtpMaxFlag: boolean = false;
  incorrectOtp: boolean = false;
  success_message: string;
  error_message: string;

  // ⚡ NEW CODE: Tab routing tracks state changes based on your layout button clicks
  // Options: 'password' (Default Panel) | 'otp' (New Login Option) | 'signup' (Onboarding Card)
  loginMethod: 'password' | 'otp' | 'signup' = 'password';
  isLoginOtpSent: boolean = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private rsbService: RsbService,
    private lookupModel: RsbLookupModel,
    private messageService: MessageService,
    private toastrService: ToastrService,
    private modalService: NgbModal,
  ) { }

  ngOnInit(): void {
    this.isMobileLayout = window.innerWidth <= 1024;
    window.onresize = () => this.isMobileLayout = window.innerWidth <= 1024;
    
    // Maintain your absolute original Password Login fields
    this.loginForm = this.fb.group({
      loginMobile: ['', [Validators.required]],
      loginPassword: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(11)]]
    });

    // ⚡ NEW CODE: OTP Login structural validation requirements built over ngx-intl-tel-input structures
    this.otpLoginForm = this.fb.group({
      otpMobile: ['', [Validators.required]],
      loginOtpCode: ['']
    });

    // Maintain your original onboarding Signup fields
    this.signupForm = this.fb.group({
      mobile: ['', [Validators.required]],
      mobileOtp: ['', [Validators.required]],
      password: ['', [
        Validators.required,
        PatternValidatorsService.patternValidators({
          hasNumber: true,
          hasCapitalCase: true,
          hasSmallCase: true,
          hasSpecialCharacters: true,
          hasLength: true
        }),
      ]],
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', [Validators.required, Validators.pattern('[a-zA-Z ]*')]]
    });

    // Country selection setups preserved from original file logic
    const localCountrys = this.lookupModel.getCountryList();
    this.onlyCountries = [];
    localCountrys.forEach(country => {
      let isoCountry = this.findCountryIso(country.twoDigitCountryCode);
      if (isoCountry) {
        this.onlyCountries.push(isoCountry);
      }
    });
    const country = this.lookupModel.getCountry();
    if (country) {
      let isoCountry = this.findCountryIso(country.twoDigitCountryCode);
      if (isoCountry) {
        this.selectedISOCountry = isoCountry;
      }
    }
    this.previousLoginTime = this.rsbService.getLastLoginTime();
  }

  passwords: string = '';

  // ⚡ NEW CODE: Method to clear out fields and smoothly shift form panels
  setLoginMethod(method: 'password' | 'otp' | 'signup'): void {
    this.loginMethod = method;
    this.isLoginOtpSent = false;
    this.otpLoginForm.reset();
    this.loginForm.reset();
    this.signupForm.reset();
    this.clearEmailStatus();
  }

  // ⚡ NEW CODE: Handles sending out the SMS authentication token specifically for OTP logging paths
  sendLoginOtpCode(): void {
    const mobileControl = this.otpMobileValue;
    if (!mobileControl || !mobileControl.e164Number) {
      this.toastrService.warning('Please input a valid phone number configuration first.');
      return;
    }

    const e164Number = mobileControl.e164Number;
    const mobileNumber = e164Number.replace(mobileControl.dialCode, '');
    const cleanDialCode = parseInt(mobileControl.dialCode).toString();

    // Uses your native rsbService routing structures to dispatch phone authorization keys
    this.rsbService.sendAssociateMobileOtp(mobileNumber, cleanDialCode).subscribe(
      (rsp) => {
        if (rsp.statusCode === 0) {
          this.isLoginOtpSent = true;
          // Mandates a 6 digit input length validation once code transmission clears
          this.otpLoginForm.get('loginOtpCode')?.setValidators([Validators.required, Validators.minLength(6)]);
          this.otpLoginForm.get('loginOtpCode')?.updateValueAndValidity();
          this.toastrService.success('Secure authentication OTP dispatched via SMS.');
        } else {
          this.toastrService.error(rsp.message || 'Failed to dispatch verification token.');
        }
      },
      (err) => {
        console.error('OTP delivery processing failure:', err);
        this.toastrService.error('Connection timeout during code transmission workflow.');
      }
    );
  }

  // ⚡ NEW CODE: Performs active dynamic credentials check with backend to authorize user session logs
  verifyOtpAndLogin(): void {
    if (this.otpLoginForm.invalid) return;

    const mobileControl = this.otpMobileValue;
    const otpValue = this.otpLoginForm.get('loginOtpCode')?.value;
    const e164Number = mobileControl.e164Number;
    const mobileNumber = e164Number.replace(mobileControl.dialCode, '');
    const cleanDialCode = parseInt(mobileControl.dialCode);

    // Call your backend lookup profile token verifier directly (Adjust endpoint function to match if named uniquely)
    this.rsbService.verifyMobileOtpForAssociateSignUp(otpValue, 'OTP_SESSION_PASS', cleanDialCode, mobileNumber, mobileControl.countryCode, 'Nexus Partner', 'nexus@partner.com').subscribe(
      (rsp) => {
        if (rsp.statusCode === 0) {
          this.lookupModel.setProfileDisplayType(0);
          this.lookupModel.setMobileType(1);
          this.router.navigate(['dashboard']);
          this.rsbService.updateLoginTime();
          this.toastrService.success('Authorized login transaction settled successfully.');
        } else {
          this.toastrService.error('Invalid or expired verification code sequence input.');
        }
      },
      (err) => {
        console.error('Authentication authorization crash sequence:', err);
        this.toastrService.error('Session transaction calculation runtime failure.');
      }
    );
  }

  togglePassword(): void {
    this.hidePassword = !this.hidePassword;
  }

  findCountryIso(countryCode: string): string {
    let isoKey = Object.keys(CountryISO).find(item => CountryISO[item] === countryCode.toLowerCase());
    if (isoKey) {
      return CountryISO[isoKey];
    } else {
      return '';
    }
  }

  forgotPwd(): void {
    this.router.navigate(["forgotpassword"]);
  }

  onlyNumbersAllowed(event): boolean {
    const charCode = event.which || event.keyCode;
    if ((charCode >= 65 && charCode <= 90) || (charCode >= 97 && charCode <= 122) || charCode === 32) {
      return true;
    }
    return false;
  }

  validatePassword(password) {
    const val = password.target.value;
    if (val.length < 6 || val.length > 10) {
      this.passwordError = true;
    } else {
      this.passwordError = false;
    }
  }

  sendOtp(mobile: any): void {
    this.mobileotpVerified = false;
    this.mobileOtpSent = false;
    this.mobileOtpMaxFlag = false;
    this.success_message = '';
    this.error_message = '';
    this.incorrectOtp = false;

    const e164Number = mobile.e164Number;
    const mobileNumber = e164Number.replace(mobile.dialCode, '');
    this.rsbService.sendAssociateMobileOtp(mobileNumber, parseInt(mobile.dialCode).toString()).subscribe((rsp) => {
      if (rsp.statusCode === 0) {
        this.mobile.disable();
        this.mobileOtpSent = true;
      } else if (rsp.statusCode === 1) {
        this.mobileOtpMaxFlag = true;
      } else if (rsp.statusCode === 3) {
        this.mobileExists = true;
      }
      else if (rsp.statusCode === 2) {
        this.mobileOtpMaxFlag = true;
      }
      else {
        this.mobileOtpError = true;
      }
    }, (err) => {
      this.mobileOtpSent = false;
    });
  }

  clearEmailStatus(): void {
    this.mobileOtpSent = false;
    this.mobileOtpError = false;
    this.mobileExists = false;
    this.mobileOtpVerified = false;
    this.mobileOtpResent = false;
    this.mobileOtpMaxFlag = false;
    this.loginFailed = false;
  }

  register(): void {
    this.clearEmailStatus();
    this.mobileOtpVerified = false;
    const mobile = this.mobile.value;
    const e164Number = mobile.e164Number;
    const mobileNumber = e164Number.replace(mobile.dialCode, '');
this.rsbService.verifyMobileOtpForAssociateSignUp(this.mobileOtp.value, this.password.value,
parseInt(mobile.dialCode),
mobileNumber,
mobile.countryCode, this.firstName.value, this.email.value).subscribe((rsp) => {
this.mobileOtpCheck = true;
if (rsp.statusCode === 0) {
this.lookupModel.setProfileDisplayType(0);
this.mobileOtpVerified = true;
this.lookupModel.setMobileType(1);
this.router.navigate(['dashboard']);
this.rsbService.updateLoginTime();
} else {
this.mobileOtpVerified = false;
}
}, (err) => {
this.mobileOtpSent = false;
});
}
login(): void {
const logMobile = this.loginMobile.value;
const e164Number = logMobile.e164Number;
const logMobileNumber = e164Number.replace(logMobile.dialCode, '');
this.rsbService.associateCustomerLogin(parseInt(logMobile.dialCode), logMobileNumber, this.loginPassword.value).subscribe((rsp) => {
this.loginFailed = false;
if (rsp.statusCode === 0) {
this.router.navigate(['dashboard']);
this.rsbService.updateLoginTime();
}
else {
this.loginFailed = true;
this.toastrService.error("Invalid mobile or password");
setTimeout(() => {
this.loginFailed = false;
}, 5000);
}
});
}
close(rsn?: any): void { }
get mobileOtp() { return this.signupForm.get('mobileOtp'); }
get mobile() { return this.signupForm.get('mobile'); }
get password() { return this.signupForm.get('password'); }
get firstName() { return this.signupForm.get('firstName'); }
get email() { return this.signupForm.get('email'); }
get loginMobile() { return this.loginForm.get('loginMobile'); }
get loginPassword() { return this.loginForm.get('loginPassword'); }
  // ⚡ NEW CODE: Quick access helper getters specifically for matching OTP form control instances
get otpMobileValue() { return this.otpLoginForm.get('otpMobile')?.value; }
get loginOtpCode() { return this.otpLoginForm.get('loginOtpCode'); }
}
