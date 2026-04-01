document.getElementById('questionnaire').addEventListener('submit', function(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const answers = {
        interest: formData.get('interest'),
        time: formData.get('time'),
        style: formData.get('style'),
        skill: formData.get('skill'),
        goal: formData.get('goal')
    };

    localStorage.setItem('userAnswers', JSON.stringify(answers));
    window.location.href = 'recommend.html';
});
