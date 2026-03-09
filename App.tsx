import * as React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import {
  createStaticNavigation,
  useNavigation,
  NavigationIndependentTree,
} from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import CobrowseIO from 'cobrowse-sdk-react-native';

CobrowseIO.license = 'LW9vid6X3jQ91Q';
CobrowseIO.start();

const headlines = {
  uk: [
    {
      title:
        "'He's the dog of a lifetime': Bruin the Clumber spaniel wins best in show at Crufts",
      key: 'https://www.bbc.com/news/articles/crrxp4p8p77o?at_medium=RSS&at_campaign=rss',
    },
    {
      title:
        "Paddington first new musical to win nine WhatsOnStage awards in 'record-setting haul'",
      key: 'https://www.bbc.com/news/articles/cwy6wn3lnyyo?at_medium=RSS&at_campaign=rss',
    },
    {
      title:
        "'Shameful' pitch invasion by Celtic and Rangers fans condemned by police",
      key: 'https://www.bbc.com/news/articles/cy4w22znlyvo?at_medium=RSS&at_campaign=rss',
    },
    {
      title:
        'Two deaths reported to drug watchdog over potential link to weight-loss jabs',
      key: 'https://www.bbc.com/news/articles/ce3g5e79y4jo?at_medium=RSS&at_campaign=rss',
    },
    {
      title: 'Masked fan unplugs VAR monitor in German match',
      key: 'https://www.bbc.com/sport/football/articles/c0rj2kq978qo?at_medium=RSS&at_campaign=rss',
    },
    {
      title: "Spain's migrants welcome amnesty: 'It will help us in every way'",
      key: 'https://www.bbc.com/news/articles/crk8rdz5131o?at_medium=RSS&at_campaign=rss',
    },
    {
      title: 'Bitter times for cocoa farmers as chocolate market slumps',
      key: 'https://www.bbc.com/news/articles/c93jdk1yy3zo?at_medium=RSS&at_campaign=rss',
    },
    {
      title: 'Winter Paralympics daily guide: Six golds on offer on Monday',
      key: 'https://www.bbc.com/sport/articles/czr0643d8gmo?at_medium=RSS&at_campaign=rss',
    },
    {
      title:
        "The nearly-forgotten cricketer who became India's T20 World Cup hero",
      key: 'https://www.bbc.com/news/articles/cx2lw902gr6o?at_medium=RSS&at_campaign=rss',
    },
  ],
  world: [
    {
      title: "Istanbul's ex-mayor to stand trial on corruption charges",
      key: 'https://www.bbc.com/news/articles/c204ymjnn80o?at_medium=RSS&at_campaign=rss',
    },
    {
      title: 'India erupts in celebration after T20 cricket World Cup victory',
      key: 'https://www.bbc.com/news/articles/c5ykz3rzrk2o?at_medium=RSS&at_campaign=rss',
    },
    {
      title: "How the Iraq war's legacy shaped the UK's Iran response",
      key: 'https://www.bbc.co.uk/sounds/play/p0n5cjb2?at_medium=RSS&at_campaign=rss',
    },
    {
      title: 'Iran president apologises for striking neighbours',
      key: 'https://www.bbc.co.uk/sounds/play/p0n57ljj?at_medium=RSS&at_campaign=rss',
    },
    {
      title: "'Disgraceful scenes as toxicity spills over in Old Firm cup tie'",
      key: 'https://www.bbc.com/sport/football/articles/c5ykrzp9d26o?at_medium=RSS&at_campaign=rss',
    },
    {
      title:
        "'Brutal' Scotland, and England in crisis - Six Nations talking points",
      key: 'https://www.bbc.com/sport/rugby-union/articles/ce82pkdylleo?at_medium=RSS&at_campaign=rss',
    },
    {
      title: "'A long way to go' - Raducanu loses in 52 minutes",
      key: 'https://www.bbc.com/sport/tennis/articles/cg4gp7zxpk2o?at_medium=RSS&at_campaign=rss',
    },
    {
      title: 'Iraq coach wants World Cup play-off to be postponed',
      key: 'https://www.bbc.com/sport/football/articles/cgk261x2exko?at_medium=RSS&at_campaign=rss',
    },
    {
      title: "GB's Brown becomes world champion for second time",
      key: 'https://www.bbc.com/sport/skateboarding/articles/cq571lpg555o?at_medium=RSS&at_campaign=rss',
    },
    {
      title: "Littler 'digs deep' to go back-to-back at UK Open",
      key: 'https://www.bbc.com/sport/darts/articles/cn8792njdylo?at_medium=RSS&at_campaign=rss',
    },
  ],
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 22,
    alignItems: 'center',
    gap: 10,
  },
  heading: {
    padding: 10,
    fontSize: 24,
    height: 54,
  },
  headline: {
    padding: 10,
    fontSize: 18,
    height: 44,
  },
  sessionCode: {
    fontSize: 30,
    fontFamily: 'monospace',
  },
});

// A nested news app
function UKScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <FlatList
        data={headlines.uk}
        renderItem={({ item }) => (
          <Text style={styles.headline}>{item.title}</Text>
        )}
      />
      <Button onPress={() => navigation.navigate('World')}>
        Go to World news
      </Button>
    </View>
  );
}

function WorldScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <FlatList
        data={headlines.world}
        renderItem={({ item }) => (
          <Text style={styles.headline}>{item.title}</Text>
        )}
      />
      <Button onPress={() => navigation.navigate('UK')}>Go to UK news</Button>
    </View>
  );
}

const NewsTabs = createNativeStackNavigator({
  screens: {
    UK: UKScreen,
    World: WorldScreen,
  },
});

// Nested NavigationContainer component
const NewsTabsNavigation = createStaticNavigation(NewsTabs);

function NestedNewsApp() {
  return (
    <NavigationIndependentTree>
      <NewsTabsNavigation />
    </NavigationIndependentTree>
  );
}

// The parent app
function HomeScreen() {
  const navigation = useNavigation();
  const [sessionCode, setSessionCode] = React.useState(null);

  async function handlePress() {
    const session = await CobrowseIO.createSession();
    setSessionCode(session.code);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Home Screen</Text>

      <Button onPress={() => navigation.navigate('News')}>Go to News</Button>
      <Button onPress={() => navigation.navigate('Settings')}>
        Go to Settings
      </Button>

      {sessionCode ? (
        <Text style={styles.sessionCode}>{sessionCode}</Text>
      ) : (
        <Button onPress={handlePress}>Session Code</Button>
      )}
    </View>
  );
}

function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Settings Screen</Text>
    </View>
  );
}

const MyStack = createBottomTabNavigator({
  screenOptions: ({ route }) => ({
    headerShown: false,
    tabBarIcon: ({ color, size }) => {
      const icons = {
        Home: 'home',
        Settings: 'cog',
        News: 'list',
      };
      const iconName = icons[route.name];
      return <Ionicons name={iconName} size={size} color={color} />;
    },
    tabBarActiveTintColor: 'tomato',
    tabBarInactiveTintColor: 'gray',
  }),
  screens: {
    Home: HomeScreen,
    News: NestedNewsApp,
    Settings: SettingsScreen,
  },
});

const Navigation = createStaticNavigation(MyStack);

export default function App() {
  return <Navigation />;
}
