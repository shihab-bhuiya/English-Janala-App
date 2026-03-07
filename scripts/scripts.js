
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

// {id: 5, level: 1, word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার'}

const displayLevelWord =(words)=>{
    console.log(words)
    const wordContainer = document.getElementById("word-container");
    wordContainer.innerHTML = '';
    words.forEach(word => {
        const card = document.createElement("div");
        card.innerHTML = `
         <div class="bg-white rounded-xl text-center space-y-4 py-10 px-5 shadow-sm">
        <h2 class="font-bold text-3xl">${word.word}</h2>
        <p>${word.pronunciation}</p>
        <p class="font-bangla font-semibold text-2xl">
            ${word.meaning}
        </p>
        <div class="flex justify-between items-center px-6 py-6">
          <button class="btn hover:bg-[#1A91FF90]"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn hover:bg-[#1A91FF90]"><i class="fa-solid fa-volume-high"></i></button>

        </div>
      </div>`;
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