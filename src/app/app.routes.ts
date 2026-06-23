import { Routes } from '@angular/router';
import { AboutUs } from './pages/about-us/about-us/about-us';
import { Home } from './pages/home/home/home';
import { Testimonial } from './pages/testimonial/testimonial/testimonial';
// import { Gallery } from './pages/gallery/gallery/gallery';
import { PracticeArea } from './pages/practice-area/practice-area';
import { Team } from './pages/pages/team/team';
import { Services } from './pages/pages/services/services';
import { Rewards } from './pages/pages/rewards/rewards';
import { Achievement } from './pages/pages/achievement/achievement';
import { VissionMission } from './pages/pages/vission-mission/vission-mission';
import { PhotoGallery } from './pages/gallery/photo-gallery/photo-gallery/photo-gallery';
import { VideoGallery } from './pages/gallery/video-gallery/video-gallery/video-gallery';

export const routes: Routes = [
    {
        path: '', component: Home
    },
    { path: 'about-us', component: AboutUs},
    { path: 'testimonial', component: Testimonial},
    // { path: 'gallery', component: Gallery},
    { path: 'photo-gallery', component: PhotoGallery},
    {path: 'video-gallery', component: VideoGallery},
    { path: 'practicearea', component: PracticeArea},
    {path: 'team', component: Team},
    {path: 'services', component: Services},
    {path: 'rewards', component: Rewards},
    {path: 'achievement', component: Achievement},
    {path: 'vission-mission', component: VissionMission}
];
