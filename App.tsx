import BottomSheet, { BottomSheetView } from '@expo/ui/community/bottom-sheet';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

const CASES = {
  'snapPoints={[300]}': [300],
  "snapPoints={['40%']}": ['40%'],
  "snapPoints={['70%']}": ['70%'],
  'snapPoints={[700]}': [700],
};
type Case = keyof typeof CASES;

export default function App() {
  const [selected, setSelected] = useState<Case>('snapPoints={[300]}');
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.screen}>
      <StatusBar style="dark" />
      {(Object.keys(CASES) as Case[]).map((name) => (
        <Button
          key={name}
          title={name}
          onPress={() => {
            setSelected(name);
            setOpen(true);
          }}
        />
      ))}
      <BottomSheet
        key={selected}
        index={open ? 0 : -1}
        snapPoints={CASES[selected]}
        enableDynamicSizing={false}
        enablePanDownToClose
        onClose={() => setOpen(false)}>
        <BottomSheetView style={styles.sheet}>
          <Text style={styles.title}>{selected}</Text>
          <Text>The orange area is the sheet content.</Text>
          <TextInput style={styles.input} placeholder="Focus me to open the keyboard" />
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', gap: 16, padding: 24 },
  sheet: { flex: 1, gap: 12, padding: 16, backgroundColor: 'orange' },
  title: { fontSize: 18, fontWeight: '600' },
  input: { borderWidth: 1, borderRadius: 8, padding: 12, backgroundColor: 'white' },
});
