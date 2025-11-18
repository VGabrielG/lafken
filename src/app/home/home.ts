import { ChangeDetectionStrategy, Component, signal, OnInit, OnDestroy, effect } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

interface CarouselImage {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, NgOptimizedImage],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit, OnDestroy {
  private intervalId?: any;

  currentIndex = signal(0);

  images = signal<CarouselImage[]>([
    {
      src: 'montaña.jpeg',
      alt: 'Domo de lujo en la naturaleza',
      title: 'CAJÓN DEL MAIPO',
      subtitle: 'Glamping a los pies de las montañas'
    },
    {
      src: 'lago.jpeg',
      alt: 'Interior de un domo de lujo',
      title: 'VALDIVIA',
      subtitle: 'Camping y RV Park a las orillas del Río Valdivia'
    },
    {
      src: 'tina.jpeg',
      alt: 'Paisaje ',
      title: 'TINAJAS CALIIENTES',
      subtitle: 'Relajate en Valdivia y Cajón del Maipo'
    }
  ]);

  constructor() {
    effect(() => {
      // Este efecto se ejecutará cada vez que currentIndex cambie
      // y reiniciará el temporizador, útil si el usuario navega manualmente.
      this.currentIndex(); // Dependencia explícita
      this.resetInterval();
    });
  }

  ngOnInit() {
    this.startInterval();
  }

  ngOnDestroy() {
    this.clearInterval();
  }

  private startInterval() {
    this.intervalId = setInterval(() => {
      this.nextImage();
    }, 4000); // Cambiado a 4 segundos
  }

  private resetInterval() {
    this.clearInterval();
    this.startInterval();
  }

  private clearInterval() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  previousImage() {
    this.currentIndex.update(current => (current > 0 ? current - 1 : this.images().length - 1));
  }

  nextImage() {
    this.currentIndex.update(current => (current < this.images().length - 1 ? current + 1 : 0));
  }

  selectImage(index: number) {
    this.currentIndex.set(index);
  }
}
