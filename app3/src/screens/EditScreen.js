import { useContext } from "react";
import { Context } from "../context/BlogContext";

import BlogPostForm from "../components/BlogPostForm";
import { useNavigation } from "@react-navigation/native";

export default function EditScreen({ route }) {
	const { state, editBlogPost } = useContext(Context);
	const navigation = useNavigation();

	const blogPost = state.find((blogPost) => blogPost.id === route.params.id);

	return (
		<BlogPostForm
			initialValues={{ title: blogPost.title, content: blogPost.content }}
			onSubmit={(title, content) => {
				editBlogPost(blogPost.id, title, content, () => navigation.pop());
			}}
		/>
	);
}
