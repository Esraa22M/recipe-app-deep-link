import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import * as Linking from "expo-linking";
import { MealDetails } from "./src/screens/MealDetails/MealDetails.sceens";
import { MealsOverViewScreen } from "./src/screens/MealsOverviewScreen/MealsOverViewScreen.screens";
import { DrawerNavigation } from "./src/Navigation/DrawerNavigation/Drawer.navigations";
import { FavouriteContextProvider } from "./src/store/context/favorites.context";
import { Provider } from "react-redux";
import { store } from "./src/store/redux/store";

const Stack = createStackNavigator();

const linkingConfig = {
  prefixes: [Linking.createURL("/"), "mealsapp://"],
  config: {
    screens: {
      CategoriesScreen: {
        screens: {
          Categories: "categories",
        },
      },
      MealsOverview: "meals/:categoryId",
      MealDetail: "meal/:mealId",
    },
  },
};

export default function App() {
  return (
    <Provider store={store}>
      <FavouriteContextProvider>
        <NavigationContainer linking={linkingConfig}>
          <StatusBar style="light" />
          <Stack.Navigator
            initialRouteName="CategoriesScreen"
            screenOptions={{ backgroundColor: "#ffffff" }}
          >
            <Stack.Screen
              name="CategoriesScreen"
              component={DrawerNavigation}
              options={{
                title: "All Categories",
                headerStyle: { backgroundColor: "#ffffff" },
                headerTintColor: "black",
                headerShown: false,
              }}
            />
            <Stack.Screen name="MealsOverview" component={MealsOverViewScreen} />
            <Stack.Screen name="MealDetail" component={MealDetails} />
          </Stack.Navigator>
        </NavigationContainer>
      </FavouriteContextProvider>
    </Provider>
  );
}
