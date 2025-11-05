import { useState, useEffect } from "react";

import PostForm from "./PostForm";
import PostsContainer from "./PostsContainer";

export default function FakeApiApp() {
    const [data, setData] = useState([]);   //array state to hold data grabbed from fake API
    const [loading, setLoading] = useState(true);   //bool state to show loading sign if data is still loading
    const [newPost, setNewPost] = useState({    //object state to store a new post
        title: "",
        body: "",
    })
    const URL = "https://jsonplaceholder.typicode.com/posts";   //URL to fake API
//-------Fetching data from API-------
useEffect(() => {
    fetchData();    //run this once on mount stage
}, []);

//async function to fetch data
const fetchData = async() => {
    const response = await fetch(URL);  //fetch data from URL/API
    const data = await response.json(); //take response (json format) and convert; not to be confused with data state
    setData(data);  //set the data state using the data fetched from API
    setLoading(false);
}

//-------Event handlers-------
//change handler (input handler)
const handleChange = (e) => {
    setNewPost({
        ...newPost, //spread newPost to copy
        [e.target.name]: e.target.value,    //change event target's value
    });
};
//submit handler
const handleSubmit = (e) => {
    e.preventDefault(); //stop page from refreshing

    const postToAdd = { //take newPost.title & body
        title: newPost.title,   
        body: newPost.body,
    };

    setData([postToAdd, ...data]); //set the data array, add postToAdd to the front of the array, spread the rest of data
    setNewPost({title: "", body: ""});  //reset state
}

//-------Rendering Component-------
return (
    <div>
        <h1>Fake API App</h1>
        <PostForm
            newPost = {newPost}
            handleChange = {handleChange}
            handleSubmit = {handleSubmit}
        />
        {loading && <h2>Loading...</h2>}
        <PostsContainer
            data = {data}
        />
    </div>
)
}