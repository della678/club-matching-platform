const userAnswers = JSON.parse(localStorage.getItem('userAnswers'));

if (!userAnswers) {
    window.location.href = 'index.html';
}

function calculateMatch(club, answers) {
    let score = 0;

    if (club.tags.includes(answers.interest)) score += 30;
    if (club.time === answers.time) score += 25;
    if (club.tags.includes(answers.style)) score += 20;
    if (club.tags.includes(answers.skill)) score += 15;

    if (answers.goal === 'friends' && club.tags.includes('social')) score += 10;
    if (answers.goal === 'skills' && (club.tags.includes('code') || club.tags.includes('design'))) score += 10;

    return Math.min(score, 100);
}

const recommendations = clubsData
    .map(club => ({
        ...club,
        matchScore: calculateMatch(club, userAnswers)
    }))
    .filter(club => club.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);

const container = document.getElementById('recommendations');

recommendations.forEach(club => {
    const card = document.createElement('div');
    card.className = 'club-card';
    card.innerHTML = `
        <div class="match-score">匹配度 ${club.matchScore}%</div>
        <h2 class="club-name">${club.image} ${club.name}</h2>
        <p class="club-desc">${club.desc}</p>
        <button class="btn-primary" onclick="location.href='detail.html?id=${club.id}'">查看详情并报名</button>
    `;
    container.appendChild(card);
});
