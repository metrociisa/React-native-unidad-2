import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { PlatformPressable } from '@react-navigation/elements';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export function HapticTab(props: BottomTabBarButtonProps) {
  return (
    <PlatformPressable
      {...props}
      onPressIn={(ev: any) => {
        // Use Platform.OS for runtime platform detection.
        if (Platform.OS === 'ios') {
          // Add a heavy haptic feedback when pressing down on the tabs on iOS.
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
        } else if (Platform.OS === 'android') {
          // Use a lighter selection feedback on Android.
          Haptics.selectionAsync().catch(() => {});
        }

        props.onPressIn?.(ev);
      }}
    />
  );
}
