import * as React from "react";
import { StyleSheet, View } from "react-native";
import { Text, TextInput } from "react-native-paper";

export default function InputVariants() {
  const [value, setValue] = React.useState("");

  return (
    <View style={styles.container}>
      {/* Default */}
      <TextInput
        label="Label"
        value={value}
        onChangeText={setValue}
        mode="flat"
        style={styles.input}
        right={<TextInput.Icon icon="close" onPress={() => setValue("")} />}
      />
      <Text style={styles.helper}>Supporting text</Text>

      {/* Focused */}
      <TextInput
        label="Label"
        value={value}
        onChangeText={setValue}
        mode="flat"
        style={styles.input}
        right={<TextInput.Icon icon="close" onPress={() => setValue("")} />}
        theme={{ colors: { primary: "green" } }} // focus color
      />
      <Text style={[styles.helper, { color: "green" }]}>Supporting text</Text>

      {/* Error */}
      <TextInput
        label="Label"
        value={value}
        onChangeText={setValue}
        mode="flat"
        style={styles.input}
        error
        right={<TextInput.Icon icon="alert-circle" />}
      />
      <Text style={[styles.helper, { color: "red" }]}>Supporting text</Text>

      {/* Disabled */}
      <TextInput
        label="Label"
        value={value}
        mode="flat"
        style={styles.input}
        editable={false}
        right={<TextInput.Icon icon="close" />}
      />
      <Text style={styles.helper}>Supporting text</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#000", // black background to match Figma
  },
  input: {
    marginBottom: 8,
    backgroundColor: "black",
  },
  helper: {
    marginBottom: 16,
    fontSize: 12,
    color: "gray",
  },
});
