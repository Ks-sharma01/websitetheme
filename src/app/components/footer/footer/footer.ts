import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface DropdownItem {
  name: string;
  route?: string;
  fragment?: string;  

}

interface NavItem {
  label: string;
  link?: string;
  fragment?: string;
  dropdown?: DropdownItem[];
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  activeMenu = 'home';

  setActiveMenu(fragment: string) {
  this.activeMenu = fragment;
}

  navItems: NavItem[] = [
  { label: 'Home', link: '/', fragment: 'home' },
  { label: 'About Us', link: '/', fragment: 'about-us' },
  { label: 'Testimonial', link: '/', fragment: 'testimonial' },

  {
    label: 'Gallery',
    dropdown: [
      { name: 'Photo Gallery', route: '/', fragment: 'photo-gallery' },
      { name: 'Video Gallery', route: '/', fragment: 'video-gallery' }
    ]
  },
  
  {
    label: 'Pages',
    dropdown: [
      { name: 'Team', route: '/', fragment: 'team'},
      { name: 'Rewards', route: '/', fragment: 'rewards'},
      { name: 'Services', route: '/', fragment: 'services'},
      { name: 'Achievement', route: '/', fragment: 'achievement'},
      { name: 'Visson & Mission', route: '/', fragment: 'vission-mission'}
    ]
  },
  
  
  { label: 'Practice Area', link: '/', fragment: 'practice-area' },
  { label: 'Contact Us', link: '/', fragment: 'contact-us' }
];
}
