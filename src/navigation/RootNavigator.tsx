import React from 'react';
import { Text, Image, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { NavigationContainer, LinkingOptions } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useThemeColors } from '../theme/useThemeColors';
import mascoteIcon from '../../assets/mascote/avatar-circular-bust.png';
import ChildrenProfileScreen from '../screens/ChildrenProfileScreen';
import CaregiversScreen from '../screens/CaregiversScreen';
import AgendaScreen from '../screens/AgendaScreen';
import ChecklistScreen from '../screens/ChecklistScreen';
import DiscoverScreen from '../screens/DiscoverScreen';
import StoriesScreen from '../screens/StoriesScreen';
import SleepScreen from '../screens/SleepScreen';
import CareScreen from '../screens/CareScreen';
import DesfraldeScreen from '../screens/DesfraldeScreen';
import AssistantScreen from '../screens/AssistantScreen';

const Tab = createBottomTabNavigator();

// Ícones de traço (Feather, via @expo/vector-icons) — substituem os emoji
// originais, que traziam cor saturada fora da paleta e mudavam de desenho
// entre iPhone e Android (ux-backlog.md #28, auditoria de design 2026-12-02).
// Nenhum ícone médico (cruz, estetoscópio, comprimido, termômetro) — guardrail
// de marca em product-brief.md.
const ICONS: Record<string, keyof typeof Feather.glyphMap> = {
  Perfis: 'smile',
  Cuidadores: 'user-check',
  Agenda: 'calendar',
  Checklist: 'check-square',
  Descobrir: 'search',
  Histórias: 'book-open',
  Sono: 'moon',
  Cuidados: 'heart',
  Desfralde: 'feather',
};

// Rótulos exibidos na barra de abas — abreviados só onde o nome
// completo corta em telas estreitas (375px); o nome da rota em si
// (usado por navigation.navigate) continua o nome completo.
const TAB_LABELS: Record<string, string> = {
  Cuidadores: 'Cuidad.',
  Checklist: 'Check.',
  Descobrir: 'Descobr.',
  Histórias: 'Histór.',
};

// Sem isso, a versão web só gera links corretos (href="/Agenda" etc.),
// mas não sabe reconstruir o estado ao abrir/recarregar direto numa
// URL — sempre caía na primeira aba. Mapeando cada rota explicitamente,
// o próprio nome da URL volta a abrir a aba certa.
const linking: LinkingOptions<any> = {
  prefixes: [],
  config: {
    screens: {
      Âmi: '',
      Perfis: 'Perfis',
      Cuidadores: 'Cuidadores',
      Agenda: 'Agenda',
      Checklist: 'Checklist',
      Descobrir: 'Descobrir',
      Histórias: 'Histórias',
      Sono: 'Sono',
      Cuidados: 'Cuidados',
      Desfralde: 'Desfralde',
    },
  },
};

export default function RootNavigator() {
  const colors = useThemeColors();
  return (
    <NavigationContainer linking={linking}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.text,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
          tabBarItemStyle: { paddingHorizontal: 0, paddingTop: 2 },
          tabBarIcon: ({ focused, color }) => (
            <View
              style={{
                width: 32,
                height: 24,
                borderRadius: 12,
                backgroundColor: focused ? colors.azulGelo : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {route.name === 'Âmi' ? (
                <Image source={mascoteIcon} style={{ width: 18, height: 18 }} resizeMode="contain" />
              ) : (
                <Feather name={ICONS[route.name]} size={18} color={color} />
              )}
            </View>
          ),
          // allowFontScaling={false}: com a fonte do sistema ampliada (Dynamic Type), o
          // rótulo crescia e as 9 abas se sobrepunham — a barra de abas é
          // "chrome" de navegação compacto por design, não corpo de texto (ux-backlog.md #25).
          // 11px (não os 12px do canvas): com 9 abas + rótulo inteiro, 12px voltava a cortar
          // em mobile (375px) — verificado no preview, documentado em ux-backlog.md #28.
          tabBarLabel: ({ color, focused }) => (
            <Text
              allowFontScaling={false}
              style={{ fontSize: 11, color, textAlign: 'center', fontWeight: focused ? '600' : '400' }}
            >
              {TAB_LABELS[route.name] || route.name}
            </Text>
          ),
        })}
      >
        <Tab.Screen name="Âmi" component={AssistantScreen} />
        <Tab.Screen name="Perfis" component={ChildrenProfileScreen} />
        <Tab.Screen name="Cuidadores" component={CaregiversScreen} />
        <Tab.Screen name="Agenda" component={AgendaScreen} />
        <Tab.Screen name="Checklist" component={ChecklistScreen} />
        <Tab.Screen name="Descobrir" component={DiscoverScreen} />
        <Tab.Screen name="Histórias" component={StoriesScreen} />
        <Tab.Screen name="Sono" component={SleepScreen} />
        <Tab.Screen name="Cuidados" component={CareScreen} />
        {/* Sem botão na barra de propósito: a barra já tem 9 abas (ux-backlog.md
            #25) e o briefing pede entrada por cartão no perfil do filho, não
            por aba nova — chegada aqui é só por navigation.navigate('Desfralde'). */}
        <Tab.Screen
          name="Desfralde"
          component={DesfraldeScreen}
          options={{ tabBarButton: () => null, tabBarItemStyle: { display: 'none' } }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
