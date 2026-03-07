
const loadData =() =>{
    const url = 'https://openapi.programming-hero.com/api/levels/all';
    fetch(url)
    .then(res=> res.json())
    .then(json => displayLesson(json.data) );
};


loadData();

const displayLesson =(lessons)=>{
    // 1.Get element by id 
    const lessonContainer = document.getElementById('lesson-container');
    lessonContainer.innerHTML = '';

    for(let lesson of lessons){
        const createElement = document.createElement("div");
        createElement.innerHTML = `
            <button class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i> Lesson-${lesson.level_no}</button>
        `;

        lessonContainer.appendChild(createElement);
    }
};