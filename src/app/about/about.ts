import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  about = {
    title: 'Sobre Nosotros',
    description: 'Somos un equipo de apasionados por la naturaleza y los viajes. Nuestro objetivo es compartir la belleza de Chile a través de experiencias únicas y personalizadas. Creemos en el turismo sostenible y en el respeto por las comunidades locales.',
    team: [
      {
        name: 'Juan Pérez',
        role: 'Guía Principal',
        image: '/team1.jpg'
      },
      {
        name: 'María González',
        role: 'Coordinadora de Viajes',
        image: '/team2.jpg'
      }
    ]
  };
}
