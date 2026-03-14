let universities = [];

async function fetchUniversities() {
    try {
        // Твоя ссылка ngrok и заголовки остаются на месте
        const response = await fetch(' https://nongraphic-apsidally-herschel.ngrok-free.dev/api/universities', {
            headers: {
                'ngrok-skip-browser-warning': 'true'
            }
        });
        
        universities = await response.json();
        
        // Оставляем отрисовку ТОЛЬКО для страницы "Все вузы" (universities.html)
        if (document.getElementById('allUniGrid')) {
            renderAllUniversities();
        }
        
        // Кусок кода с mainGrid мы отсюда удалили!
        
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
    }
}

function createUniCard(uni, userScore = null) {
    const card = document.createElement('div');
    
    card.className = 'uni-card col-lg-4 col-md-6 col-12 mb-4 d-flex flex-column';
    
    let status = '';
    if (userScore !== null) {
        if (userScore >= uni.min_score) {
            status = '<span style="color:var(--secondary); font-size:12px; font-weight:bold;">✅ Проходишь</span>';
        } else {
            status = `<span style="color:#f59e0b; font-size:12px; font-weight:bold;">⚠️ Нужно +${uni.min_score - userScore} баллов</span>`;
        }
    } else {
        status = `<span style="color:#6b7280; font-size:12px;">${getCategoryName(uni.category)}</span>`;
    }

    card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span class="uni-tag">${uni.min_score} баллов</span>
            <span style="font-size:20px;">🏛️</span>
        </div>
        <h3 style="margin: 0 0 10px 0;">${uni.name}</h3>
        <p style="font-size:14px; color:#4b5563; margin-bottom:15px; flex-grow: 1;">${uni.description}</p>
        <div style="margin-top:auto;">
            <p style="font-weight:800; margin-bottom:5px;">${uni.price}</p>
            <div style="margin-top:10px; display:flex; justify-content:space-between; align-items:center;">
                ${status}
                <button class="btn secondary-btn" style="width:auto; padding: 8px 16px; font-size:13px;">Обзор</button>
            </div>
        </div>
    `;
    return card;
}

function filterUniversities() {
    const userCategory = document.getElementById('interestSelect').value;
    const userScore = parseInt(document.getElementById('scoreInput').value) || 0;
    const grid = document.getElementById('uniGrid');
    
    if (!grid) return;

    grid.innerHTML = ""; 

    const results = universities.filter(uni => {
        const categoryMatch = userCategory === 'all' || uni.category === userCategory;
        const scoreMatch = userScore >= (uni.min_score - 40); 
        return categoryMatch && scoreMatch;
    });

    if (results.length === 0) {
        grid.innerHTML = `<p>По твоим критериям ничего не найдено. Попробуй снизить требования или выбрать другую категорию.</p>`;
        return;
    }

    results.forEach(uni => {
        grid.appendChild(createUniCard(uni, userScore));
    });
}

function renderAllUniversities() {
    const allGrid = document.getElementById('allUniGrid');
    if (!allGrid) return; 

    allGrid.innerHTML = "";
    universities.forEach(uni => {
        allGrid.appendChild(createUniCard(uni, null));
    });
}

function getCategoryName(cat) {
    const names = {
        'it': 'IT / Технологии',
        'economy': 'Экономика',
        'med': 'Медицина',
        'design': 'Дизайн',
        'all': 'Многопрофильный'
    };
    return names[cat] || 'Общее';
}

document.addEventListener('DOMContentLoaded', () => {
    fetchUniversities();
});