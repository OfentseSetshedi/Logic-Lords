  
    const featureCards = [
      {
        title: 'Accessibility First',
        text: 'Large text, high contrast, voice tools, and a simple interface designed for inclusive use.'
      },
      {
        title: 'AI Navigation Support',
        text: 'Guided assistance that helps users move through the platform and reach the right tools quickly.'
      },
      {
        title: 'Jobs & Opportunities',
        text: 'Search openings, apply online, and connect users with employers in one platform.'
      }
    ];

    const steps = [
      { number: '01', title: 'Create account', text: 'Register as a user or employer and access the platform securely.' },
      { number: '02', title: 'Set preferences', text: 'Choose large text, speech support, and other accessibility options.' },
      { number: '03', title: 'Explore services', text: 'Navigate to communication tools, guidance support, and job listings.' }
    ];

    const robotMessages = [
      'Welcome to AI Natives',
      'I can guide you through the platform',
      'Try accessibility tools and voice support',
      'Explore jobs, employers, and support features'
    ];

    const tourHighlights = [
      'Homepage introduction and welcome',
      'Accessibility controls and support tools',
      'Jobs and application process',
      'Employer dashboard features',
      'Robot guide interactions and help prompts'
    ];

    const jobsList = [
      'Search and filter jobs',
      'Upload CV and apply',
      'Employer job posting',
      'Applicant management'
    ];

    const featureCardsEl = document.getElementById('featureCards');
    const stepsGridEl = document.getElementById('stepsGrid');
    const tourHighlightsEl = document.getElementById('tourHighlights');
    const jobsListEl = document.getElementById('jobsList');

    featureCards.forEach((card) => {
      const div = document.createElement('div');
      div.className = 'card';
      div.innerHTML = `
        <div class="card-icon">AI</div>
        <h3>${card.title}</h3>
        <p>${card.text}</p>
      `;
      featureCardsEl.appendChild(div);
    });

    steps.forEach((step) => {
      const div = document.createElement('div');
      div.className = 'step-card';
      div.innerHTML = `
        <div class="step-number">${step.number}</div>
        <h3>${step.title}</h3>
        <p>${step.text}</p>
      `;
      stepsGridEl.appendChild(div);
    });

    tourHighlights.forEach((item) => {
      const div = document.createElement('div');
      div.className = 'highlight-item';
      div.textContent = item;
      tourHighlightsEl.appendChild(div);
    });

    jobsList.forEach((item) => {
      const div = document.createElement('div');
      div.className = 'jobs-item';
      div.textContent = item;
      jobsListEl.appendChild(div);
    });

    const featureListEl = document.getElementById('featureList');
    function renderRobotFeatures(isOnline) {
      const items = [
        isOnline ? 'Active support' : 'Standby mode',
        'Voice guidance',
        'Accessibility help',
        'Job search assistance'
      ];
      featureListEl.innerHTML = '';
      items.forEach((item) => {
        const div = document.createElement('div');
        div.className = 'feature-pill';
        div.textContent = item;
        featureListEl.appendChild(div);
      });
    }

    const homeView = document.getElementById('homeView');
    const aboutPage = document.getElementById('aboutPage');
    const contactPage = document.getElementById('contactPage');

    document.querySelectorAll('[data-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const page = btn.getAttribute('data-page');
        homeView.classList.remove('active');
        aboutPage.classList.remove('active');
        contactPage.classList.remove('active');

        if (page === 'home') {
          homeView.classList.add('active');
          document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
        } else if (page === 'aboutPage') {
          aboutPage.classList.add('active');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (page === 'contactPage') {
          contactPage.classList.add('active');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    document.getElementById('takeTourBtn').addEventListener('click', () => {
      document.getElementById('tour').scrollIntoView({ behavior: 'smooth' });
    });

    let isOnline = true;
    let messageIndex = 0;

    const statusText = document.getElementById('statusText');
    const screenState = document.getElementById('screenState');
    const robotMessage = document.getElementById('robotMessage');
    const readyState = document.getElementById('readyState');
    const readyText = document.getElementById('readyText');
    const statusCore = document.getElementById('statusCore');
    const statusPing = document.getElementById('statusPing');
    const readyCore = document.getElementById('readyCore');
    const readyPing = document.getElementById('readyPing');
    const mouth = document.getElementById('mouth');
    const antennaDot = document.getElementById('antennaDot');
    const eyeLeft = document.getElementById('eyeLeft');
    const eyeRight = document.getElementById('eyeRight');
    const rightArm = document.getElementById('rightArm');

    function applyStatus() {
      statusText.textContent = isOnline ? 'Online' : 'Offline';
      screenState.textContent = isOnline ? 'Online' : 'Offline';
      readyText.textContent = isOnline ? 'Ready to assist' : 'Currently offline';
      readyState.className = `ready-state ${isOnline ? 'online' : 'offline'}`;
      mouth.className = `mouth ${isOnline ? 'online' : 'offline'}`;
      antennaDot.className = `antenna-dot ${isOnline ? 'online' : 'offline'}`;
      statusCore.className = `dot-core ${isOnline ? 'online' : 'offline'}`;
      statusPing.className = `dot-ping ${isOnline ? 'online' : 'offline'}`;
      readyCore.className = `dot-core ${isOnline ? 'online' : 'offline'}`;
      readyPing.className = `dot-ping ${isOnline ? 'online' : 'offline'}`;
      renderRobotFeatures(isOnline);
    }

    document.getElementById('statusBtn').addEventListener('click', () => {
      isOnline = !isOnline;
      applyStatus();
    });

    setInterval(() => {
      messageIndex = (messageIndex + 1) % robotMessages.length;
      robotMessage.textContent = robotMessages[messageIndex];
    }, 2600);

    setInterval(() => {
      isOnline = !isOnline;
      applyStatus();
    }, 5200);

    setInterval(() => {
      eyeLeft.className = 'eye left closed';
      eyeRight.className = 'eye right closed';
      setTimeout(() => {
        eyeLeft.className = 'eye left open';
        eyeRight.className = 'eye right open';
      }, 220);
    }, 2400);

    setInterval(() => {
      rightArm.className = 'arm right wave';
      setTimeout(() => {
        rightArm.className = 'arm right rest';
      }, 900);
    }, 1800);

    applyStatus();
    robotMessage.textContent = robotMessages[0];
  