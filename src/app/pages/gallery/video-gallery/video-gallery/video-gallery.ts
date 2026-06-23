import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
@Component({
  selector: 'app-video-gallery',
  imports: [],
  templateUrl: './video-gallery.html',
  styleUrl: './video-gallery.css',
  standalone: true,
})
export class VideoGallery {
  constructor(private sanitizer: DomSanitizer) { }

  videoGallery = [
    { id: 1, videoId: 'gfkTfcpWqAY' },
    { id: 2, videoId: 'gfkTfcpWqAY' },
    { id: 3, videoId: 'gfkTfcpWqAY' },
    { id: 4, videoId: 'gfkTfcpWqAY' },
    { id: 5, videoId: 'gfkTfcpWqAY' },
    { id: 6, videoId: 'gfkTfcpWqAY' }
  ];

  getVideoUrl(videoId: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${videoId}`
    );
  }
}
