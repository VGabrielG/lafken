import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-glamping',
  imports: [CommonModule],
  templateUrl: './glamping.html',
  styleUrl: './glamping.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Glamping {
  isModalOpen = signal(false);
  isRulesModalOpen = signal(false);

  openModal() {
    this.isModalOpen.set(true);
  }

  closeModal() {
    this.isModalOpen.set(false);
  }

  openRulesModal() {
    this.isRulesModalOpen.set(true);
  }

  closeRulesModal() {
    this.isRulesModalOpen.set(false);
  }
}
