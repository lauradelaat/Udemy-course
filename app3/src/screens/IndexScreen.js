import { useContext, useEffect } from "react";
import {
	View,
	Text,
	StyleSheet,
	FlatList,
	TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import { Feather } from "@expo/vector-icons";

import { Context } from "../context/BlogContext";

export default function IndexScreen() {
	const navigation = useNavigation();
	const { state, addBlogPost, deleteBlogPost, getBlogPosts } =
		useContext(Context);

	useEffect(() => {
		getBlogPosts();
	}, []);

	const renderBlogs = ({ item }) => {
		return (
			<TouchableOpacity
				onPress={() => navigation.navigate("Show", { id: item.id })}>
				<View style={styles.row}>
					<Text style={styles.title}>
						{item.title} - {item.id}
					</Text>
					<TouchableOpacity onPress={() => deleteBlogPost(item.id)}>
						<Feather style={styles.icon} name="trash-2" />
					</TouchableOpacity>
				</View>
			</TouchableOpacity>
		);
	};

	return <FlatList data={state} renderItem={renderBlogs} />;
}

IndexScreen.navgiation;

const styles = StyleSheet.create({
	icon: {
		fontSize: 24,
	},
	row: {
		flexDirection: "row",
		justifyContent: "space-between",
		paddingVertical: 20,
		paddingHorizontal: 10,
		borderTopWidth: 1,
		borderColor: "gray",
	},
	title: {
		fontSize: 18,
	},
});
