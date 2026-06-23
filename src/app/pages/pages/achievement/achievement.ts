import { Component } from '@angular/core';

@Component({
  selector: 'app-achievement',
  imports: [],
  templateUrl: './achievement.html',
  styleUrl: './achievement.css',
})
export class Achievement {
 achievements = [
    {
      id: 1,
      heading: "Welcome to Lawe",
      subHeading: '"we always take care of clients seriously"',
      description: `At Lawe, our achievements reflect our unwavering commitment to justice, professionalism, and client success. Over the years, we have successfully represented individuals, families, and businesses in a wide range of legal matters, earning a reputation for excellence and reliability. Each case we handle is approached with dedication, strategic thinking, and a focus on achieving the best possible results for our clients.

Our firm takes pride in the trust our clients place in us and the positive impact we have made through successful settlements, favorable verdicts, and long-lasting client relationships. Through continuous learning, legal innovation, and a commitment to ethical practice, we have established ourselves as a respected name in the legal community.`,
      image: "/hands-lifting-trophy.jpg"
    },
    {
      id: 2,
      heading: "Welcome to Lawe",
      subHeading: '"we always take care of clients seriously"',
      description: `At Lawe, our success is built on years of hard work, legal expertise, and an unwavering commitment to our clients. We have successfully handled numerous complex cases across various areas of law, helping individuals, families, and businesses achieve favorable outcomes. Every achievement reflects our dedication to delivering high-quality legal services and protecting the rights of those we represent.

Our firm has earned the trust of clients through professionalism, integrity, and a results-driven approach. From securing significant settlements to winning challenging courtroom battles, we continue to set high standards of excellence in the legal profession.`,
      image: "/male-athlete-holding-medal.jpg"
    },
  ]
}
