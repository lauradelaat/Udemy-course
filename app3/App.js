import { TouchableOpacity } from "react-native";
import { Feather, EvilIcons } from "@expo/vector-icons";

import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import IndexScreen from "./src/screens/IndexScreen";
import ShowScreen from "./src/screens/ShowScreen";
import CreateScreen from "./src/screens/CreateScreen";
import EditScreen from "./src/screens/EditScreen";

import { Provider } from "./src/context/BlogContext";

const Stack = createStackNavigator();

const App = () => {
	return (
		<NavigationContainer>
			<Stack.Navigator screenOptions={{ headerTitle: "Blogs" }}>
				<Stack.Screen
					name="Index"
					component={IndexScreen}
					options={({ navigation }) => ({
						headerRight: () => (
							<TouchableOpacity
								onPress={() => navigation.navigate("Create")}
								style={{ marginRight: 15 }}>
								<Feather name="plus" size={30} />
							</TouchableOpacity>
						),
					})}
				/>
				<Stack.Screen
					name="Show"
					component={ShowScreen}
					options={({ navigation, route }) => ({
						headerRight: () => (
							<TouchableOpacity
								onPress={() =>
									navigation.navigate("Edit", { id: route.params.id })
								}
								style={{ marginRight: 15 }}>
								<EvilIcons name="pencil" size={30} />
							</TouchableOpacity>
						),
					})}
				/>
				<Stack.Screen name="Create" component={CreateScreen} />
				<Stack.Screen name="Edit" component={EditScreen} />
			</Stack.Navigator>
		</NavigationContainer>
	);
};

export default () => {
	return (
		<Provider>
			<App />
		</Provider>
	);
};
