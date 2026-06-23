import { Component, input } from '@angular/core';
@Component({
  selector: 'app-practice-cards',
  imports: [],
  templateUrl: './practice-cards.html',
  styleUrl: './practice-cards.css',
})
export class PracticeCards {
  service = input<string>('');

  practiceAreas = [
    {
      icon: 'pi pi-bolt',
      title: 'Fire Accident',
      description: `Fire accidents can cause devastating injuries, property damage, financial hardship, and emotional distress.`
    },
    {
      icon: 'pi pi-car',
      title: 'Accident Injuries',
      description: `Accidents can result in serious physical, emotional, and financial challenges. We are always with you.`

    },
    {
      icon: 'pi pi-users',
      title: 'Family Law',
      description: `Compassionate legal support for divorce, child custody, adoption, and other family-related matters.`

    },
    {
      icon: 'pi pi-money-bill',
      title: 'Financial Law',
      description: `Expert legal guidance on financial regulations, banking disputes, investments, contracts, and corporate compliance matters.`

    },
    {
      icon: 'pi pi-cloud',
      title: 'Drug Offences',
      description: `Experienced legal defense for drug-related charges, protecting your rights and pursuing the best possible outcome.`

    },
    {
      icon: 'pi pi-building-columns',
      title: 'Civil Litigation',
      description: `Skilled legal representation in disputes involving contracts, property, business conflicts, and civil claims.`

    }
  ];
}
