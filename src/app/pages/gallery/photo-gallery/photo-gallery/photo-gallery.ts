import { Component } from '@angular/core';

@Component({
  selector: 'app-photo-gallery',
  imports: [],
  templateUrl: './photo-gallery.html',
  styleUrl: './photo-gallery.css',
})
export class PhotoGallery {
selectedIndex: number | null = null;

openImage(index: number) {
  this.selectedIndex = index;
}

closeImage() {
  this.selectedIndex = null;
}

nextImage() {
  if (this.selectedIndex === null) return;

  this.selectedIndex =
    (this.selectedIndex + 1) % this.photoGallery.length;
}

prevImage() {
  if (this.selectedIndex === null) return;

  this.selectedIndex =
    (this.selectedIndex - 1 + this.photoGallery.length) %
    this.photoGallery.length;
}
photoGallery = [
  {
    id: 1,
    image: "/gallery-1.jpg"
  },
  {
    id: 2,
    image: "/gallery-2.jpg"
  },
  {
    id: 3,
    image: "/gallery-3.jpg"
  },
  {
    id: 4,
    image: "/gallery-4.jpg"
  },
  {
    id: 5,
    image: "/gallery-5.jpg"
  },
  {
    id: 6,
    image: "/gallery-6.jpg"
  },
  {
    id: 7,
    image: "/gallery-7.jpg"
  },
  {
    id: 8,
    image: "/gallery-8.jpg"
  },
  {
    id: 9,
    image: "/gallery-9.jpg"
  },
]
}
