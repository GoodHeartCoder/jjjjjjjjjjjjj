import './style.css'

interface LinkItem {
  id: string;
  label: string;
  url: string;
  isPdf?: boolean;
}

interface DayItem {
  id: number;
  title: string;
  links: LinkItem[];
}

const days: DayItem[] = [
  {
    id: 1,
    title: 'اليوم الأول',
    links: [
      { id: 'd1v1', label: 'الفيديو الأول', url: 'https://youtu.be/X_DQP0Z_bZ0?si=PeS5Flic1SnqpHw2' },
      { id: 'd1v2', label: 'الفيديو الثاني', url: 'https://youtu.be/3mHVyF7_iMc?si=2eH6-qgCofFgbKcM' }
    ]
  },
  {
    id: 2,
    title: 'اليوم الثاني',
    links: [
      { id: 'd2v1', label: 'مشاهدة الفيديو', url: 'https://youtu.be/rBWUsSqLfZI?si=eUK0fdHUuD6TlPGp' }
    ]
  },
  {
    id: 3,
    title: 'اليوم الثالث',
    links: [
      { id: 'd3v1', label: 'الفيديو الأول', url: 'https://youtu.be/CtnYSp-GmyY?si=h20Ip9gN5Eh8ocad' },
      { id: 'd3v2', label: 'الفيديو الثاني', url: 'https://youtu.be/Ijm193GPEBU?si=y3nLoU4cXZJ7V4qK' }
    ]
  },
  {
    id: 4,
    title: 'اليوم الرابع',
    links: [
      { id: 'd4v1', label: 'مشاهدة الفيديو', url: 'https://youtu.be/r2M_YyM8dpU?si=lsEtgqHy3aV4YeMG' }
    ]
  },
  {
    id: 5,
    title: 'اليوم الخامس',
    links: [
      { id: 'd5v1', label: 'يوم راحة ✨', url: '#' }
    ]
  },
  {
    id: 6,
    title: 'اليوم السادس',
    links: [
      { id: 'd6v1', label: 'الفيديو الأول', url: 'https://youtu.be/7AMUMHueF34?si=WgBVQ0y239WATdt5' },
      { id: 'd6v2', label: 'الفيديو الثاني', url: 'https://youtu.be/ybLePuckUl4?si=Sk2doAtYptCDghXL' }
    ]
  },
  {
    id: 7,
    title: 'اليوم السابع',
    links: [
      { id: 'd7f1', label: 'قراءة فقه 📄', url: 'https://drive.google.com/open?id=1example', isPdf: true }
    ]
  },
  {
    id: 8,
    title: 'اليوم الثامن',
    links: [
      { id: 'd8v1', label: 'يوم راحة ✨', url: '#' }
    ]
  },
  {
    id: 9,
    title: 'اليوم التاسع',
    links: [
      { id: 'd9v1', label: 'مشاهدة الفيديو', url: 'https://youtu.be/FuKgeYdI_ww?si=0IqlEHyfR48goC-D' }
    ]
  },
  {
    id: 10,
    title: 'اليوم العاشر',
    links: [
      { id: 'd10v1', label: 'مشاهدة الفيديو', url: 'https://youtu.be/q3AyY9CVJRA?si=DMBXScgpr2DHO8b5' }
    ]
  },
  {
    id: 11,
    title: 'اليوم الحادي عشر',
    links: [
      { id: 'd11v1', label: 'مشاهدة الفيديو', url: 'https://youtu.be/QpjfeXpZ_qY?si=XuYn9ZAN--k2eDlf' }
    ]
  },
  {
    id: 12,
    title: 'اليوم الثاني عشر',
    links: [
      { id: 'd12v1', label: 'مشاهدة الفيديو', url: 'https://youtu.be/9J4af9WCJW4?si=W8ebRXFgFTJ4cP-f' }
    ]
  },
  {
    id: 13,
    title: 'الخاتمة',
    links: [
      { id: 'prize', label: 'الجائزة 🎁', url: '#' }
    ]
  }
];

class App {
  private completedDayIds: Set<number> = new Set();
  private listElement: HTMLElement;

  constructor() {
    this.listElement = document.getElementById('video-list')!;
    this.loadProgress();
    this.render();
  }

  private loadProgress() {
    const saved = localStorage.getItem('dayProgress');
    if (saved) {
      this.completedDayIds = new Set(JSON.parse(saved));
    }
  }

  private saveProgress() {
    localStorage.setItem('dayProgress', JSON.stringify(Array.from(this.completedDayIds)));
  }

  private toggleDayComplete(id: number) {
    if (this.completedDayIds.has(id)) {
      this.completedDayIds.delete(id);
    } else {
      this.completedDayIds.add(id);
    }
    this.saveProgress();
    this.render();
  }

  private getYouTubeThumbnail(url: string): string | null {
    if (url === '#' || url.includes('drive.google.com')) return null;

    let videoId = '';
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url.match(youtubeRegex);

    if (match && match[1]) {
      videoId = match[1];
      return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
    }
    return null;
  }

  private render() {
    this.listElement.innerHTML = '';

    days.forEach((day, index) => {
      const isLocked = index > 0 && !this.completedDayIds.has(days[index - 1].id);
      const isCompleted = this.completedDayIds.has(day.id);

      const card = document.createElement('div');
      const isReward = index === days.length - 1;
      card.className = `video-card ${isLocked ? 'locked' : ''} ${isCompleted ? 'completed' : ''} ${isReward ? 'reward-card' : ''}`;

      const thumbnailUrls = day.links
        .map(link => this.getYouTubeThumbnail(link.url))
        .filter(url => url !== null) as string[];

      const thumbnailsHtml = thumbnailUrls.length > 0
        ? `<div class="thumbnail-wrapper">
            ${thumbnailUrls.map(url => `<img src="${url}" class="video-thumbnail" alt="Video thumbnail">`).join('')}
           </div>`
        : '';

      const linksHtml = day.links.map(link => `
        <a href="${link.url}" target="_blank" class="video-link ${link.isPdf ? 'pdf-link' : ''} ${link.url === '#' ? 'empty-link' : ''}">
          ${link.label}
        </a>
      `).join('');

      card.innerHTML = `
        ${thumbnailsHtml}
        <div class="card-content">
          <h3>📅 ${day.title}</h3>
          <div class="links-container">
            ${linksHtml}
          </div>
          <div class="completion-status">
            <label class="checkbox-container">
              <span>تم إكمال اليوم</span>
              <input type="checkbox" ${isCompleted ? 'checked' : ''} ${isLocked ? 'disabled' : ''}>
              <span class="custom-checkbox"></span>
            </label>
          </div>
        </div>
      `;

      const checkbox = card.querySelector('input');
      checkbox?.addEventListener('change', () => this.toggleDayComplete(day.id));

      this.listElement.appendChild(card);
    });
  }
}

new App();
