
// declaring variables
const titles = document.getElementById('title');
const blogs =document.getElementById('blog-text');
const titleError = document.getElementById('titleError');
const blogError = document.getElementById('entryError');
const blogList = document.getElementById('finished-posts');
const form = document.getElementById('blog-form');

//create an array of objects to hold the submitted post
let posts = JSON.parse(localStorage.getItem ('posts') || '[]');

form.addEventListener('submit',function (event){
    event.preventDefault();
const newPost = {
    title: titles.value.trim(),
    entry :blogs.value.trim(),
    timestamp: new Date().toISOString(),
};
posts.push(newPost);
localStorage.setItem('posts',JSON.stringify(posts));
renderPosts();
form.reset();
});

function renderPosts(){
    blogList.innerHTML = '';
    posts.forEach((p,index)=> {

        const card= document.createElement('div');
        card.className = 'post-card';

        const h3 =document.createElement('h3');
        h3.textContent = p.title;

        const ptag = document.createElement('p');
        ptag.textContent = p.entry;

        const date = document.createElement('small');
        date.textContent = new Date(p.timestamp).toLocaleDateString();
        card.append(h3,ptag, date);
        blogList.appendChild(card);

        //remove
        const removeButton = document.createElement("button");
        removeButton.textContent= "Remove";
        removeButton.className = 'erase';
        card.append(h3,ptag,date,removeButton);


        removeButton.addEventListener('click', ()=> {
            posts.splice(index,1);
            localStorage.setItem('posts' ,JSON.stringify(posts));
            renderPosts();



        })

        //('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }))
    }

);
}
renderPosts();

//also add the remove button





//Validation on title input
titles.addEventListener('input',()=>{

    if (titles.validity.valueMissing){
        titles.setCustomValidity('Uh oh give it a title');
        
} else if (titles.validity.tooShort){
    titles.setCustomValidity('Uh oh this is too short.');
}else{
    titles.setCustomValidity('');
}
titleError.textContent = titles.validationMessage;
});
//validation on blog input
blogs.addEventListener('input', () =>{
    if (blogs.validity.valueMissing){
        blogs.setCustomValidity('Uh oh lets write something');
    }else if (blogs.validity.tooShort){
        blogs.setCustomValidity('Uh oh lets write a bit more');
    } else blogs.setCustomValidity('');

    blogError.textContent = blogs.validationMessage;
});

// card.append(h3,ptag,date,removeButton);
// blogList.appendChild(card);

// If valid, create a new post object (e.g., with id, title, content, timestamp).

//append? I need to get blog objects to be displayed on the page
//first i need to store them into the array of the objects first
//i may need to do some parsing or stringifying



//event.preventDefault().

// Render Posts Function: Create a function that takes the array of posts and dynamically creates the HTML to display them. Each post should include its title, content, an “Edit” button, and a “Delete” button. Ensure new posts are added to the display without needing a page refresh.

