const template = document.createElement('template');
template.innerHTML = `
 <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css">
<section>
        <div class="card h-100">
          <div class="card-header d-flex justify-content-between align-items-center">
            <strong>Results</strong>
            <span class="badge text-bg-secondary">4</span>
          </div>

          <div class="list-group list-group-flush">
        </div>
      </section>
`
class ResourceResults extends HTMLElement {
    constructor() {
        super();
        this.resources = [{
            title: 'Peer Tutoring Centre',
            category: 'Academic',
            description: 'Drop-in tutoring and study support.',
            location: 'Building W, Room W101'
        },
        {
            title: 'Counselling Services',
            category: 'Wellness',
            description: 'Confidential mental health supports.',
            location: 'Virtual and in-person'
        },
        {
            title: 'Student Awards and Bursaries',
            category: 'Financial',
            description: 'Funding options and application help.',
            location: 'Student Services, Main Floor CAT'
        },
        {
            title: 'IT Service Desk',
            category: 'Tech',
            description: 'Account access, Wi-Fi, BYOD support.',
            location: 'Library'
        }
        ];
    }

};
