import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rv-park',
  imports: [CommonModule],
  templateUrl: './rv-park.html',
  styleUrl: './rv-park.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RvPark {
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
