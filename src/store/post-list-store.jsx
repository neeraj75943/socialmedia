import {  createContext, useReducer, children } from "react";
export const PostList = createContext({
    postList: [],
    addPost: () => {},
    deletePost: () => {},

});

const postListReducer = (currPostList, action)  => {
    let newPostList  = currPostList;
    if ( action.type   === "DELETE_POST"){
     newPostList  = currPostList.filter(
        (post)  => post.id !== action.payload.postId
     );
    } else if (action.type === "ADD_POST"){
        newPostList = [ action.payload, ...currPostList]
    }
    return newPostList;
}

const PostListProvider = ( {children}) => {
 const  [postList, dispatchPostList]=  useReducer(postListReducer, DEFAULT_POST_LIST);
 const addPost  = (userId, postTitle, postBody, reactions, tags)  => {
dispatchPostList({
    type: "ADD_POST",
    payload: {
    id: Date.now(),
    title: postTitle,
    body: postBody,
    userId: userId,
    tags: tags,
    },
});
 };
 const deletePost  = (postId)  => {
   dispatchPostList({
    type: "DELETE_POST",
    payload : {
        postId,
    },
   })
 };

   return (
   <PostList.Provider value = {{postList,addPost,deletePost}} >
        ({children});
    </PostList.Provider>
   );
};
const DEFAULT_POST_LIST = [
    {
        id: "01",
        title: "Going to manali",
        body: "I am going to manali for my vacations.",
        reactions: "2",
        userID: "neeraj",
        tags:["vacation" ,"manali", "enjoy"] ,
    },
     {
        id:"02" ,
        title:"coding" ,
        body:"full stack webdevelopment" ,
        reactions:"23" ,
        userID:"prajapati" ,
        tags:["java", "html", "css"] ,
    },
]

export default PostListProvider;