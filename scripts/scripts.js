
const loadData =() =>{
    const url = 'https://openapi.programming-hero.com/api/levels/all';
    fetch(url)
    .then(res=> res.json())
    .then(json => displayLesson(json.data) );
};

const loadLevelWord =(id)=>{
    const url = `https://openapi.programming-hero.com/api/level/${id}`;
    
    console.log(url)
    fetch(url)
    .then(res => res.json())
    .then(data => displayLevelWord(data.data))
}

const displayLevelWord =(words)=>{
    console.log(words)
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = '';
    words.forEach(word => {
        const card = document.createElement("div");
        card.innerHTML = `
        <p>Cat  </p>`;
        wordContainer.appendChild(card);
    });
}

loadData();

const displayLesson =(lessons)=>{
    // 1.Get element by id 
    const lessonContainer = document.getElementById('lesson-container');
    lessonContainer.innerHTML = '';

    for(let lesson of lessons){
        const createElement = document.createElement("div");
        createElement.innerHTML = `
            <button onclick = "loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary"><i class="fa-solid fa-book-open"></i> Lesson-${lesson.level_no}</button>
        `;

        lessonContainer.appendChild(createElement);
    }
};