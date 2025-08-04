
import PrimaryButton from '@/components/Button/PrimaryButton';

export default function TabTwoScreen() {
  return (
    <PrimaryButton
      title="Explore"
      onPress={() => console.log("Explore button pressed")}
      color="#77cccc" // Optional color override
    />
  );
}

