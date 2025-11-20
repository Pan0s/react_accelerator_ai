import { Pressable, Text } from 'react-native';
import { clsx } from 'clsx';

type Props = { title: string; className?: string; onPress?: () => void };
export function Button({ title, className, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={clsx(
        'px-4 py-2 rounded-2xl bg-primary active:opacity-90',
        className,
      )}
      accessibilityRole="button"
    >
      <Text className="text-white font-semibold">{title}</Text>
    </Pressable>
  );
}
