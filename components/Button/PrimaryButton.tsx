import { Button } from "react-native";

export type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  color?: string; // Optional, can be used to override default color
};

function PrimaryButton({ title, onPress, disabled = false, color } : PrimaryButtonProps) {
  return (
    <Button
      title={title}
      onPress={onPress}
      disabled={disabled}
      color={color? color:"#77cccc"}// Primary color
    />
  );
}
export default PrimaryButton;