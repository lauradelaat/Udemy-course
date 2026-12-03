import { useContext } from "react";

import { Context } from "../context/BlogContext";

import { useNavigation } from "@react-navigation/native";

import BlogPostForm from "../components/BlogPostForm";

export default function CreateScreen() {
	const navigation = useNavigation();
	const { addBlogPost } = useContext(Context);

	const onSubmit = () => {
		//addBlogPost(title, content, () => navigation.navigate("Index"));
	};

	return (
		<BlogPostForm
			onSubmit={(title, content) => {
				addBlogPost(title, content, () => navigation.navigate("Index"));
			}}
		/>
	);
}
