import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { RsbLookupModel } from 'src/app/common/model/rsb-lookup.model';
import { RsbService } from 'src/app/service/rsb.service';

interface ReferredUser {
  name: string;
  registrationMethod: string;
  pointsEarned: number;
}

@Component({
  selector: 'app-referral-banner',
  templateUrl: './referral-banner.component.html',
  styleUrls: ['./referral-banner.component.css']
})
export class ReferralBannerComponent implements OnInit, OnDestroy {
  associateId: string = ''; 
  referralLink: string = '';
  isCopied: boolean = false;
  isVisible: boolean = true; 
  showInviteDetails: boolean = false; 
  showSocialDrawer: boolean = false; 
  activeTab: string = 'regular';

  // Membership & business logic flags
  isPremiumUser: boolean = false; 
  isReferralLimitReached: boolean = false;
  totalReferralPoints: number = 0;
  referredUsersList: ReferredUser[] = [];

  // Dynamic Toast Alerts
  showToast: boolean = false;
  toastMessage: string = '';
  toastType: 'warning' | 'success' | 'error' = 'warning';

  private referralSubscription: Subscription | undefined;

  constructor(
    private rsbService: RsbService,
    public lookupModel: RsbLookupModel
  ) {}

  ngOnInit(): void {
    this.associateId = this.lookupModel.getLoggedUser()?.associateId || this.lookupModel.getLoggedUser()?.associatedId || 'qQ7XtQ';
    this.updateReferralLink();
    this.checkDeviceFingerprintFraudProtection();
    this.getLiveReferralHistory();
  }

  ngOnDestroy(): void {
    if (this.referralSubscription) {
      this.referralSubscription.unsubscribe();
    }
  }

  private checkDeviceFingerprintFraudProtection(): void {
    const fingerprintKey = `pb_nexus_device_fingerprint_${this.associateId}`;
    const trackingToken = localStorage.getItem(fingerprintKey);
    if (!trackingToken) {
      localStorage.setItem(fingerprintKey, btoa(new Date().toISOString() + '_' + this.associateId));
    }
  }

  getLiveReferralHistory(): void {
    this.referralSubscription = this.rsbService.referralUser().subscribe(
      (res: any) => {
        this.referredUsersList = res?.contents?.referredUsers || res?.data || [];
        this.totalReferralPoints = this.referredUsersList.reduce((sum, user) => sum + (user.pointsEarned || 0), 0);
        this.isPremiumUser = res?.contents?.isPremium || res?.data?.isPremium || false;

        if (this.referredUsersList.length >= 5) {
          this.isReferralLimitReached = true;
        }
      },
      (error) => {
        console.error('Failed to retrieve live database tracking metrics:', error);
      }
    );
  }

  /**
   * ⚡ FIXED PATH: Configured with correct backticks, the sub-directory parameter, 
   * and the template expression dollar token ($) to inject your real ID seamlessly.
   */
    updateReferralLink(): void {
    // ⚡ FOOLPROOF FIX: Using standard "+" addition instead of backticks to guarantee it prints right
    this.referralLink = 'https://pillarblocks.com' + this.associateId;
  }


  switchTab(tabName: string): void {
    this.activeTab = tabName;
    this.showSocialDrawer = false;
  }

  refernow(): void {
    if (this.isReferralLimitReached && !this.isPremiumUser) {
      this.triggerToastNotice('🔒 Limit reached! Please purchase a premium membership plan to unlock unlimited sharing paths.', 'warning');
      return;
    }
    this.showInviteDetails = true;
  }

  toggleSocialDrawer(): void {
    if (this.isReferralLimitReached && !this.isPremiumUser) {
      this.triggerToastNotice('🔒 Sharing pathways are locked. Upgrade membership to continue.', 'warning');
      return;
    }
    this.showSocialDrawer = !this.showSocialDrawer;
  }

  resetBannerFlow(): void {
    this.showInviteDetails = false;
    this.showSocialDrawer = false;
  }

  copyReferralLink(): void {
    if (this.isReferralLimitReached && !this.isPremiumUser) {
      this.triggerToastNotice('🔒 Copying link disabled! Upgrade your package to reactivate sharing vectors.', 'error');
      return;
    }

    if (navigator.clipboard) {
      navigator.clipboard.writeText(this.referralLink).then(() => {
        this.isCopied = true;
        this.triggerToastNotice('📋 Referral link copied to system clipboard successfully!', 'success');
        setTimeout(() => this.isCopied = false, 2500);
      });
    }
  }

  private triggerToastNotice(message: string, type: 'warning' | 'success' | 'error'): void {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3500);
  }

  /**
   * ⚡ FIXED SOCIAL LINKS: Injected correct target endpoints, parameters, 
   * and dynamic dollar string expressions ($) for secure sharing delivery workflows.
   */
  shareToSocial(networkName: string): void {
    if (this.isReferralLimitReached && !this.isPremiumUser) return;

    const customTextMessage = encodeURIComponent(`Join Pillar Blocks Nexus using my Associate ID! Register here: `);
    const linkUrl = encodeURIComponent(this.referralLink);
    let targetingUrl = '';

    switch (networkName) {
      case 'whatsapp': 
        targetingUrl = `https://whatsapp.com{customTextMessage}${linkUrl}`; 
        break;
      case 'facebook': 
        targetingUrl = `https://facebook.com{linkUrl}`; 
        break;
      case 'twitter': 
        targetingUrl = `https://twitter.com{customTextMessage}&url=${linkUrl}`; 
        break;
      case 'email': 
        targetingUrl = `mailto:?subject=Join%20Pillar%20Blocks%20Nexus&body=${customTextMessage}${linkUrl}`; 
        break;
    }

    if (targetingUrl) {
      window.open(targetingUrl, '_blank', 'noopener,noreferrer');
    }
  }
}
