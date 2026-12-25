# expo-ui-single-snap-point-repro

On Android, the community `BottomSheet` from `@expo/ui` ignores a single snap point and opens at full height.

```bash
npm install
npx expo run:android
```

1. Tap **snapPoints={[300]}**.
2. The orange content should be 300 dp high. It fills the screen instead.
3. Close the sheet and tap **snapPoints={['40%']}**. The result is the same.
