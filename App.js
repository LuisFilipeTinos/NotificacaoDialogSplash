import { useEffect } from "react";
import { View, TouchableOpacity, Alert, StyleSheet, Text, Linking, StatusBar } from "react-native";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";

// Configuração: mostra notificações mesmo com app aberto
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
  }),
});

export default function App() {
  useEffect(() => {
    registerForPushNotificationsAsync();
  }, []);

  // Diálogo simples
  const showDialog = () => {
    Alert.alert(
      "Confirmação",
      "Você deseja continuar?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "OK", onPress: () => Linking.openURL("https://www.google.com/") }
      ]
    );
  };

  // Dispara uma notificação local
  const sendNotification = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Notificação 🎊",
        body: "Esta é uma notificação local disparada pelo app!",
      },
      trigger: null,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#000"/>
      <TouchableOpacity style={styles.btn} onPress={showDialog}>
        <Text style={styles.btnText}>Google</Text>
      </TouchableOpacity>
      <View style={{ marginTop: 20 }} />
      <TouchableOpacity style={styles.btn} onPress={sendNotification}>
        <Text style={styles.btnText}>Enviar notificação</Text>
      </TouchableOpacity>
    </View>
  );
}

// Permissões (necessário em dispositivos reais)
async function registerForPushNotificationsAsync() {
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      alert("Permissão para notificações negada!");
      return;
    }
  } else {
    alert("Notificações só funcionam em dispositivos reais.");
  }
}

const styles = StyleSheet.create({
  container: { 
      flex: 1, 
      justifyContent: "center", 
      alignItems: 'center', 
      padding: 20 
    },
    btn: {
      backgroundColor: 'blue',
      borderRadius: 8,
      margin: 10,
      padding: 15
    },
    btnText: {
      color: 'white'
    }
});
