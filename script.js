const stages = document.querySelectorAll('.stage');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      const stage = entry.target;
      const ted = stage.querySelector('.ted');
      if (!ted) return;

      // 화면에 들어왔다가
      if (entry.isIntersecting) {
        stage.dataset.seen = 'true';
      }

      // 들어온 적이 있고, 지금은 화면 밖 + 위로 되돌아갈 때
      if (!entry.isIntersecting && stage.dataset.seen === 'true') {
        ted.classList.remove('hidden');
        ted.classList.add('revealed');
      }
    });
  },
  {
    threshold: 0.5
  }
);

stages.forEach(stage => observer.observe(stage));