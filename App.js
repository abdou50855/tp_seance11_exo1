import React, { useState } from "react";
import { View, Text, Button, FlatList, StyleSheet } from "react-native";
import * as Contacts from "expo-contacts";
import * as FileSystem from "expo-file-system/legacy";

export default function App() {
  const [contacts, setContacts] = useState([]);
  const [fileContent, setFileContent] = useState("");

  // Récupération des contacts
  const getContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    if (status === "granted") {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });
      setContacts(data);
    } else {
      alert("Permission refusée pour les contacts");
    }
  };

  // Sauvegarde et lecture d'un fichier JSON
  const handleFile = async () => {
    try {
      const fileUri = FileSystem.documentDirectory + "contacts.json";
      // Sauvegarder les contacts en JSON
      const jsonData = JSON.stringify(contacts, null, 2);
      await FileSystem.writeAsStringAsync(fileUri, jsonData);
      // Lire le fichier
      const content = await FileSystem.readAsStringAsync(fileUri);
      setFileContent(content);
    } catch (error) {
      console.error("Erreur fichier :", error);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Afficher les contacts" onPress={getContacts} />
      {contacts.length > 0 && (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Text style={styles.contact}>
              {item.name} {item.phoneNumbers?.[0]?.number || ""}
            </Text>
          )}
        />
      )}
      <Button title="Sauvegarder/Lire fichier" onPress={handleFile} />
      {fileContent !== "" && (
        <Text style={styles.fileText}>Contenu du fichier : {fileContent}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  contact: { fontSize: 16, marginVertical: 4 },
  fileText: { marginTop: 20, fontSize: 14, color: "blue" },
});