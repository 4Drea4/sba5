
// declaring variables
const titles = document.getElementById('title');
const blogs =document.getElementById('blog-text');
const submitEntry =document.getElementById('submit');
const titleError = document.getElementById('titleError');
const blogError = document.getElementById('entryError');
const fullBlogEntry =document.getElementById('');
const timestamp = Date;
const newEntry = {titles,blogs,timestamp};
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





//pass in input into an array. of objects


//Handle New Post Form Submission:



//remove


//edit


//event.preventDefault().
// Validate the form inputs (title and content are required). Display custom error messages if invalid.
// If valid, create a new post object (e.g., with id, title, content, timestamp).
// Add the new post to your local array of posts.
// Save the updated array of posts to localStorage (remember to JSON.stringify).
// Re-render the list of posts on the page.
// Clear the form fields.


// Load Posts from localStorage: On script load, check localStorage for existing posts. If found, parse them and render them on the page.
//save it to local storage and json.stringify it




// Render Posts Function: Create a function that takes the array of posts and dynamically creates the HTML to display them. Each post should include its title, content, an “Edit” button, and a “Delete” button. Ensure new posts are added to the display without needing a page refresh.

