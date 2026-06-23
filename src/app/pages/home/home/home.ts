import { Component } from '@angular/core';
import { Header } from '../../../components/header/header';
import { Footer } from '../../../components/footer/footer/footer';
import { AboutUs } from '../../about-us/about-us/about-us';
import { Testimonial } from '../../testimonial/testimonial/testimonial';
import { PhotoGallery } from '../../gallery/photo-gallery/photo-gallery/photo-gallery';
import { VideoGallery } from '../../gallery/video-gallery/video-gallery/video-gallery';
import { Team } from '../../pages/team/team';
import { Rewards } from '../../pages/rewards/rewards';
import { Services } from '../../pages/services/services';
import { Achievement } from '../../pages/achievement/achievement';
import { VissionMission } from '../../pages/vission-mission/vission-mission';
import { PracticeArea } from '../../practice-area/practice-area';
import { ContactUs } from '../../contact-us/contact-us';

@Component({
  selector: 'app-home',
  imports: [Header, Footer, AboutUs, Testimonial, PhotoGallery, VideoGallery, Team, Rewards, Services, Achievement, VissionMission, PracticeArea, ContactUs], 
  templateUrl: './home.html',
  styleUrl: './home.css',
  standalone: true
})
export class Home {
slides = [
  {
    title1: 'Welcome to',
    title2: 'Law & Attorney.',
    description:
      'Professional legal services with years of experience and trusted client support.',
    bgColor: '#506476',
    bgImage: '/bg-imge.jpg'
  },
  {
    title1: 'Welcome to',
    title2: 'Law & Attorney.',
    description:
      'Professional legal services with years of experience and trusted client support.',
    bgColor: '#334968',
    bgImage: '/bg-image2.jpg'
  }
 
];

currentSlide = 0;

nextSlide() {
  this.currentSlide =
    (this.currentSlide + 1) % this.slides.length;
}

prevSlide() {
  this.currentSlide =
    (this.currentSlide - 1 + this.slides.length) %
    this.slides.length;
}
}
