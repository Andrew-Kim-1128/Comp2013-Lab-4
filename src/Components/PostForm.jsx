export default function PostForm({newPost, handleChange, handleSubmit}) {
    return (
        <div className="PostForm">
            <h3>Post Form</h3>
            <form onSubmit = {handleSubmit}>
                <label htmlFor="title">Title: </label>
                <input 
                    type="text" 
                    name = "title"
                    value = {newPost.title}     //title is changed to input using change handler
                    onChange = {handleChange}   //calls changehandler onChange
                />
                <br />
                <label htmlFor="body">Body: </label>
                <input 
                    type="text"
                    name = "body"
                    value = {newPost.body}
                    onChange = {handleChange} 
                />
                <br />
                <button type = "submit">Submit</button>
            </form>
        </div>
    )
}