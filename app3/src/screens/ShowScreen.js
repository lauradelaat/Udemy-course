import { useContext } from "react";
import {
	View,
	Text,
	StyleSheet,
	FlatList,
	Button,
	TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";

import { Context } from "../context/BlogContext";

export default function ShowScreen({ route }) {
	const { state } = useContext(Context);

	const blogPost = state.find((blogPost) => blogPost.id === route.params.id);

	return (
		<View>
			<Text>{blogPost.title}</Text>
			<Text>{blogPost.content}</Text>
		</View>
	);
}

const styles = StyleSheet.create({});
