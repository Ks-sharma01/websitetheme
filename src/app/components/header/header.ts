import { NgClass } from '@angular/common';
import { Component, signal, HostListener } from '@angular/core';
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
  selector: 'app-header',
  imports: [RouterLink, NgClass],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
isMobileMenuOpen = false;
  // isMobileMenuOpen = signal<boolean>( false);
  openedDropdown = signal<string | null>(null);

  activeMenu = 'home';

setActiveMenu(fragment: string) {
  this.activeMenu = fragment;
}

  navItems: NavItem[] = [
  { label: 'HOME', link: '/', fragment: 'home' },
  { label: 'ABOUT US', link: '/', fragment: 'about-us' },
  { label: 'TESTIMONIAL', link: '/', fragment: 'testimonial' },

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
  
  
  { label: 'PRACTICE AREA', link: '/', fragment: 'practice-area' },
  { label: 'CONTACT US', link: '/', fragment: 'contact-us' }
];
  

  toggleDropdown(label: string, event: Event): void {
    event.stopPropagation();
    this.openedDropdown.update(current => current === label ? null : label);
  }

  @HostListener('document:click')
  closeDropdowns(): void {
    if (this.openedDropdown()) {
      this.openedDropdown.set(null);
    }
  }
}
