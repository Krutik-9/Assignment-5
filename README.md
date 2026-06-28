# Assignment 5 - Custom useFetch Hook
A React app that fetches a list of posts from the internet and shows them on screen.
While the data is loading it shows "Loading data..." and if something goes wrong it shows an error message.

I built a custom hook called (useFetch) to make the fetching process.

# What I learned in this assignment

- What is a Custom Hook
- useState
- useEffect
- async and await (Took help from Ai)
Fetching data from the internet takes time.
- try, catch, finally (Took help from Ai)
 `try` - attempt to fetch the data
 `catch` - if anything went wrong, save the error message
 `finally` - no matter what happened, set loading to false at the end
- map() to get 10 posts
- How PostList and useFetch work together
This was the most important thing I understood in this assignment.
PostList does NOT do the fetching itself. It just calls useFetch and gives it the URL.
useFetch does all the hard work - fetching, handling loading, handling errors.
Then useFetch RETURNS the results back to PostList using (return { data, loading, error }).
PostList receives those 3 things and uses them to decide what to show on screen.

# How the app works step by step

1. Browser opens `index.html`
2. `main.jsx` runs and puts the App component on screen
3. App shows the heading and loads PostList
4. PostList calls `useFetch` with the API url
5. useFetch sets loading to true → screen shows "Loading data..."

# API used

https://jsonplaceholder.typicode.com/posts
This is a free fake API used for practice. It returns 100 fake blog posts.
I used `.slice(0, 10)` to only show the first 10.

