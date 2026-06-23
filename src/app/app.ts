import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { Header } from './components/header/header';
// import { CarouselDiv } from './components/carousel_div/carousel-div/carousel-div';
// import { Ourpromise } from './components/OurPromise/ourpromise/ourpromise';
// import { PracticeAreas } from './components/practice_areas/practice-areas/practice-areas';
// import { PracticeCards } from './components/practice_areas_cards/practice-cards/practice-cards';
// import { ClientsSays } from './components/what_clients_says/clients-says/clients-says';
// import { Attorney } from './components/attorney/attorney/attorney';
// import { Footer } from './components/footer/footer/footer';
import { Home } from './pages/home/home/home';


@Component({
  selector: 'app-root',
  imports: [ Home],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('themeangular');
}
