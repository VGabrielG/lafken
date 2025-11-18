import { ChangeDetectionStrategy, Component, signal, HostListener, afterNextRender, inject } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';
import { EmailModal } from './email-modal/email-modal';
import { ContactComponent } from './contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, CommonModule, EmailModal, ContactComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  title = 'alexandros-webpage';
  isMenuOpen = signal(false);
  isExperiencesMenuOpen = signal(false);
  isFooterVisible = signal(false);
  isEmailModalOpen = signal(false);
  isContactPage = signal(false);

  private router = inject(Router);

  constructor() {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.isContactPage.set(event.urlAfterRedirects === '/contact');
      this.onScroll();
    });

    afterNextRender(() => {
      this.onScroll();
    });
  }

  toggleMenu(): void {
    this.isMenuOpen.update(open => !open);
  }

  toggleExperiencesMenu(): void {
    if (!this.isMenuOpen()) {
      this.isMenuOpen.set(true);
    }
    this.isExperiencesMenuOpen.update(open => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
    this.isExperiencesMenuOpen.set(false);
  }

  showEmail(): void {
    this.isEmailModalOpen.set(true);
  }

  closeEmailModal(): void {
    this.isEmailModalOpen.set(false);
  }

  @HostListener('window:scroll', [])
  @HostListener('window:resize', [])
  onScroll(): void {
    if (this.isContactPage()) {
      this.isFooterVisible.set(false);
      return;
    }
    
    const buffer = 5;
    const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - buffer;
    this.isFooterVisible.set(isAtBottom);
  }
}
