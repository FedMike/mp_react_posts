import {Post} from './Post';

export function Posts (props) {
    return <div>
        {
            props.posts.map(post => (
                <Post id={post.id} key={post.id} name={post.name} deletePost={props.deletePost}/>
            ))
        }
    </div>
}