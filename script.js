
// declaring variables
const titles = document.getElementById('title');
const blogs =document.getElementById('blog-text');
const titleError = document.getElementById('titleError');
const blogError = document.getElementById('entryError');
const newEntry = {titles,blogs,timestamp};
const div = document.getElementById('blog-posts')
const h3 = document.getElementById('blog-title');
const p = document.getElementById('post');
const blogList = document.getElementById('finished-posts');
const form = document.getElementById('blog-form');


//create an array of objects to hold the submitted post
let posts = JSON.parse(localStorage.getItem ('posts') || '[]');

form.addEventListener('submit',function (event){
    event.preventDefault();
const newPost = {
    title: titles.value.trim(),
    entry :blogs.value.trim(),
    timestamp: new Date.toIsoString()
};
posts.push(newPost);
localStorage.setItem('posts',JSON.stringify(posts));
renderPosts();
form.reset();
});

function renderPosts(){
    blogList.innerHTML = '';
    posts.forEach((p) 




)
}

// //create the function to create the elements and display them also add the remove button
// const blogCard = document.createElement('div');
// function createCard(post,index){
// }
// blogList.appendChild(div);
// h3.textContent = titles.value;
// p.textContent= blogs.value;
// div.appendChild(p);
// /// removeButoon.textContent = "Remove";
// removeButton.addEventeListener("click", function (event)){
//     const displayedPost = event.target.closest('section');
// .appendChild();
// .appendChild(removeButton);

//append this div to the main div 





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

//Handle New Post Form Submission:



//button dom element attch event listener when clicked

//create element that has the title time and objects

// If valid, create a new post object (e.g., with id, title, content, timestamp).

//append? I need to get blog objects to be displayed on the page
//first i need to store them into the array of the objects first
//i may need to do some parsing or stringifying




//remove


//edit


//event.preventDefault().


// Add the new post to your local array of posts.
// Save the updated array of posts to localStorage (remember to JSON.stringify).
// Re-render the list of posts on the page.
// Clear the form fields.


// Load Posts from localStorage: On script load, check localStorage for existing posts. If found, parse them and render them on the page.
//save it to local storage and json.stringify it

// Render Posts Function: Create a function that takes the array of posts and dynamically creates the HTML to display them. Each post should include its title, content, an “Edit” button, and a “Delete” button. Ensure new posts are added to the display without needing a page refresh.

