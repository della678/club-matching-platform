const urlParams = new URLSearchParams(window.location.search);
const clubId = parseInt(urlParams.get('id'));
const club = clubsData.find(c => c.id === clubId);

if (!club) {
    window.location.href = 'index.html';
}

const detailContainer = document.getElementById('club-detail');
detailContainer.innerHTML = `
    <h1>${club.image} ${club.name}</h1>
    <p class="club-desc">${club.desc}</p>
    <div class="club-tags">
        <span class="tag">⏰ ${club.time === 'light' ? '轻度参与' : club.time === 'medium' ? '中度参与' : '深度参与'}</span>
    </div>
`;

document.getElementById('application-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const application = {
        club: club.name,
        name: formData.get('name'),
        studentId: formData.get('student-id'),
        phone: formData.get('phone'),
        intro: formData.get('intro')
    };

    console.log('申请信息：', application);

    alert('申请提交成功！社团负责人会尽快联系你 📱');
    window.location.href = 'recommend.html';
});
